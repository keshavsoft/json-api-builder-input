import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import indexJson from 'https://keshavsoft.github.io/json-api-builder-input/json/v8/index.json' with {type: 'json'};

const start = async () => {
    const editorInstances = await editors(indexJson.templates.endPointsJson);
    addListeners(indexJson.templates.endPointsJson, editorInstances);
};

start().then();