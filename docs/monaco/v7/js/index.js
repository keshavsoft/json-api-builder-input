import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import actions from './addListeners/actions.js';
import { showJsonSummary } from './summary.js';

const indexJsonUrl = 'https://keshavsoft.github.io/json-api-builder-input/json/v21/index.json';

const showSourceLink = (url) => {
    const statusEl = document.getElementById('status');
    if (!statusEl) return;
    statusEl.href = url;
    statusEl.textContent = url;
};

const loadIndexJson = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to load ${url}: ${response.status} ${response.statusText}`);
    }
    return response.json();
};

const start = async () => {
    showSourceLink(indexJsonUrl);
    const indexJson = await loadIndexJson(indexJsonUrl);
    const editorApi = await editors({ indexJson });
    showJsonSummary('sourceMetaId', 'sourceCountsId', indexJson, editorApi.fullJson.get(), { isSource: true });
    addListeners({ editors: editorApi });

    const jsonPath = new URLSearchParams(window.location.search).get('jsonPath');
    if (jsonPath) document.getElementById('jsonPathInputId').value = jsonPath;
    actions.queryJsonPathAction();
};

start().then();