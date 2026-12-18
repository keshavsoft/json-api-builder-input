import leftEditor from './left/index.js';
import rightEditor from './right/index.js';

const wrapEditor = (instance) => ({
    instance,
    get: () => instance.getValue(),
    set: (value) => instance.setValue(value ?? '')
});

const startFunc = async ({ indexJson = {}, initialResult = {} } = {}) => {
    const [fullJsonInstance, resultJsonInstance] = await Promise.all([
        leftEditor(indexJson),
        rightEditor(initialResult)
    ]);

    return {
        fullJson: wrapEditor(fullJsonInstance),
        resultJson: wrapEditor(resultJsonInstance)
    };
};

export default startFunc;
