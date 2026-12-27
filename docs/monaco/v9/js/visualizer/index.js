import {
    classifyNode,
    detectTextLanguage,
    estimateJsonLines,
    findDuplicateAstPaths,
    formatBytes,
    formatCompactLines,
    formatKeyPath,
    isAstNode,
    isFlatObjectArray,
    isGuidelinesObject,
    isHtmlTree,
    isMappingsTable,
    isPackageJson,
    isRulesMatrix,
    isStringArray,
    parseBreadcrumbs
} from './classify.js';
import { extractAstFacts, generateJsFromAst } from './astRenderer.js';
import { extractHtmlFacts, serializeHtmlTree } from './htmlRenderer.js';

const getEl = (id) => document.getElementById(id);

const renderBreadcrumbs = (path) => {
    const bar = getEl('resultBreadcrumbsId');
    if (!bar) return;
    const crumbs = parseBreadcrumbs(path);

    bar.replaceChildren();
    if (crumbs.length <= 1) {
        bar.hidden = true;
        return;
    }

    crumbs.forEach((crumb, idx) => {
        if (idx > 0) {
            const sep = document.createElement('span');
            sep.className = 'crumb-sep';
            sep.textContent = '/';
            sep.setAttribute('aria-hidden', 'true');
            bar.append(sep);
        }

        const isLast = idx === crumbs.length - 1;
        if (isLast) {
            const cur = document.createElement('span');
            cur.className = 'crumb-current';
            cur.textContent = crumb.label;
            bar.append(cur);
        } else {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'crumb-btn';
            btn.dataset.path = crumb.path;
            btn.textContent = crumb.label;
            bar.append(btn);
        }
    });

    bar.hidden = false;
};

const renderFactsStrip = (facts, duplicates = []) => {
    const strip = getEl('knowledgeStripId');
    if (!strip) return;
    strip.replaceChildren();

    if ((!facts || facts.length === 0) && duplicates.length === 0) {
        strip.hidden = true;
        return;
    }

    for (const fact of facts) {
        const chip = document.createElement('div');
        chip.className = 'fact-chip';

        const label = document.createElement('span');
        label.className = 'fact-label';
        label.textContent = fact.label;

        const val = document.createElement('span');
        val.className = 'fact-value';
        val.textContent = fact.value;
        val.title = fact.value;

        chip.append(label, val);
        strip.append(chip);
    }

    if (duplicates.length > 0) {
        const dup = document.createElement('div');
        dup.className = 'fact-chip fact-duplicate';
        const label = document.createElement('span');
        label.className = 'fact-label';
        label.textContent = 'Duplicate';
        const val = document.createElement('span');
        val.className = 'fact-value';
        val.textContent = `Identical to ${duplicates.join(', ')}`;
        dup.append(label, val);
        strip.append(dup);
    }

    strip.hidden = false;
};

