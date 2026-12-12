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

const fillSelect = () => {
    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: ["", ...Object.keys(specJson?.templates)],
        targetHtmlId: "selectId"
    });
};

const start = async () => {
    try {
        await Promise.all([
            dataEditor.initialize(),
            specEditor.initialize()
        ]);
        fillSelect();
        addListeners({ dataEditor, specEditor });
    } catch (error) {
        console.error(error);
    };
};

start();
