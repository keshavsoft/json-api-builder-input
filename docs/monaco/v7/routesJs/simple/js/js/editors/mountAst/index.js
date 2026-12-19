import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (initialAst = {}) => {
    const editor = new MonacoEditor({
        elementId: 'mountAstEditorId',
        language: 'json',
        value: JSON.stringify(initialAst, null, 2)
    });

    return editor.initialize();
};

export default startFunc;
