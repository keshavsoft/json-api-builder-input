import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = ({ editors, explorer }, container = document.body) => {
    actions.setContext({ editors, explorer });
    window.ks.domPrimitive.bindings.bindEvents(container, bindings, actions);
};

export default startFunc;
