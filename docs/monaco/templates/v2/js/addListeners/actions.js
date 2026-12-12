import { generate } from "https://cdn.jsdelivr.net/npm/astring@1.9.0/+esm";

let editors = {};

function astToJs(parsed) {
  if (parsed && typeof parsed === "object" && typeof parsed.type === "string") {
    return generate(parsed, { indent: "\t", lineEnd: "\n" });
  }

  return Object.entries(parsed || {})
    .map(([name, ast]) => `// --- ${name} ---\n${generate(ast, { indent: "\t", lineEnd: "\n" })}`)
    .join("\n\n");
};

const showInEditor = (parsed) => {
  try {
    const jsCode = astToJs(parsed);
    const { specEditor } = editors;

    if (specEditor?.monaco && specEditor?.model) {
      specEditor.monaco.editor.setModelLanguage(specEditor.model, "javascript");
    }

    const badge = document.querySelector(".style3-badge");
    if (badge) badge.textContent = "js";

    specEditor.setValue(jsCode);
  } catch (error) {
    editors.specEditor?.setValue(`// Error generating JS: ${error.message}`);
  }
};

export const actions = {
  setEditors: (nextEditors = {}) => {
    editors = nextEditors;
  },
  generateSpecButtonClickFunc: () => {
    try {
      const selectValue = document.getElementById("selectId");
      const parsed = JSON.parse(editors.dataEditor.getValue());

      if (selectValue?.value === "") {
        showInEditor(parsed);
      } else {
        showInEditor(parsed[selectValue?.value]);
      };

    } catch (error) {
      editors.specEditor?.setValue(`// Error generating JS: ${error.message}`);
    }
  }
};

export default actions;