const buildCatalogVisual = (data, basePath, duplicateMap) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'visual-stack';

    const grid = document.createElement('div');
    grid.className = 'visual-catalog-grid';

    const collectDirectFacts = (value) => {
        if (isAstNode(value)) {
            if (value.type === 'Program' && Array.isArray(value.body)) {
                const imports = value.body
                    .filter((s) => s.type === 'ImportDeclaration' && s.source?.value)
                    .map((s) => s.source.value);
                return imports.length > 0
                    ? `${value.body.length} stmts · imports ${imports.slice(0, 3).join(', ')}${imports.length > 3 ? '…' : ''}`
                    : `${value.body.length} statements`;
            }
            if (value.type === 'ImportDeclaration' && value.source?.value) {
                return `import from "${value.source.value}"`;
            }
            return value.type;
        }
        if (isHtmlTree(value)) {
            const facts = extractHtmlFacts(value);
            const title = facts.find((f) => f.label === 'Title')?.value;
            const nodes = facts.find((f) => f.label === 'Nodes')?.value;
            return title ? `"${title}" · ${nodes} DOM nodes` : `${nodes} DOM nodes`;
        }
        if (typeof value === 'string') {
            const single = value.replace(/\r?\n/g, ' ').trim();
            return single.length > 72 ? `${single.slice(0, 72)}…` : single || '(empty)';
        }
        if (Array.isArray(value)) {
            return `${value.length} ${value.length === 1 ? 'item' : 'items'}`;
        }
        if (value && typeof value === 'object') {
            const keys = Object.keys(value);
            return keys.slice(0, 6).join(', ') + (keys.length > 6 ? `, +${keys.length - 6}` : '');
        }
        return String(value);
    };

    for (const [key, value] of Object.entries(data)) {
        const childPath = formatKeyPath(basePath, key);
        const { badge, cls } = classifyNode(value);
        const lines = estimateJsonLines(value);
        const dups = duplicateMap.get(childPath) || [];

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'visual-item-card';
        card.dataset.path = childPath;
        card.title = `Open ${childPath}`;

        const top = document.createElement('div');
        top.className = 'visual-item-top';

        const name = document.createElement('span');
        name.className = 'visual-item-name';
        name.textContent = key;

        const badgeWrap = document.createElement('div');
        badgeWrap.className = 'root-card-badges';

        if (dups.length > 0) {
            const dupBadge = document.createElement('span');
            dupBadge.className = 'explorer-badge badge-duplicate';
            dupBadge.textContent = 'Duplicate';
            dupBadge.title = `Identical to ${dups.join(', ')}`;
            badgeWrap.append(dupBadge);
        }

        const typeBadge = document.createElement('span');
        typeBadge.className = `explorer-badge badge-${cls}`;
        typeBadge.textContent = badge;
        badgeWrap.append(typeBadge);

        top.append(name, badgeWrap);

        const desc = document.createElement('p');
        desc.className = 'visual-item-desc';
        desc.textContent = collectDirectFacts(value);

        const meta = document.createElement('div');
        meta.className = 'visual-item-meta';
        meta.textContent = formatCompactLines(lines);

        card.append(top, desc, meta);
        grid.append(card);
    }

    wrapper.append(grid);
    return wrapper;
};

const buildRulesVisual = (data) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'visual-stack';

    const rows = Object.entries(data);
    const allTargets = Array.from(new Set(rows.flatMap(([, val]) => val.canHook)));

    const heading = document.createElement('div');
    heading.className = 'visual-section-heading';
    heading.textContent = 'Hooking Compatibility Matrix (canHook)';
    wrapper.append(heading);

    const tableWrap = document.createElement('div');
    tableWrap.className = 'visual-table-wrap';

    const table = document.createElement('table');
    table.className = 'visual-table matrix-table';

    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const firstTh = document.createElement('th');
    firstTh.textContent = 'Host File';
    headRow.append(firstTh);
    for (const target of allTargets) {
        const th = document.createElement('th');
        th.textContent = target;
        headRow.append(th);
    }
    thead.append(headRow);
    table.append(thead);

    const tbody = document.createElement('tbody');
    for (const [host, cfg] of rows) {
        const allowed = new Set(cfg.canHook);
        const tr = document.createElement('tr');

        const hostTd = document.createElement('td');
        hostTd.className = 'mono-cell strong-cell';
        hostTd.textContent = host;
        tr.append(hostTd);

        for (const target of allTargets) {
            const td = document.createElement('td');
            td.className = 'matrix-cell';
            const pill = document.createElement('span');
            if (allowed.has(target)) {
                pill.className = 'matrix-yes';
                pill.textContent = '✓';
                pill.title = `${host} can hook ${target}`;
            } else {
                pill.className = 'matrix-no';
                pill.textContent = '—';
                pill.title = `${host} cannot hook ${target}`;
            }
            td.append(pill);
            tr.append(td);
        }
        tbody.append(tr);
    }
    table.append(tbody);
    tableWrap.append(table);
    wrapper.append(tableWrap);
    return wrapper;
};

