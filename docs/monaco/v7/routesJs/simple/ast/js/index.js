import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import indexJson from 'https://keshavsoft.github.io/json-api-builder-input/json/v9/index.json' with {type: 'json'};

const start = async () => {
    const simple = indexJson.templates.routesJson?.simple;

    const editorInstances = await editors(simple);

    addListeners(simple, editorInstances);
};

start().then();