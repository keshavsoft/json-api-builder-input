import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = ({ editors, explorer, visualizer }, container = document.body) => {
    actions.setContext({ editors, explorer, visualizer });
    window.ks.domPrimitive.bindings.bindEvents(container, bindings, actions);
};

export default startFunc;
