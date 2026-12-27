const IDENTIFIER_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

export const formatKeyPath = (basePath, key) => (
    IDENTIFIER_RE.test(key) ? `${basePath}.${key}` : `${basePath}[${JSON.stringify(key)}]`
);

export const formatBytes = (bytes) => (
    bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(bytes >= 10240 ? 0 : 1)} KB`
);

export const formatCompactLines = (lines) => (
    lines >= 1000 ? `${(lines / 1000).toFixed(1)}k lines` : `${lines} ${lines === 1 ? 'line' : 'lines'}`
);

export const estimateJsonLines = (value) => {
    if (value === null || typeof value !== 'object') return 1;
    if (Array.isArray(value)) {
        if (value.length === 0) return 1;
        let total = 2;
        for (const item of value) total += estimateJsonLines(item);
        return total;
    }
    const keys = Object.keys(value);
    if (keys.length === 0) return 1;
    let total = 2;
    for (const key of keys) total += estimateJsonLines(value[key]);
    return total;
};

export const isHtmlTree = (value) => (
    Boolean(
        value &&
        typeof value === 'object' &&
        !Array.isArray(value) &&
        typeof value.tagName === 'string' &&
        Array.isArray(value.children)
    )
);

export const isAstNode = (value) => (
    Boolean(
        value &&
        typeof value === 'object' &&
        !Array.isArray(value) &&
        (
            value.type === 'Program' ||
            (typeof value.type === 'string' &&
                ('body' in value || 'specifiers' in value || 'callee' in value ||
                    'loc' in value || 'expression' in value || 'declarations' in value))
        )
    )
);

export const isRulesMatrix = (value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const entries = Object.values(value);
    if (entries.length === 0) return false;
    return entries.every((entry) => (
        entry &&
        typeof entry === 'object' &&
        !Array.isArray(entry) &&
        Array.isArray(entry.canHook) &&
        entry.canHook.every((item) => typeof item === 'string')
    ));
};

export const isMappingsTable = (value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const entries = Object.entries(value);
    if (entries.length < 2) return false;
    return entries.every(([, target]) => (
        typeof target === 'string' &&
        !target.includes('\n') &&
        /^[\w./-]+\.[a-z0-9]+$/i.test(target)
    ));
};

export const isPackageJson = (value) => (
    Boolean(
        value &&
        typeof value === 'object' &&
        !Array.isArray(value) &&
        typeof value.name === 'string' &&
        typeof value.version === 'string' &&
        ('scripts' in value || 'dependencies' in value || 'devDependencies' in value)
    )
);

export const isFlatObjectArray = (value) => {
    if (!Array.isArray(value) || value.length === 0) return false;
    return value.every((item) => (
        item &&
        typeof item === 'object' &&
        !Array.isArray(item) &&
        Object.values(item).every((v) => v === null || typeof v !== 'object')
    ));
};

export const isStringArray = (value) => (
    Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === 'string')
);

export const isGuidelinesObject = (value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const entries = Object.values(value);
    if (entries.length === 0) return false;
    return entries.every((entry) => (
        entry && typeof entry === 'object' && !Array.isArray(entry) && 'insertIndex' in entry
    ));
};

export const classifyNode = (value) => {
    if (value === null || typeof value === 'number' || typeof value === 'boolean') {
        return { badge: 'Value', cls: 'value' };
    }
    if (typeof value === 'string') {
        return { badge: 'Text', cls: 'text' };
    }
    if (Array.isArray(value)) {
        return { badge: 'Array', cls: 'array' };
    }
    if (isHtmlTree(value)) {
        return { badge: 'HTML', cls: 'html' };
    }
    if (isAstNode(value)) {
        return { badge: 'AST', cls: 'ast' };
    }
    return { badge: 'JSON', cls: 'json' };
};

export const detectTextLanguage = (path) => {
    const lower = path.toLowerCase();
    if (lower.includes('.md')) return 'markdown';
    if (lower.includes('.env')) return 'ini';
    if (lower.includes('.js')) return 'javascript';
    if (lower.includes('.html')) return 'html';
    if (lower.includes('.json')) return 'json';
    return 'plaintext';
};

export const parseBreadcrumbs = (path) => {
    const crumbs = [{ label: '$', path: '$' }];
    if (!path || path === '$') return crumbs;

    let i = path.startsWith('$') ? 1 : 0;
    let current = '$';

    while (i < path.length) {
        if (path[i] === '.') {
            i += 1;
            const start = i;
            while (i < path.length && path[i] !== '.' && path[i] !== '[') i += 1;
            const key = path.slice(start, i);
            if (!key) break;
            current = `${current}.${key}`;
            crumbs.push({ label: key, path: current });
            continue;
        }
        if (path[i] === '[') {
            const closeIdx = path.indexOf(']', i + 1);
            if (closeIdx === -1) break;
            const inner = path.slice(i + 1, closeIdx).trim();
            const unquoted = (inner.startsWith('"') && inner.endsWith('"')) || (inner.startsWith("'") && inner.endsWith("'"))
                ? inner.slice(1, -1)
                : inner;
            current = `${current}[${inner}]`;
            crumbs.push({ label: unquoted, path: current });
            i = closeIdx + 1;
            continue;
        }
        break;
    }

    return crumbs;
};

export const findDuplicateAstPaths = (rootJson) => {
    const bySignature = new Map();

    const walk = (node, path) => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node)) return;
        if (isAstNode(node) && node.type === 'Program') {
            const sig = JSON.stringify(node);
            if (!bySignature.has(sig)) bySignature.set(sig, []);
            bySignature.get(sig).push(path);
            return;
        }
        if (isHtmlTree(node)) return;
        for (const [key, child] of Object.entries(node)) {
            walk(child, formatKeyPath(path, key));
        }
    };

    walk(rootJson, '$');

    const duplicates = new Map();
    for (const paths of bySignature.values()) {
        if (paths.length > 1) {
            for (const p of paths) {
                duplicates.set(p, paths.filter((other) => other !== p));
            }
        }
    }
    return duplicates;
};
