import MonacoEditor from './monaco/MonacoEditor.js';
import addListeners from './addListeners/index.js';
import specJson from "https://keshavsoft.github.io/json-api-builder-input/json/v6/index.json" with  {type: "json"};

const templateEditor = new MonacoEditor({
    elementId: 'templateEditorId',
    language: 'json',
    value: JSON.stringify(specJson, null, 2)
});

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
        addListeners({ templateEditor, dataEditor, specEditor });
        await Promise.all([
            templateEditor.initialize(),
            dataEditor.initialize(),
            specEditor.initialize()
        ]);
    } catch (error) {
        console.error(error);
    };
};

start();
