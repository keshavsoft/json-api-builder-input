import { JSONPath } from "https://cdn.jsdelivr.net/npm/jsonpath-plus@10.3.0/+esm";
import getSuggestions from "./suggestions.js";
import { setSummaryText, showJsonSummary } from "../summary.js";

let context = {};
let activeIndex = -1;
let currentSuggestions = [];
let activeLeftView = "map";

const getInputEl = () => document.getElementById("jsonPathInputId");
const getListEl = () => document.getElementById("jsonPathSuggestionsId");
const getMatchCountEl = () => document.getElementById("matchCountId");
const getSelectedPathEl = () => document.getElementById("selectedPathId");
const getSearchInputEl = () => document.getElementById("explorerSearchId");
const getClearSearchEl = () => document.getElementById("clearSearchButtonId");
const getExplorerPanelEl = () => document.getElementById("explorerPanelId");
const getRawEditorEl = () => document.getElementById("fullJsonEditorId");
const getMapBtnEl = () => document.getElementById("viewMapButtonId");
const getRawBtnEl = () => document.getElementById("viewRawButtonId");

const copyWithFeedback = async (text, targetEl) => {
    await navigator.clipboard.writeText(text);
    const originalText = targetEl.textContent;
    targetEl.textContent = "Copied!";
    window.setTimeout(() => { targetEl.textContent = originalText; }, 1200);
};

const getFullJson = () => context.editors.getSourceJson();

const setMatchBadge = (text, tone = "light") => {
    const badge = getMatchCountEl();
    if (!badge) return;
    badge.textContent = text;
    badge.className = `badge rounded-pill border match-count-badge text-bg-${tone}`;
};

const setLeftView = async (mode) => {
    activeLeftView = mode;
    const isMap = mode === "map";
    const explorerPanel = getExplorerPanelEl();
    const rawEditor = getRawEditorEl();
    const mapBtn = getMapBtnEl();
    const rawBtn = getRawBtnEl();

    if (mapBtn) {
        mapBtn.classList.toggle("is-active", isMap);
        mapBtn.setAttribute("aria-pressed", String(isMap));
    }
    if (rawBtn) {
        rawBtn.classList.toggle("is-active", !isMap);
        rawBtn.setAttribute("aria-pressed", String(!isMap));
    }

    if (isMap) {
        if (explorerPanel) explorerPanel.hidden = false;
        if (rawEditor) rawEditor.hidden = true;
        return;
    }

    if (explorerPanel) explorerPanel.hidden = true;
    if (rawEditor) rawEditor.hidden = false;

    if (rawBtn && !context.editors.hasFullJson()) {
        rawBtn.textContent = "Loading…";
        rawBtn.disabled = true;
    }

    try {
        const fullJson = await context.editors.ensureFullJson();
        fullJson.layout();
    } finally {
        if (rawBtn) {
            rawBtn.textContent = "Raw JSON";
            rawBtn.disabled = false;
        }
    }
};

const closeSuggestions = () => {
    const input = getInputEl();
    const list = getListEl();
    activeIndex = -1;
    currentSuggestions = [];
    if (list) {
        list.hidden = true;
        list.replaceChildren();
    }
    if (input) {
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
    }
};

const highlightOption = (nextIndex) => {
    const input = getInputEl();
    const list = getListEl();
    if (!list || currentSuggestions.length === 0) return;

    const options = Array.from(list.querySelectorAll(".jsonpath-option"));
    activeIndex = (nextIndex + options.length) % options.length;

    options.forEach((opt, idx) => {
        const isActive = idx === activeIndex;
        opt.classList.toggle("is-active", isActive);
        opt.setAttribute("aria-selected", String(isActive));
        if (isActive) {
            input?.setAttribute("aria-activedescendant", opt.id);
            opt.scrollIntoView({ block: "nearest" });
        }
    });
};

const renderSuggestions = (items) => {
    const input = getInputEl();
    const list = getListEl();
    if (!input || !list) return;

    currentSuggestions = items;
    activeIndex = -1;
    list.replaceChildren();

    if (items.length === 0) {
        closeSuggestions();
        return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item, idx) => {
        const li = document.createElement("li");
        li.id = `jsonPathOption-${idx}`;
        li.className = "jsonpath-option";
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");
        li.dataset.path = item.path;

        const label = document.createElement("span");
        label.className = "jsonpath-option-label";
        label.textContent = item.label;

        const hint = document.createElement("span");
        hint.className = "jsonpath-option-hint";
        hint.textContent = item.hint;

        li.append(label, hint);
        fragment.append(li);
    });

    list.append(fragment);
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    input.removeAttribute("aria-activedescendant");
};

const updateSuggestions = () => {
    const input = getInputEl();
    if (!input) return;

    try {
        const fullJson = getFullJson();
        const items = getSuggestions(fullJson, input.value);
        renderSuggestions(items);
    } catch {
        closeSuggestions();
    }
};

