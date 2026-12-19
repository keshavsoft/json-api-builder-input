const startFunc = (editorInstances) => {
    document.getElementById("renderButtonId").addEventListener("click", () => {
        const channel = new BroadcastChannel("appjs-ast-js");
        const transferId = crypto.randomUUID();
        const jsCode = editorInstances.selectedSpecEditor.getValue();

        channel.addEventListener("message", ({ data }) => {
            if (data?.type !== "js-ready" || data.transferId !== transferId) return;
            channel.postMessage({ type: "load-js", transferId, jsCode });
            channel.close();
        });

        const jsUrl = new URL("../js/", window.location.href);
        jsUrl.searchParams.set("transferId", transferId);
        window.open(jsUrl.href, "_blank");
    });
};

export default startFunc;
