const VOID_TAGS = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img',
    'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

const escapeHtml = (str) => String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const escapeAttr = (str) => escapeHtml(str).replaceAll('"', '&quot;');

const formatAttributes = (node) => {
    const parts = [];
    const attrs = node.attributes && typeof node.attributes === 'object' ? { ...node.attributes } : {};

    if (Array.isArray(node.classList) && node.classList.length > 0 && attrs.class === undefined) {
        parts.push(`class="${escapeAttr(node.classList.join(' '))}"`);
    }

    for (const [key, value] of Object.entries(attrs)) {
        if (value === false || value === null || value === undefined) continue;
        if (value === true) parts.push(key);
        else parts.push(`${key}="${escapeAttr(value)}"`);
    }

    return parts.length > 0 ? ` ${parts.join(' ')}` : '';
};

const serializeNode = (node, depth = 0) => {
    if (node === null || node === undefined) return '';
    if (typeof node === 'string' || typeof node === 'number') {
        return `${'  '.repeat(depth)}${escapeHtml(node)}`;
    }
    if (typeof node !== 'object' || typeof node.tagName !== 'string') return '';

    const indent = '  '.repeat(depth);
    const tag = node.tagName;
    const attrStr = formatAttributes(node);
    const isVoid = VOID_TAGS.has(tag.toLowerCase());

    if (isVoid) {
        return `${indent}<${tag}${attrStr}>`;
    }

    const children = Array.isArray(node.children) ? node.children : [];
    const hasText = node.textContent !== undefined && node.textContent !== null && node.textContent !== '';

    if (children.length === 0) {
        const text = hasText ? escapeHtml(node.textContent) : '';
        return `${indent}<${tag}${attrStr}>${text}</${tag}>`;
    }

    const lines = [`${indent}<${tag}${attrStr}>`];
    if (hasText) {
        lines.push(`${'  '.repeat(depth + 1)}${escapeHtml(node.textContent)}`);
    }
    for (const child of children) {
        const serialized = serializeNode(child, depth + 1);
        if (serialized) lines.push(serialized);
    }
    lines.push(`${indent}</${tag}>`);
    return lines.join('\n');
};

export const serializeHtmlTree = (root) => {
    const body = serializeNode(root, 0);
    if (root?.tagName?.toLowerCase() === 'html') {
        return `<!doctype html>\n${body}`;
    }
    return body;
};

export const extractHtmlFacts = (root) => {
    let nodes = 0;
    let title = '';
    let forms = 0;
    let inputs = 0;
    let scripts = 0;
    let links = 0;

    const walk = (node) => {
        if (!node || typeof node !== 'object') return;
        if (typeof node.tagName === 'string') {
            nodes += 1;
            const tag = node.tagName.toLowerCase();
            if (tag === 'title' && node.textContent) title = String(node.textContent);
            if (tag === 'form') forms += 1;
            if (tag === 'input' || tag === 'select' || tag === 'textarea') inputs += 1;
            if (tag === 'script') scripts += 1;
            if (tag === 'link') links += 1;
        }
        if (Array.isArray(node.children)) {
            for (const child of node.children) walk(child);
        }
    };

    walk(root);

    const facts = [{ label: 'Root', value: `<${root.tagName}>` }, { label: 'Nodes', value: String(nodes) }];
    if (title) facts.push({ label: 'Title', value: title });
    if (forms > 0) facts.push({ label: 'Forms', value: `${forms} (${inputs} inputs)` });
    if (scripts > 0) facts.push({ label: 'Scripts', value: String(scripts) });
    if (links > 0) facts.push({ label: 'Styles/Links', value: String(links) });
    return facts;
};
