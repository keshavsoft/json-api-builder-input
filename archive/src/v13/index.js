import templates from "./templates/index.js";
import snippets from "./snippets/index.js";
import starterFiles from "./readStarterFile.js";

import mappings from "./mappings.json" with {type: "json"};
import rules from "./rules.json" with {type: "json"};

const v13 = Object.freeze({
    version: "v13",
    templates,
    snippets,
    files: starterFiles,
    mappings,
    rules
});

export default v13;