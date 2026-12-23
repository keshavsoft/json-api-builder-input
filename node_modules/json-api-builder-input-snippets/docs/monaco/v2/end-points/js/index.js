import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

const bundleUrl = "../../../json/v2/index.json";
const groupKey = "endPoints";
const groupLabel = "endpoints.js";

const start = async () => {
    const response = await fetch(bundleUrl);
    if (!response.ok) throw new Error(`Failed to load ${bundleUrl}: ${response.status}`);
    const bundle = await response.json();
    const variants = bundle.snippets?.[groupKey] ?? {};
    const flavorKeys = Object.keys(variants);

    document.getElementById("sourceStatusId").textContent = `${bundleUrl} (${bundle.version})`;

    const params = new URLSearchParams(window.location.search);
    const activeFlavor = flavorKeys.includes(params.get("flavor")) ? params.get("flavor") : flavorKeys[0];
    const kinds = Object.keys(variants[activeFlavor] ?? {});
    const activeKind = kinds.includes(params.get("kind")) ? params.get("kind") : kinds[0];

    const working = new Map();
    for (const flavor of flavorKeys) {
        for (const [kind, ast] of Object.entries(variants[flavor])) {
            working.set(`${flavor}.${kind}`, JSON.stringify(ast, null, 2));
        }
    }

    const flavorNavEl = document.getElementById("flavorNavId");
    flavorKeys.forEach((flavor) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.flavor = flavor;
        btn.textContent = flavor;
        btn.className = flavor === activeFlavor
            ? "btn btn-sm btn-primary flavor-btn"
            : "btn btn-sm btn-outline-primary flavor-btn";
        flavorNavEl.append(btn);
    });

    const kindNavEl = document.getElementById("kindNavId");
    kinds.forEach((kind) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.kind = kind;
        btn.textContent = kind;
        btn.className = kind === activeKind
            ? "btn btn-sm btn-secondary kind-btn"
            : "btn btn-sm btn-outline-secondary kind-btn";
        kindNavEl.append(btn);
    });

    const state = { groupKey, groupLabel, variants, activeFlavor, activeKind, working };
    const editorInstances = await editors(working.get(`${activeFlavor}.${activeKind}`));
    addListeners({ editors: editorInstances, state });
    actions.buildJsAction();
};

start().catch(console.error);
