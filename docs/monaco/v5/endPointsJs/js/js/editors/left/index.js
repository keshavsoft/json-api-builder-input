import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (initialJs = '') => {
    const definitionsEditor = new MonacoEditor({
        elementId: 'definitionsEditor',
        language: 'javascript',
        value: initialJs
    });

    return definitionsEditor.initialize();
};

export default startFunc;
