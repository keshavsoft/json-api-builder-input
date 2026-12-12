import MonacoEditor from './monaco/MonacoEditor.js';
import addListeners from './addListeners/index.js';
import specJson from "https://keshavsoft.github.io/json-api-builder-input/json/v6/index.json" with  {type: "json"};

const templateEditor = new MonacoEditor({
    elementId: 'templateEditorId',
    language: 'json',
    value: JSON.stringify(specJson)
});

const dataEditor = new MonacoEditor({
    elementId: 'dataEditorId',
    language: 'json',
    value: JSON.stringify(
        { name: "KeshavSoft" },
        null, 4)
});

const specEditor = new MonacoEditor({
    elementId: 'specEditorId',
    language: 'json',
    value: JSON.stringify(
        { name: "show the result here" },
        null, 4)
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
