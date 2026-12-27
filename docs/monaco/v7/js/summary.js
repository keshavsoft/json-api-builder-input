const formatBytes = (bytes) => (bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`);

const describeValueType = (value) => {
    if (value === null) return 'null';
    if (Array.isArray(value)) return 'array';
    return typeof value;
};

const summarizeArray = (arr) => {
    if (arr.length === 0) return 'No matching nodes';
    const typeCounts = new Map();
    for (const item of arr) {
        const type = describeValueType(item);
        typeCounts.set(type, (typeCounts.get(type) ?? 0) + 1);
    }
    return Array.from(typeCounts, ([type, count]) => `${count} ${type}${count === 1 ? '' : 's'}`).join(', ');
};

const summarizeObject = (obj, { skipVersion = false } = {}) => {
    const entries = Object.entries(obj).filter(([key]) => !(skipVersion && key === 'version'));
    if (entries.length === 0) return 'Empty object';
    return entries.map(([key, value]) => {
        if (Array.isArray(value)) return `${key} ${value.length}`;
        if (value && typeof value === 'object') return `${key} ${Object.keys(value).length}`;
        return key;
    }).join(', ');
};

export const setSummaryText = (metaId, countsId, metaText, countsText = '') => {
    const metaEl = document.getElementById(metaId);
    const countsEl = document.getElementById(countsId);
    if (!metaEl || !countsEl) return;

    metaEl.textContent = metaText;
    countsEl.textContent = countsText;
    countsEl.title = countsText;
};

export const showJsonSummary = (metaId, countsId, data, text, { isSource = false } = {}) => {
    const lines = text.split(/\r?\n/).length;
    const size = formatBytes(new TextEncoder().encode(text).length);
    const lineLabel = `${lines.toLocaleString()} ${lines === 1 ? 'line' : 'lines'}`;

    if (Array.isArray(data)) {
        const countLabel = `${data.length.toLocaleString()} ${data.length === 1 ? 'item' : 'items'}`;
        setSummaryText(metaId, countsId, `Array (${countLabel}) · ${lineLabel} · ${size}`, summarizeArray(data));
        return;
    }

    if (data && typeof data === 'object') {
        const keys = Object.keys(data);
        const lead = isSource && data.version !== undefined
            ? String(data.version)
            : `Object (${keys.length.toLocaleString()} ${keys.length === 1 ? 'key' : 'keys'})`;
        setSummaryText(
            metaId,
            countsId,
            `${lead} · ${lineLabel} · ${size}`,
            summarizeObject(data, { skipVersion: isSource })
        );
        return;
    }

    setSummaryText(metaId, countsId, `${describeValueType(data)} · ${lineLabel} · ${size}`, 'Single scalar value');
};