const buildMappingsVisual = (data, basePath) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'visual-stack';

    const heading = document.createElement('div');
    heading.className = 'visual-section-heading';
    heading.textContent = 'Role → Generated Filename';
    wrapper.append(heading);

    const tableWrap = document.createElement('div');
    tableWrap.className = 'visual-table-wrap';

    const table = document.createElement('table');
    table.className = 'visual-table';
    table.innerHTML = '<thead><tr><th>Role Key</th><th>Output Filename</th></tr></thead>';

    const tbody = document.createElement('tbody');
    for (const [role, fileName] of Object.entries(data)) {
        const tr = document.createElement('tr');
        const tdRole = document.createElement('td');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'table-link-btn';
        btn.dataset.path = formatKeyPath(basePath, role);
        btn.textContent = role;
        tdRole.append(btn);

        const tdFile = document.createElement('td');
        tdFile.className = 'mono-cell';
        tdFile.textContent = fileName;

        tr.append(tdRole, tdFile);
        tbody.append(tr);
    }
    table.append(tbody);
    tableWrap.append(table);
    wrapper.append(tableWrap);
    return wrapper;
};

const buildPackageVisual = (pkg) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'visual-stack';

    const addSection = (title, entries) => {
        if (!entries || entries.length === 0) return;
        const heading = document.createElement('div');
        heading.className = 'visual-section-heading';
        heading.textContent = title;
        wrapper.append(heading);

        const tableWrap = document.createElement('div');
        tableWrap.className = 'visual-table-wrap';
        const table = document.createElement('table');
        table.className = 'visual-table';
        const tbody = document.createElement('tbody');
        for (const [k, v] of entries) {
            const tr = document.createElement('tr');
            const tdK = document.createElement('td');
            tdK.className = 'mono-cell strong-cell';
            tdK.textContent = k;
            const tdV = document.createElement('td');
            tdV.className = 'mono-cell';
            tdV.textContent = String(v);
            tr.append(tdK, tdV);
            tbody.append(tr);
        }
        table.append(tbody);
        tableWrap.append(table);
        wrapper.append(tableWrap);
    };

    const metaEntries = Object.entries(pkg).filter(([, v]) => v === null || typeof v !== 'object');
    addSection('Package Metadata', metaEntries);
    if (pkg.scripts && typeof pkg.scripts === 'object') addSection('Scripts', Object.entries(pkg.scripts));
    if (pkg.dependencies && typeof pkg.dependencies === 'object') addSection('Dependencies', Object.entries(pkg.dependencies));
    if (pkg.devDependencies && typeof pkg.devDependencies === 'object') addSection('Dev Dependencies', Object.entries(pkg.devDependencies));
    return wrapper;
};

const buildGuidelinesVisual = (data) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'visual-stack';

    const heading = document.createElement('div');
    heading.className = 'visual-section-heading';
    heading.textContent = 'AST Insertion Guidelines';
    wrapper.append(heading);

    for (const [slot, rules] of Object.entries(data)) {
        const card = document.createElement('div');
        card.className = 'guideline-card';
        const title = document.createElement('div');
        title.className = 'guideline-title';
        title.textContent = slot;
        card.append(title);

        const dl = document.createElement('dl');
        dl.className = 'guideline-dl';
        for (const [k, v] of Object.entries(rules)) {
            const dt = document.createElement('dt');
            dt.textContent = k;
            const dd = document.createElement('dd');
            dd.textContent = String(v);
            dl.append(dt, dd);
        }
        card.append(dl);
        wrapper.append(card);
    }

    return wrapper;
};

