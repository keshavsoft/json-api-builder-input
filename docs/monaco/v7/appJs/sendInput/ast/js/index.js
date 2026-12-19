import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import indexJson from 'https://keshavsoft.github.io/json-api-builder-input/json/v9/index.json' with {type: 'json'};

const start = async () => {
    const editorInstances = await editors(indexJson.templates.appJson);

    addListeners(indexJson.templates.appJson, editorInstances);
};

start().then();