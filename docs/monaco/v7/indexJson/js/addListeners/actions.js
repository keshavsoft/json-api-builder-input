import { JSONPath } from "https://cdn.jsdelivr.net/npm/jsonpath-plus@10.3.0/+esm";

let context = {};

const copyWithFeedback = async (text, targetEl) => {
    await navigator.clipboard.writeText(text);
    const originalText = targetEl.textContent;
    targetEl.textContent = "Copied!";
    window.setTimeout(() => { targetEl.textContent = originalText; }, 1200);
};

export const actions = {
    setContext: (nextContext) => {
        context = nextContext;
    },

    queryJsonPathAction: () => {
        const jsonPath = document.getElementById("jsonPathInputId").value.trim();
        const fullJson = JSON.parse(context.editors.fullJson.get());
        const matches = JSONPath({ path: jsonPath, json: fullJson });
        const output = matches.length === 1 ? matches[0] : matches;

        context.editors.resultJson.set(JSON.stringify(output, null, 2));
        document.getElementById("selectedPathId").textContent = jsonPath;
    },

    copyResultAction: (_event, matchElement) => {
        copyWithFeedback(context.editors.resultJson.get(), matchElement);
    }
};

export default actions;
