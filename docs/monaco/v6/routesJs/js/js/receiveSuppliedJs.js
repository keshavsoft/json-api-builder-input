import { generate } from 'https://cdn.jsdelivr.net/npm/astring@1.9.0/+esm';
import indexJson from 'https://keshavsoft.github.io/json-api-builder-input/json/v8/index.json' with {type: 'json'};

const startFunc = () => {
    const transferId = new URLSearchParams(window.location.search).get('transferId');
    if (!transferId) {
        return Promise.resolve(generate(indexJson.templates.appJson, { indent: '  ', lineEnd: '\n' }));
    }

    return new Promise((resolve) => {
        const channel = new BroadcastChannel('appjs-ast-js');
        channel.addEventListener('message', ({ data }) => {
            if (data?.type !== 'load-js' || data.transferId !== transferId) return;
            channel.close();
            resolve(data.jsCode);
        });
        channel.postMessage({ type: 'js-ready', transferId });
    });
};

export default startFunc;