const buildFlatTableVisual = (arr) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'visual-stack';

    const cols = Array.from(new Set(arr.flatMap((row) => Object.keys(row))));
    const tableWrap = document.createElement('div');
    tableWrap.className = 'visual-table-wrap';
    const table = document.createElement('table');
    table.className = 'visual-table';

    const thead = document.createElement('thead');
    const hRow = document.createElement('tr');
    const idxTh = document.createElement('th');
    idxTh.textContent = '#';
    hRow.append(idxTh);
    for (const col of cols) {
        const th = document.createElement('th');
        th.textContent = col;
        hRow.append(th);
    }
    thead.append(hRow);
    table.append(thead);

    const tbody = document.createElement('tbody');
    arr.forEach((row, idx) => {
        const tr = document.createElement('tr');
        const idxTd = document.createElement('td');
        idxTd.className = 'muted-cell';
        idxTd.textContent = String(idx + 1);
        tr.append(idxTd);
        for (const col of cols) {
            const td = document.createElement('td');
            td.className = 'mono-cell';
            td.textContent = row[col] === undefined ? '' : String(row[col]);
            tr.append(td);
        }
        tbody.append(tr);
    });
    table.append(tbody);
    tableWrap.append(table);
    wrapper.append(tableWrap);
    return wrapper;
};

const buildStringPillsVisual = (arr) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'visual-stack';

    const heading = document.createElement('div');
    heading.className = 'visual-section-heading';
    heading.textContent = `${arr.length} Items`;
    wrapper.append(heading);

    const list = document.createElement('div');
    list.className = 'pill-cloud';
    for (const item of arr) {
        const pill = document.createElement('span');
        pill.className = 'string-pill';
        pill.textContent = item;
        list.append(pill);
    }
    wrapper.append(list);
    return wrapper;
};

