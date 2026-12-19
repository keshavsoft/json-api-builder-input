import { parse } from "https://cdn.jsdelivr.net/npm/acorn@8.14.0/+esm";
import { generate } from "https://cdn.jsdelivr.net/npm/astring@1.9.0/+esm";

let context = {};

const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

const toVariableName = (folderName) => {
    const normalized = folderName.replace(/[^a-zA-Z0-9]+(.)?/g, (_, next) => next ? next.toUpperCase() : "");
    return `${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}Routes`;
};

const toRoutePath = (folderName) =>
    `/${folderName.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`;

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
    mountNode.expression.callee.object.name = "routes";
    mountNode.expression.arguments[0].value = routePath;
    mountNode.expression.arguments[0].raw = JSON.stringify(routePath);
    mountNode.expression.arguments[1].callee.name = localName;

    const exportDecl = ast.body.find(node => node.type === "ExportDefaultDeclaration");
    const fnBody = exportDecl.declaration.body.body;

    const filteredBody = fnBody.filter(node =>
        !(node.type === "ExpressionStatement" &&
            node.expression?.type === "CallExpression" &&
            node.expression.callee?.object?.name === "routes" &&
            node.expression.callee?.property?.name === "route" &&
            node.expression.arguments?.[0]?.value === routePath)
    );

    const returnIndex = filteredBody.findIndex(node => node.type === "ReturnStatement");
    filteredBody.splice(returnIndex, 0, mountNode);
    exportDecl.declaration.body.body = filteredBody;

    return mountNode;
};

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

    hookJsAction: () => {
        const { editors, indexJson } = context;
        const folderName = document.getElementById("folderNameInputId").value.trim();
        const fileName = document.getElementById("fileNameInputId").value.trim();

        const ast = parse(editors.sourceJs.get(), { ecmaVersion: "latest", sourceType: "module" });
        const snippets = indexJson.snippets.routes;
        const localName = toVariableName(folderName);
        const importPath = `./${folderName}/${fileName}`;
        const routePath = toRoutePath(folderName);

        const importNode = injectImport({ ast, localName, importPath, importSnippetTemplate: snippets.importJson });
        const mountNode = injectMount({ ast, localName, routePath, mountSnippetTemplate: snippets.mountJson });

        editors.importAst.set(JSON.stringify(importNode, null, 2));
        editors.mountAst.set(JSON.stringify(mountNode, null, 2));
        editors.hookedJs.set(generate(ast, { indent: "  ", lineEnd: "\n" }));
        document.getElementById("selectedKeyId").textContent = `${routePath} → ${importPath}`;
    },

    useAsSourceAction: () => {
        context.editors.sourceJs.set(context.editors.hookedJs.get());
    },

    copyHookedJsAction: (_event, matchElement) => {
        copyWithFeedback(context.editors.hookedJs.get(), matchElement);
    },

    copyImportAstAction: (_event, matchElement) => {
        copyWithFeedback(context.editors.importAst.get(), matchElement);
    },

    copyMountAstAction: (_event, matchElement) => {
        copyWithFeedback(context.editors.mountAst.get(), matchElement);
    },

    openImportAstSourceAction: () => {
        const url = new URL("../../indexJson/", window.location.href);
        url.searchParams.set("jsonPath", context.snippetPaths.importJsonPath);
        window.open(url.href, "_blank", "noopener");
    },

    openMountAstSourceAction: () => {
        const url = new URL("../../indexJson/", window.location.href);
        url.searchParams.set("jsonPath", context.snippetPaths.mountJsonPath);
        window.open(url.href, "_blank", "noopener");
    }
};

export default actions;
