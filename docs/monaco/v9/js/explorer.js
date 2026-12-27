import {
    classifyNode,
    estimateJsonLines,
    formatBytes,
    formatCompactLines,
    formatKeyPath
} from './visualizer/classify.js';

const collectLeafBadges = (value, badges = new Set(), depth = 0) => {
    const info = classifyNode(value);
    if (info.cls !== 'json' || depth >= 3) {
        badges.add(info.badge);
        return badges;
    }
    const entries = Object.values(value);
    if (entries.length === 0) {
        badges.add(info.badge);
        return badges;
    }
    if (depth >= 1 && entries.some((child) => child === null || typeof child !== 'object')) {
        badges.add('JSON');
        return badges;
    }
    for (const child of entries) collectLeafBadges(child, badges, depth + 1);
    return badges;
};

const buildSummaryLine = (value) => {
    if (Array.isArray(value)) {
        return `${value.length} ${value.length === 1 ? 'item' : 'items'}`;
    }
    if (value && typeof value === 'object') {
        const entries = Object.entries(value);
        if (entries.length === 0) return 'Empty object';
        return entries.map(([key, child]) => {
            if (Array.isArray(child)) return `${key} (${child.length})`;
            if (child && typeof child === 'object') {
                const { cls } = classifyNode(child);
                if (cls === 'json') return `${key} (${Object.keys(child).length})`;
            }
            return key;
        }).join(', ');
    }
    return String(value);
};

const findRootMatchPath = (cards, rawPath) => {
    if (!rawPath) return '';
    for (const card of cards) {
        if (
            rawPath === card.path ||
            rawPath.startsWith(`${card.path}.`) ||
            rawPath.startsWith(`${card.path}[`)
        ) {
            return card.path;
        }
    }
    return '';
};

const hasDuplicateInside = (cardPath, duplicateMap) => {
    if (!duplicateMap || duplicateMap.size === 0) return false;
    for (const path of duplicateMap.keys()) {
        if (path === cardPath || path.startsWith(`${cardPath}.`) || path.startsWith(`${cardPath}[`)) {
            return true;
        }
    }
    return false;
};

export const buildRootCards = (rootJson, duplicateMap) => {
    if (!rootJson || typeof rootJson !== 'object' || Array.isArray(rootJson)) {
        return [];
    }

    const cards = [];
    for (const [key, value] of Object.entries(rootJson)) {
        if (key === 'version' && (value === null || typeof value !== 'object')) {
            continue;
        }
        const path = formatKeyPath('$', key);
        const lines = estimateJsonLines(value);
        const bytes = new TextEncoder().encode(JSON.stringify(value, null, 2)).length;
        const itemCount = Array.isArray(value)
            ? value.length
            : value && typeof value === 'object'
                ? Object.keys(value).length
                : 0;
        const countLabel = Array.isArray(value)
            ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'}`
            : value && typeof value === 'object'
                ? `${itemCount} ${itemCount === 1 ? 'key' : 'keys'}`
                : 'value';
        const badges = Array.from(collectLeafBadges(value));
        const summary = buildSummaryLine(value);
        const hasDuplicate = hasDuplicateInside(path, duplicateMap);

        cards.push({
            key,
            path,
            lines,
            lineLabel: formatCompactLines(lines),
            sizeLabel: formatBytes(bytes),
            itemCount,
            countLabel,
            badges,
            summary,
            hasDuplicate,
            searchText: `${key} ${path} ${summary} ${badges.join(' ')} ${hasDuplicate ? 'duplicate' : ''}`.toLowerCase()
        });
    }

    return cards;
};

export const filterRootCards = (cards, rawQuery) => {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return { query: '', items: cards };
    return {
        query,
        items: cards.filter((card) => card.searchText.includes(query))
    };
};

export const createExplorer = ({ containerId, data, initialPath = '', duplicateMap, onSearchCount }) => {
    const container = document.getElementById(containerId);
    const cards = buildRootCards(data, duplicateMap);

    let activePath = findRootMatchPath(cards, initialPath);
    let currentQuery = '';

    const renderCard = (card) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'root-card';
        if (card.path === activePath) button.classList.add('is-active');
        button.dataset.path = card.path;
        button.setAttribute('aria-pressed', String(card.path === activePath));
        button.title = `${card.path} · ${card.lines.toLocaleString()} lines · ${card.sizeLabel}`;

        const top = document.createElement('div');
        top.className = 'root-card-top';

        const title = document.createElement('span');
        title.className = 'root-card-title';
        title.textContent = card.key;

        const count = document.createElement('span');
        count.className = 'root-card-count';
        count.textContent = card.countLabel;

        top.append(title, count);

        const summary = document.createElement('p');
        summary.className = 'root-card-summary';
        summary.textContent = card.summary;

        const bottom = document.createElement('div');
        bottom.className = 'root-card-bottom';

        const badgeList = document.createElement('div');
        badgeList.className = 'root-card-badges';
        for (const label of card.badges) {
            const badge = document.createElement('span');
            badge.className = `explorer-badge badge-${label.toLowerCase()}`;
            badge.textContent = label;
            badgeList.append(badge);
        }
        if (card.hasDuplicate) {
            const dup = document.createElement('span');
            dup.className = 'explorer-badge badge-duplicate';
            dup.textContent = 'Dup';
            dup.title = 'Contains duplicate AST template';
            badgeList.append(dup);
        }

        const stats = document.createElement('span');
        stats.className = 'root-card-stats';
        stats.textContent = `${card.lineLabel} · ${card.sizeLabel}`;

        bottom.append(badgeList, stats);
        button.append(top, summary, bottom);

        return button;
    };

    const render = () => {
        if (!container) return;
        const { query, items } = filterRootCards(cards, currentQuery);
        const isQueryActive = query.length > 0;

        if (onSearchCount) {
            onSearchCount(isQueryActive ? `${items.length}/${cards.length}` : '');
        }

        container.replaceChildren();

        if (items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'explorer-empty';
            empty.textContent = isQueryActive
                ? `No matching sections for "${currentQuery.trim()}".`
                : 'No root sections found in indexJson.';
            container.append(empty);
            return;
        }

        const grid = document.createElement('div');
        grid.className = 'root-cards-grid';
        for (const card of items) grid.append(renderCard(card));
        container.append(grid);
    };

    const setActivePath = (path, { scroll = true } = {}) => {
        activePath = findRootMatchPath(cards, path);
        render();

        if (scroll && container && activePath) {
            const matchEl = Array.from(container.querySelectorAll('.root-card'))
                .find((el) => el.dataset.path === activePath);
            matchEl?.scrollIntoView({ block: 'nearest' });
        }
    };

    const setQuery = (nextQuery) => {
        currentQuery = nextQuery ?? '';
        render();
    };

    render();

    return {
        setActivePath,
        setQuery,
        render
    };
};

export default createExplorer;
