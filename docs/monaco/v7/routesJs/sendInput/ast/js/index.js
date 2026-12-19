import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import indexJson from 'https://keshavsoft.github.io/json-api-builder-input/json/v9/index.json' with {type: 'json'};

const start = async () => {
    const sendInput = indexJson.templates.routesJson?.sendInput;

    const editorInstances = await editors(sendInput);

    addListeners(sendInput, editorInstances);
};

start().then();