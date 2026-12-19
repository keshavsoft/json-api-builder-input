import buildJsButtonId from "./buildJsButton.js";
import renderButtonId from "./renderButtonId.js";

const startFunc = (specBase, editorInstances) => {
    buildJsButtonId(specBase, editorInstances);

    renderButtonId(editorInstances);
};

export default startFunc;