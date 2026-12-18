import { parse } from "https://cdn.jsdelivr.net/npm/acorn@8.14.0/+esm";
import { generate } from "https://cdn.jsdelivr.net/npm/astring@1.9.0/+esm";

const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

const toVariableName = (folderName) => {
    const normalized = folderName.replace(/[^a-zA-Z0-9]+(.)?/g, (_, next) => next ? next.toUpperCase() : "");
    return `${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}Routes`;
};

const toRoutePath = (folderName) => {
    return `/${folderName.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`;
};

const injectImport = ({ ast, localName, importPath, importSnippetTemplate }) => {
    ast.body = ast.body.filter(node =>
        !(node.type === "ImportDeclaration" && node.source?.value === importPath)
    );

    const importNode = deepClone(importSnippetTemplate);
    importNode.specifiers[0].local.name = localName;
    importNode.source.value = importPath;
    importNode.source.raw = JSON.stringify(importPath);

    const firstNonImport = ast.body.findIndex(node => node.type !== "ImportDeclaration");
    ast.body.splice(firstNonImport < 0 ? ast.body.length : firstNonImport, 0, importNode);

    return importNode;
};

const injectMount = ({ ast, localName, routePath, mountSnippetTemplate }) => {
    const mountNode = deepClone(mountSnippetTemplate);
    mountNode.expression.arguments[0].value = routePath;
    mountNode.expression.arguments[0].raw = JSON.stringify(routePath);

    if (mountNode.expression.arguments[1]?.callee) {
        mountNode.expression.arguments[1].callee.name = localName;
    }

    ast.body = ast.body.filter(node =>
        !(node.type === "ExpressionStatement" &&
            node.expression?.type === "CallExpression" &&
            node.expression.callee?.type === "MemberExpression" &&
            node.expression.callee.object?.name === "app" &&
            node.expression.callee.property?.name === "route" &&
            node.expression.arguments?.[0]?.value === routePath)
    );

    const exportIndex = ast.body.findIndex(node => node.type === "ExportDefaultDeclaration");
    ast.body.splice(exportIndex < 0 ? ast.body.length : exportIndex, 0, mountNode);

    return mountNode;
};

const renderAstPanels = (importAstEl, mountAstEl, importNode, mountNode) => {
    if (importAstEl && importNode) {
        importAstEl.textContent = JSON.stringify(importNode, null, 2);
    }
    if (mountAstEl && mountNode) {
        mountAstEl.textContent = JSON.stringify(mountNode, null, 2);
    }
};

const startFunc = (indexJson, editorInstances) => {
    const buildJsButtonId = document.getElementById("buildJsButtonId");
    const folderNameInput = document.getElementById("folderNameInputId");
    const fileNameInput = document.getElementById("fileNameInputId");
    const selectedKeyEl = document.getElementById("selectedKeyId");
    const importAstEl = document.getElementById("importAstJsonId");
    const mountAstEl = document.getElementById("mountAstJsonId");

    const snippets = indexJson?.snippets?.endpoints ?? indexJson?.snippets?.routes;
    renderAstPanels(importAstEl, mountAstEl, snippets?.importJson, snippets?.mountJson);

    buildJsButtonId.addEventListener("click", () => {
        const { definitions, selectedSpecEditor } = editorInstances;
        if (!selectedSpecEditor) return;

        const folderName = folderNameInput?.value.trim();
        const fileName = fileNameInput?.value.trim();

        if (!folderName || !fileName) {
            selectedSpecEditor.setValue("// Please provide both folder name and file name.");
            return;
        }

        try {
            const sourceJs = definitions?.getValue?.() || "";
            const ast = parse(sourceJs, {
                ecmaVersion: "latest",
                sourceType: "module"
            });

            const localName = toVariableName(folderName);
            const importPath = `./${folderName}/${fileName}`;
            const routePath = toRoutePath(folderName);

            const importNode = injectImport({
                ast,
                localName,
                importPath,
                importSnippetTemplate: snippets.importJson
            });

            const mountNode = injectMount({
                ast,
                localName,
                routePath,
                mountSnippetTemplate: snippets.mountJson
            });

            renderAstPanels(importAstEl, mountAstEl, importNode, mountNode);

            const hookedJs = generate(ast, { indent: "  ", lineEnd: "\n" });

            if (selectedKeyEl) {
                selectedKeyEl.textContent = `${routePath} → ${importPath}`;
            }

            selectedSpecEditor.setValue(hookedJs);
        } catch (error) {
            selectedSpecEditor.setValue(`// Error hooking JS: ${error.message}`);
        }
    });
};

export default startFunc;