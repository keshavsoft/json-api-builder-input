import { generate } from 'https://cdn.jsdelivr.net/npm/astring@1.9.0/+esm';
import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import indexJson from 'https://keshavsoft.github.io/json-api-builder-input/json/v8/index.json' with {type: 'json'};

const receiveSuppliedJs = () => {
    const transferId = new URLSearchParams(window.location.search).get('transferId');
    if (!transferId) return Promise.resolve(null);

    return new Promise((resolve) => {
        const channel = new BroadcastChannel('endpointsjs-ast-js');
        const timeoutId = window.setTimeout(() => {
            channel.close();
            resolve(null);
        }, 5000);

        channel.addEventListener('message', ({ data }) => {
            if (data?.type !== 'load-js' || data.transferId !== transferId) return;

            window.clearTimeout(timeoutId);
            channel.close();
            resolve(data.jsCode ?? '');
        });

        channel.postMessage({
            type: 'js-ready',
            transferId
        });
    });
};

const start = async () => {
    try {
        const suppliedJsPromise = receiveSuppliedJs();
        const fallbackJs = indexJson?.templates?.endPointsJson
            ? generate(indexJson.templates.endPointsJson, { indent: '  ', lineEnd: '\n' })
            : '';

        const suppliedJs = await suppliedJsPromise;
        const initialJs = suppliedJs ?? fallbackJs;

        const editorInstances = await editors(initialJs);

        addListeners(indexJson, editorInstances);
    } catch (error) {
        console.error(error);
    }
};

start().then();