import { generate } from "https://cdn.jsdelivr.net/npm/astring@1.9.0/+esm";

const astToJs = (parsed) => {
    if (parsed && typeof parsed === "object" && typeof parsed.type === "string") {
        return generate(parsed, { indent: "  ", lineEnd: "\n" });
    }

    return Object.entries(parsed || {})
        .map(([name, ast]) => `// --- ${name} ---\n${generate(ast, { indent: "  ", lineEnd: "\n" })}`)
        .join("\n\n");
};

const startFunc = (specBase, editorInstances) => {
    const buildJsButtonId = document.getElementById("buildJsButtonId");
    const selectedKeyEl = document.getElementById("selectedKeyId");

    buildJsButtonId.addEventListener("click", () => {
        const { definitions, selectedSpecEditor } = editorInstances;
        if (!selectedSpecEditor) return;

        try {
            const rawValue = definitions?.getValue?.();
            const ast = rawValue ? JSON.parse(rawValue) : specBase;
            const jsCode = astToJs(ast);

            if (selectedSpecEditor.monaco && selectedSpecEditor.model) {
                selectedSpecEditor.monaco.editor.setModelLanguage(
                    selectedSpecEditor.model,
                    "javascript"
                );
            }

            if (selectedKeyEl) {
                selectedKeyEl.textContent = "generated js";
            }

            selectedSpecEditor.setValue(jsCode);
        } catch (error) {
            selectedSpecEditor.setValue(`// Error generating JS: ${error.message}`);
        }
    });
};

export default startFunc;