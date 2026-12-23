import printWithLayout from "../printWithLayout.js";

let context = {};

const setStatus = (text, tone = "light") => {
    const badge = document.getElementById("statusBadgeId");
    badge.textContent = text;
    badge.className = `badge rounded-pill border match-count-badge text-bg-${tone}`;
};

const getKey = (state) => `${state.activeFlavor}.${state.activeKind}`;

const saveCurrentBuffer = () => {
    const { editors, state } = context;
    state.working.set(getKey(state), editors.left.getValue());
};

const renderKindButtons = () => {
    const { state } = context;
    const kindNav = document.getElementById("kindNavId");
    kindNav.replaceChildren();
    const kinds = Object.keys(state.variants[state.activeFlavor] ?? {});
    if (!kinds.includes(state.activeKind)) state.activeKind = kinds[0];
    kinds.forEach((kind) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.kind = kind;
        btn.textContent = kind;
        btn.className = kind === state.activeKind
            ? "btn btn-sm btn-secondary kind-btn"
            : "btn btn-sm btn-outline-secondary kind-btn";
        kindNav.append(btn);
    });
};

const renderFlavorButtons = () => {
    const { state } = context;
    document.querySelectorAll(".flavor-btn").forEach((btn) => {
        btn.className = btn.dataset.flavor === state.activeFlavor
            ? "btn btn-sm btn-primary flavor-btn"
            : "btn btn-sm btn-outline-primary flavor-btn";
    });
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

    selectFlavorAction: (_event, matchElement) => {
        const nextFlavor = matchElement.dataset.flavor;
        const { editors, state } = context;
        if (!nextFlavor || nextFlavor === state.activeFlavor) return;
        saveCurrentBuffer();
        state.activeFlavor = nextFlavor;
        renderFlavorButtons();
        renderKindButtons();
        editors.left.setValue(state.working.get(getKey(state)));
        const url = new URL(window.location.href);
        url.searchParams.set("flavor", state.activeFlavor);
        window.history.replaceState({}, "", url);
        actions.buildJsAction();
    },

    selectKindAction: (_event, matchElement) => {
        const nextKind = matchElement.dataset.kind;
        const { editors, state } = context;
        if (!nextKind || nextKind === state.activeKind) return;
        saveCurrentBuffer();
        state.activeKind = nextKind;
        renderKindButtons();
        editors.left.setValue(state.working.get(getKey(state)));
        actions.buildJsAction();
    },

    buildJsAction: () => {
        const { editors, state } = context;
        saveCurrentBuffer();
        try {
            const ast = JSON.parse(state.working.get(getKey(state)));
            const jsCode = printWithLayout(ast);
            editors.right.setLanguage("javascript");
            editors.right.setValue(jsCode);
            document.getElementById("selectedKeyId").textContent = `${state.groupLabel} · ${state.activeFlavor}.${state.activeKind} → js`;
            const lineCount = jsCode === "" ? 0 : jsCode.split(/\r?\n/).length;
            setStatus(`${lineCount} lines`, "success");
        } catch (err) {
            setStatus("invalid json", "danger");
            editors.right.setValue(`// Error building JS:\n// ${err.message}`);
        }
    },

    copyJsAction: (_event, matchElement) => {
        copyWithFeedback(context.editors.right.getValue(), matchElement);
    }
};

export default actions;
