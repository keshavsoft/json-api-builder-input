import MonacoEditor from './monaco/MonacoEditor.js';
import addListeners from './addListeners/index.js';
import specJson from "https://keshavsoft.github.io/json-api-builder-input/json/v6/index.json" with  {type: "json"};

const dataEditor = new MonacoEditor({
    elementId: 'dataEditorId',
    language: 'json',
    value: JSON.stringify(specJson?.templates, null, 2)
});

const specEditor = new MonacoEditor({
    elementId: 'specEditorId',
    language: 'json',
    value: JSON.stringify(specJson?.snippets, null, 2)
});

const start = async () => {
    try {
        addListeners({ dataEditor, specEditor });
        await Promise.all([
            dataEditor.initialize(),
            specEditor.initialize()
        ]);
    } catch (error) {
        console.error(error);
    };
};

start();
