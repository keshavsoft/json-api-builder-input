import leftEditor from './left/index.js';
import importAstEditor from './importAst/index.js';
import mountAstEditor from './mountAst/index.js';
import rightEditor from './right/index.js';

const wrapEditor = (instance) => ({
    instance,
    get: () => instance.getValue(),
    set: (value) => instance.setValue(value ?? '')
});

const startFunc = async ({ initialJs = '', importAstJson = {}, mountAstJson = {} } = {}) => {
    const [sourceJsInstance, importAstInstance, mountAstInstance, hookedJsInstance] = await Promise.all([
        leftEditor(initialJs),
        importAstEditor(importAstJson),
        mountAstEditor(mountAstJson),
        rightEditor('')
    ]);

    return {
        sourceJs: wrapEditor(sourceJsInstance),
        importAst: wrapEditor(importAstInstance),
        mountAst: wrapEditor(mountAstInstance),
        hookedJs: wrapEditor(hookedJsInstance)
    };
};

export default startFunc;