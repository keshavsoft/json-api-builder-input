import templates from "./templates/index.js";
import snippets from "./snippets/index.js";
import starterFiles from "./readStarterFile.js";

import mappings from "./mappings.json" with {type: "json"};
import rules from "./rules.json" with {type: "json"};

const v15 = Object.freeze({
    version: "v15",
    templates,
    snippets,
    files: starterFiles,
    mappings,
    rules
});

export default v15;