export const createVisualizer = ({ editors, sourceData }) => {
    const duplicateMap = findDuplicateAstPaths(sourceData);
    let currentState = {
        path: '',
        data: null,
        rawText: '',
        kind: 'json',
        tabs: [],
        activeTab: 'json',
        codeText: '',
        codeLanguage: 'plaintext',
        htmlSrcdoc: '',
        facts: [],
        duplicates: []
    };
    let renderToken = 0;

    const updateCopyButton = () => {
        const btn = getEl('copyResultButtonId');
        if (!btn) return;
        if (currentState.activeTab === 'code') btn.textContent = 'Copy Code';
        else if (currentState.activeTab === 'text') btn.textContent = 'Copy Text';
        else btn.textContent = 'Copy JSON';
    };

    const getCopyText = () => {
        if (currentState.activeTab === 'code') return currentState.codeText || currentState.rawText;
        if (currentState.activeTab === 'text') return typeof currentState.data === 'string' ? currentState.data : currentState.rawText;
        return currentState.rawText;
    };

    const renderTabs = () => {
        const tabsEl = getEl('resultTabsId');
        if (!tabsEl) return;
        tabsEl.replaceChildren();

        if (currentState.tabs.length <= 1) {
            tabsEl.hidden = true;
            return;
        }

        for (const tab of currentState.tabs) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `view-toggle-btn${tab.id === currentState.activeTab ? ' is-active' : ''}`;
            btn.dataset.tab = tab.id;
            btn.setAttribute('aria-pressed', String(tab.id === currentState.activeTab));
            btn.textContent = tab.label;
            tabsEl.append(btn);
        }
        tabsEl.hidden = false;
    };

    const showActiveTab = async () => {
        const token = ++renderToken;
        const visualPanel = getEl('resultVisualPanelId');
        const previewFrame = getEl('resultPreviewFrameId');
        const monacoHost = getEl('resultJsonEditorId');
        const tab = currentState.activeTab;

        renderTabs();
        updateCopyButton();

        if (visualPanel) visualPanel.hidden = tab !== 'visual';
        if (previewFrame) previewFrame.hidden = tab !== 'preview';
        if (monacoHost) monacoHost.hidden = tab === 'visual' || tab === 'preview';

        if (tab === 'visual') {
            if (visualPanel) {
                visualPanel.replaceChildren();
                const content = currentState.buildVisual ? currentState.buildVisual() : null;
                if (content) visualPanel.append(content);
            }
            return;
        }

        if (tab === 'preview') {
            if (previewFrame) {
                previewFrame.srcdoc = currentState.htmlSrcdoc || '';
            }
            return;
        }

        if (tab === 'text') {
            const lang = detectTextLanguage(currentState.path);
            editors.resultJson.set(String(currentState.data ?? ''), lang);
            editors.resultJson.layout();
            return;
        }

        if (tab === 'code') {
            if (currentState.kind === 'html') {
                editors.resultJson.set(currentState.codeText, 'html');
                editors.resultJson.layout();
                return;
            }
            if (currentState.kind === 'ast') {
                if (!currentState.codeText) {
                    editors.resultJson.set('// Generating JavaScript from AST…', 'javascript');
                    try {
                        const generated = await generateJsFromAst(currentState.data);
                        if (token !== renderToken) return;
                        currentState.codeText = generated;
                        editors.resultJson.set(generated, 'javascript');
                    } catch (err) {
                        if (token !== renderToken) return;
                        const fallback = `// Could not load estree-printer from CDN to regenerate JavaScript.\n// ${err.message}\n// Switch to the "Raw JSON" tab to inspect the AST.`;
                        currentState.codeText = fallback;
                        editors.resultJson.set(fallback, 'javascript');
                    }
                } else {
                    editors.resultJson.set(currentState.codeText, 'javascript');
                }
                editors.resultJson.layout();
                return;
            }
        }

        editors.resultJson.set(currentState.rawText, 'json');
        editors.resultJson.layout();
    };

    const inspect = ({ path, data, rawText }) => {
        const duplicates = duplicateMap.get(path) || [];
        renderBreadcrumbs(path);

        if (isAstNode(data)) {
            currentState = {
                path,
                data,
                rawText,
                kind: 'ast',
                tabs: [
                    { id: 'code', label: 'Code' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'code',
                codeText: '',
                codeLanguage: 'javascript',
                htmlSrcdoc: '',
                facts: extractAstFacts(data),
                duplicates,
                buildVisual: null
            };
        } else if (isHtmlTree(data)) {
            const html = serializeHtmlTree(data);
            currentState = {
                path,
                data,
                rawText,
                kind: 'html',
                tabs: [
                    { id: 'code', label: 'HTML' },
                    { id: 'preview', label: 'Preview' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'code',
                codeText: html,
                codeLanguage: 'html',
                htmlSrcdoc: html,
                facts: extractHtmlFacts(data),
                duplicates,
                buildVisual: null
            };
        } else if (typeof data === 'string') {
            const lines = data.split(/\r?\n/).length;
            currentState = {
                path,
                data,
                rawText,
                kind: 'text',
                tabs: [
                    { id: 'text', label: 'Text' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'text',
                codeText: '',
                codeLanguage: detectTextLanguage(path),
                htmlSrcdoc: '',
                facts: [
                    { label: 'Format', value: detectTextLanguage(path) },
                    { label: 'Lines', value: String(lines) },
                    { label: 'Size', value: formatBytes(new TextEncoder().encode(data).length) }
                ],
                duplicates,
                buildVisual: null
            };
        } else if (isRulesMatrix(data)) {
            currentState = {
                path,
                data,
                rawText,
                kind: 'rules',
                tabs: [
                    { id: 'visual', label: 'Visual' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'visual',
                codeText: '',
                codeLanguage: 'json',
                htmlSrcdoc: '',
                facts: [{ label: 'Hosts', value: String(Object.keys(data).length) }],
                duplicates,
                buildVisual: () => buildRulesVisual(data)
            };
        } else if (isMappingsTable(data)) {
            currentState = {
                path,
                data,
                rawText,
                kind: 'mappings',
                tabs: [
                    { id: 'visual', label: 'Visual' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'visual',
                codeText: '',
                codeLanguage: 'json',
                htmlSrcdoc: '',
                facts: [{ label: 'Mappings', value: String(Object.keys(data).length) }],
                duplicates,
                buildVisual: () => buildMappingsVisual(data, path)
            };
        } else if (isPackageJson(data)) {
            currentState = {
                path,
                data,
                rawText,
                kind: 'package',
                tabs: [
                    { id: 'visual', label: 'Visual' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'visual',
                codeText: '',
                codeLanguage: 'json',
                htmlSrcdoc: '',
                facts: [
                    { label: 'Name', value: data.name },
                    { label: 'Version', value: data.version }
                ],
                duplicates,
                buildVisual: () => buildPackageVisual(data)
            };
        } else if (isGuidelinesObject(data)) {
            currentState = {
                path,
                data,
                rawText,
                kind: 'guidelines',
                tabs: [
                    { id: 'visual', label: 'Visual' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'visual',
                codeText: '',
                codeLanguage: 'json',
                htmlSrcdoc: '',
                facts: [{ label: 'Slots', value: Object.keys(data).join(', ') }],
                duplicates,
                buildVisual: () => buildGuidelinesVisual(data)
            };
        } else if (isFlatObjectArray(data)) {
            currentState = {
                path,
                data,
                rawText,
                kind: 'table',
                tabs: [
                    { id: 'visual', label: 'Visual' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'visual',
                codeText: '',
                codeLanguage: 'json',
                htmlSrcdoc: '',
                facts: [{ label: 'Rows', value: String(data.length) }],
                duplicates,
                buildVisual: () => buildFlatTableVisual(data)
            };
        } else if (isStringArray(data)) {
            currentState = {
                path,
                data,
                rawText,
                kind: 'pills',
                tabs: [
                    { id: 'visual', label: 'Visual' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'visual',
                codeText: '',
                codeLanguage: 'json',
                htmlSrcdoc: '',
                facts: [{ label: 'Items', value: String(data.length) }],
                duplicates,
                buildVisual: () => buildStringPillsVisual(data)
            };
        } else if (data && typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length > 0) {
            currentState = {
                path,
                data,
                rawText,
                kind: 'catalog',
                tabs: [
                    { id: 'visual', label: 'Visual' },
                    { id: 'json', label: 'Raw JSON' }
                ],
                activeTab: 'visual',
                codeText: '',
                codeLanguage: 'json',
                htmlSrcdoc: '',
                facts: [
                    { label: 'Entries', value: String(Object.keys(data).length) },
                    { label: 'Lines', value: estimateJsonLines(data).toLocaleString() }
                ],
                duplicates,
                buildVisual: () => buildCatalogVisual(data, path, duplicateMap)
            };
        } else {
            currentState = {
                path,
                data,
                rawText,
                kind: 'json',
                tabs: [{ id: 'json', label: 'Raw JSON' }],
                activeTab: 'json',
                codeText: '',
                codeLanguage: 'json',
                htmlSrcdoc: '',
                facts: [],
                duplicates,
                buildVisual: null
            };
        }

        renderFactsStrip(currentState.facts, currentState.duplicates);
        showActiveTab();
    };

    const showRawMessage = (text) => {
        renderBreadcrumbs('');
        renderFactsStrip([]);
        currentState = {
            ...currentState,
            tabs: [],
            activeTab: 'json',
            rawText: text
        };
        const tabsEl = getEl('resultTabsId');
        if (tabsEl) tabsEl.hidden = true;
        const visualPanel = getEl('resultVisualPanelId');
        if (visualPanel) visualPanel.hidden = true;
        const previewFrame = getEl('resultPreviewFrameId');
        if (previewFrame) previewFrame.hidden = true;
        const monacoHost = getEl('resultJsonEditorId');
        if (monacoHost) monacoHost.hidden = false;
        editors.resultJson.set(text, 'plaintext');
        editors.resultJson.layout();
        updateCopyButton();
    };

    const setTab = (tabId) => {
        if (!currentState.tabs.some((t) => t.id === tabId)) return;
        currentState.activeTab = tabId;
        showActiveTab();
    };

    return {
        inspect,
        showRawMessage,
        setTab,
        getCopyText,
        duplicateMap
    };
};

export default createVisualizer;
