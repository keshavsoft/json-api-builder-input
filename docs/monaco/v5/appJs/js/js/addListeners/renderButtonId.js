const copyWithFeedback = async (text, targetEl) => {
    if (!text) return;
    await navigator.clipboard.writeText(text);

    if (targetEl) {
        const originalText = targetEl.textContent;
        targetEl.textContent = "Copied!";
        window.setTimeout(() => {
            targetEl.textContent = originalText;
        }, 1200);
    }
};

const bindCopySource = (buttonId, getText) => {
    const button = document.getElementById(buttonId);
    if (!button) return;

    button.addEventListener("click", () => {
        copyWithFeedback(getText(), button);
    });
};

const startFunc = (editorInstances) => {
    const useAsSourceButton = document.getElementById("useAsSourceButtonId");
    const importAstEl = document.getElementById("importAstJsonId");
    const mountAstEl = document.getElementById("mountAstJsonId");

    if (useAsSourceButton) {
        useAsSourceButton.addEventListener("click", () => {
            const hookedJs = editorInstances?.selectedSpecEditor?.getValue?.();
            if (!hookedJs) return;
            editorInstances.definitions?.setValue?.(hookedJs);
        });
    }

    bindCopySource("copyJsButtonId", () => editorInstances?.selectedSpecEditor?.getValue?.());
    bindCopySource("copyImportAstBadgeId", () => importAstEl?.textContent?.trim());
    bindCopySource("copyMountAstBadgeId", () => mountAstEl?.textContent?.trim());
};

export default startFunc;
