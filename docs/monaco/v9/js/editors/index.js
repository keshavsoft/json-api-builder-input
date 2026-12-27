import leftEditor from './left/index.js';
import rightEditor from './right/index.js';

const wrapEditor = (instance) => ({
    instance,
    get: () => instance.getValue(),
    set: (value, language) => instance.setValue(value ?? '', language),
    layout: () => instance.layout()
});

const startFunc = async ({ indexJson = {}, initialResult = {} } = {}) => {
    const resultJsonInstance = await rightEditor(initialResult);
    let fullJsonApi = null;
    let fullJsonPromise = null;

    const ensureFullJson = async () => {
        if (fullJsonApi) return fullJsonApi;
        if (!fullJsonPromise) {
            fullJsonPromise = leftEditor(indexJson).then((instance) => {
                fullJsonApi = wrapEditor(instance);
                return fullJsonApi;
            });
        }
        return fullJsonPromise;
    };

    const getSourceJson = () => {
        if (fullJsonApi) return JSON.parse(fullJsonApi.get());
        return indexJson;
    };

    const getSourceText = () => {
        if (fullJsonApi) return fullJsonApi.get();
        return JSON.stringify(indexJson, null, 2);
    };

    return {
        resultJson: wrapEditor(resultJsonInstance),
        ensureFullJson,
        getSourceJson,
        getSourceText,
        hasFullJson: () => Boolean(fullJsonApi)
    };
};

export default startFunc;
