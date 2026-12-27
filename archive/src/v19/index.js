import templates from "./templates/index.js";
import snippets from "./snippets/index.js";
import starterFiles from "./readStarterFile.js";
import createPublicPage from "./public/create.json" with { type: "json" };

import mappings from "./mappings.json" with { type: "json" };
import rules from "./rules.json" with { type: "json" };

const publicPages = Object.freeze({
    create: createPublicPage
});

const v19 = Object.freeze({
    version: "v19",
    templates,
    snippets,
    files: starterFiles,
    mappings,
    rules,
    public: publicPages
});

export default v19;
