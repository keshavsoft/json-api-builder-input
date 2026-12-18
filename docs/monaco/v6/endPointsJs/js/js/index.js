import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import indexJson from 'https://keshavsoft.github.io/json-api-builder-input/json/v8/index.json' with {type: 'json'};
import receiveSuppliedJs from "./receiveSuppliedJs.js";

const start = async () => {
    const suppliedJs = await receiveSuppliedJs();
    const snippetKey = indexJson.snippets.appjs ? 'appjs' : 'routes';
    const snippets = indexJson.snippets[snippetKey];
    const snippetPaths = {
        importJsonPath: `$.snippets.${snippetKey}.importJson`,
        mountJsonPath: `$.snippets.${snippetKey}.mountJson`
    };

    document.getElementById('importAstPathId').textContent = snippetPaths.importJsonPath;
    document.getElementById('mountAstPathId').textContent = snippetPaths.mountJsonPath;

    const editorApi = await editors({
        initialJs: suppliedJs,
        importAstJson: snippets.importJson,
        mountAstJson: snippets.mountJson
    });

    addListeners({ editors: editorApi, indexJson, snippetPaths });
};

start().then();