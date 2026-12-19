import printWithLayout from "./printWithLayout.js";
import layout from "./layout.json" with { type: "json" };

const startFunc = (_specBase, editorInstances) => {
    document.getElementById("buildJsButtonId").addEventListener("click", () => {
        const ast = JSON.parse(editorInstances.definitions.getValue());
        const jsCode = printWithLayout(ast, layout);

        const target = editorInstances.selectedSpecEditor;
        target.monaco.editor.setModelLanguage(target.model, "javascript");
        target.setValue(jsCode);
        document.getElementById("selectedKeyId").textContent = "generated js";
    });
};

export default startFunc;
