import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = ({ editors, indexJson, snippetPaths }, container = document.body) => {
    actions.setContext({ editors, indexJson, snippetPaths });
    window.ks.domPrimitive.bindings.bindEvents(container, bindings, actions);
};

export default startFunc;
