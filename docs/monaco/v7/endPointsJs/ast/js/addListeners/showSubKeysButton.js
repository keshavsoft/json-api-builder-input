import { generate } from "https://cdn.jsdelivr.net/npm/astring@1.9.0/+esm";

const startFunc = (_specBase, editorInstances) => {
    document.getElementById("buildJsButtonId").addEventListener("click", () => {
        const ast = JSON.parse(editorInstances.definitions.getValue());
        const jsCode = generate(ast, { indent: "  ", lineEnd: "\n" });

        const target = editorInstances.selectedSpecEditor;
        target.monaco.editor.setModelLanguage(target.model, "javascript");
        target.setValue(jsCode);
        document.getElementById("selectedKeyId").textContent = "generated js";
    });
};

export default startFunc;
