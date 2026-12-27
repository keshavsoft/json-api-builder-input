import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import actions from './addListeners/actions.js';
import createExplorer from './explorer.js';
import createVisualizer from './visualizer/index.js';
import { showJsonSummary } from './summary.js';

const indexJsonUrl = 'https://keshavsoft.github.io/json-api-builder-input/json/v22/index.json';
const DEFAULT_JSON_PATH = '$.public';

const showSourceLink = (url) => {
    const statusEl = document.getElementById('status');
    if (!statusEl) return;
    statusEl.href = url;
    statusEl.textContent = url;
};

const showVersionBadge = (data) => {
    const badgeEl = document.getElementById('versionBadgeId');
    if (!badgeEl) return;
    if (data && typeof data === 'object' && data.version !== undefined) {
        badgeEl.textContent = String(data.version);
        badgeEl.hidden = false;
    } else {
        badgeEl.hidden = true;
    }
};

const updateSearchCount = (text) => {
    const countEl = document.getElementById('searchCountId');
    if (!countEl) return;
    countEl.textContent = text;
    countEl.hidden = !text;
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
    showVersionBadge(indexJson);

    const urlJsonPath = new URLSearchParams(window.location.search).get('jsonPath');
    const initialPath = urlJsonPath || DEFAULT_JSON_PATH;
    const inputEl = document.getElementById('jsonPathInputId');
    if (inputEl) inputEl.value = initialPath;

    const editorApi = await editors({ indexJson });
    const visualizer = createVisualizer({ editors: editorApi, sourceData: indexJson });

    const explorer = createExplorer({
        containerId: 'explorerPanelId',
        data: indexJson,
        initialPath,
        duplicateMap: visualizer.duplicateMap,
        onSearchCount: updateSearchCount
    });

    showJsonSummary('sourceMetaId', 'sourceCountsId', indexJson, editorApi.getSourceText(), { isSource: true });
    addListeners({ editors: editorApi, explorer, visualizer });

    actions.queryJsonPathAction();
};

start().then();
