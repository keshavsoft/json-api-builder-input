const startFunc = (specBase, editorInstances) => {
    const buildJsButtonId = document.getElementById("buildJsButtonId");

    buildJsButtonId.addEventListener("click", () => {
        console.log("specBase : ", specBase);

        // editorInstances.selectedSpecEditor.setValue(JSON.stringify(mainKeyJson, null, 2));
    });
};

export default startFunc;