const runQuery = ({ strict = true, scrollExplorer = true } = {}) => {
    const input = getInputEl();
    if (!input) return;

    const jsonPath = input.value.trim();
    if (!jsonPath) {
        setMatchBadge("enter path", "light");
        setSummaryText("resultMetaId", "resultCountsId", "No JSONPath", "Enter a JSONPath expression to filter");
        return;
    }

    let fullJson;
    try {
        fullJson = getFullJson();
    } catch (err) {
        setMatchBadge("invalid json", "danger");
        setSummaryText("resultMetaId", "resultCountsId", "Invalid JSON", "Check syntax in raw JSON editor");
        if (strict) {
            context.visualizer?.showRawMessage(`Invalid JSON in source editor:\n${err.message}`);
        }
        return;
    }

    if (jsonPath.endsWith(".") || jsonPath.endsWith("[")) {
        setMatchBadge("choose key", "light");
        setSummaryText("resultMetaId", "resultCountsId", "Incomplete JSONPath", "Choose a key or index to continue");
        return;
    }

    try {
        const matches = JSONPath({ path: jsonPath, json: fullJson });
        const output = matches.length === 1 ? matches[0] : matches;
        const resultText = JSON.stringify(output, null, 2);

        const selectedEl = getSelectedPathEl();
        if (selectedEl) selectedEl.textContent = jsonPath;
        showJsonSummary("resultMetaId", "resultCountsId", output, resultText);
        context.explorer?.setActivePath(jsonPath, { scroll: scrollExplorer });
        context.visualizer?.inspect({ path: jsonPath, data: output, rawText: resultText });

        if (matches.length === 0) {
            setMatchBadge("0 matches", "warning");
        } else if (matches.length === 1) {
            setMatchBadge("1 match", "success");
        } else {
            setMatchBadge(`${matches.length} matches`, "primary");
        }
    } catch (err) {
        setMatchBadge("invalid path", "danger");
        setSummaryText("resultMetaId", "resultCountsId", "Invalid JSONPath", "Check query expression");
        if (strict) {
            context.visualizer?.showRawMessage(`Invalid JSONPath:\n${err.message}`);
        }
    }
};

const applySuggestionPath = (path) => {
    const input = getInputEl();
    if (!input || !path) return;

    input.value = path;
    runQuery({ strict: false });
    updateSuggestions();
    input.focus();
};

const applySearch = (rawQuery) => {
    const clearBtn = getClearSearchEl();
    if (clearBtn) clearBtn.hidden = !rawQuery;
    if (activeLeftView !== "map" && rawQuery) {
        setLeftView("map");
    }
    context.explorer?.setQuery(rawQuery);
};

export const actions = {
    setContext: (nextContext) => {
        context = nextContext;
    },

    queryJsonPathAction: () => {
        runQuery({ strict: true });
        closeSuggestions();
    },

    copyResultAction: (_event, matchElement) => {
        const text = context.visualizer?.getCopyText?.() ?? context.editors.resultJson.get();
        copyWithFeedback(text, matchElement);
    },

    jsonPathFocusAction: () => {
        updateSuggestions();
    },

    jsonPathInputAction: () => {
        updateSuggestions();
        runQuery({ strict: false });
    },

    jsonPathKeydownAction: (event) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (currentSuggestions.length === 0) updateSuggestions();
            highlightOption(activeIndex + 1);
            return;
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            if (currentSuggestions.length === 0) updateSuggestions();
            highlightOption(activeIndex <= 0 ? currentSuggestions.length - 1 : activeIndex - 1);
            return;
        }

        if (event.key === "Enter") {
            event.preventDefault();
            if (activeIndex >= 0 && currentSuggestions[activeIndex]) {
                applySuggestionPath(currentSuggestions[activeIndex].path);
                return;
            }
            runQuery({ strict: true });
            closeSuggestions();
            return;
        }

        if (event.key === "Tab" && currentSuggestions.length > 0 && activeIndex >= 0) {
            event.preventDefault();
            applySuggestionPath(currentSuggestions[activeIndex].path);
            return;
        }

        if (event.key === "Escape") {
            closeSuggestions();
        }
    },

    selectSuggestionAction: (_event, matchElement) => {
        applySuggestionPath(matchElement.dataset.path);
    },

    explorerSearchAction: (_event, matchElement) => {
        applySearch(matchElement.value);
    },

    explorerSearchKeydownAction: (event) => {
        if (event.key === "Escape") {
            const searchInput = getSearchInputEl();
            if (searchInput && searchInput.value) {
                searchInput.value = "";
                applySearch("");
            }
        }
    },

    clearSearchAction: () => {
        const searchInput = getSearchInputEl();
        if (searchInput) {
            searchInput.value = "";
            searchInput.focus();
        }
        applySearch("");
    },

    showMapViewAction: () => {
        setLeftView("map");
    },

    showRawViewAction: () => {
        setLeftView("raw");
    },

    selectExplorerNodeAction: (_event, matchElement) => {
        const path = matchElement.dataset.path;
        const input = getInputEl();
        if (!path || !input) return;
        input.value = path;
        runQuery({ strict: true, scrollExplorer: matchElement.classList.contains("crumb-btn") });
        closeSuggestions();
    },

    selectResultTabAction: (_event, matchElement) => {
        context.visualizer?.setTab(matchElement.dataset.tab);
    },

    handleDocumentPointerDownAction: (event) => {
        if (!event.target?.closest?.(".jsonpath-combobox")) {
            closeSuggestions();
        }
    }
};

export default actions;
