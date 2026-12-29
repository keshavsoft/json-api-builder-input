import templates from "./templates/index.js";
import snippets from "./snippets/index.js";
import steps from "./steps/index.js";
import starterFiles from "./readStarterFile.js";
import createPublicPage from "./public/create.json" with { type: "json" };
import showIndexHtml from "./public/show/index.json" with { type: "json" };
import showIndexJs from "./public/show/index.estree.json" with { type: "json" };
import showColumns from "./public/show/columns.json" with { type: "json" };

import mappings from "./mappings.json" with { type: "json" };
import rules from "./rules.json" with { type: "json" };

const publicPages = Object.freeze({
    "create.html": createPublicPage,
    show: Object.freeze({
        "index.html": showIndexHtml,
        "index.js": showIndexJs,
        "columns.json": showColumns
    })
});

const v24 = Object.freeze({
    version: "v24",
    templates,
    snippets,
    steps,
    files: starterFiles,
    mappings,
    rules,
    public: publicPages
});

export default v24;
