import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (initialAst = {}) => {
    const editor = new MonacoEditor({
        elementId: 'importAstEditorId',
        language: 'json',
        value: JSON.stringify(initialAst, null, 2)
    });

    return editor.initialize();
};

export default startFunc;
