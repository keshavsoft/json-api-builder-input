const startFunc = (editorInstances) => {
    const renderButton = document.getElementById("renderButtonId");

    renderButton.addEventListener("click", () => {
        const channel = new BroadcastChannel("endpointsjs-ast-js");
        const transferId = crypto.randomUUID();
        let jsCode;
        let timeoutId;

        const onJsReadyMessage = ({ data }) => {
            if (data?.type !== "js-ready" || data.transferId !== transferId) return;

            channel.postMessage({
                type: "load-js",
                transferId,
                jsCode
            });

            cleanup();
        };

        const cleanup = () => {
            window.clearTimeout(timeoutId);
            channel.removeEventListener("message", onJsReadyMessage);
            channel.close();
        };

        try {
            jsCode = editorInstances.selectedSpecEditor.getValue();
            const jsUrl = new URL("../js/", window.location.href);
            jsUrl.searchParams.set("transferId", transferId);

            channel.addEventListener("message", onJsReadyMessage);
            timeoutId = window.setTimeout(() => {
                cleanup();
                console.error("appJs/js tab did not become ready in time.");
            }, 15000);

            const jsWindow = window.open(jsUrl.href, "_blank");
            if (!jsWindow) {
                cleanup();
                console.error("The browser blocked the appJs/js tab.");
            }
        } catch (error) {
            cleanup();
            console.error("Unable to send JS to appJs/js:", error);
        }
    });
};

export default startFunc;
