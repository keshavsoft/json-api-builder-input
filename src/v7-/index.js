import v6 from "../v6/index.js";
import fsSyncJson from "./source-of-truth/snippets/fs-sync.json" with { type: "json" };
import startServerJson from "./source-of-truth/snippets/start-server.json" with { type: "json" };

const v7 = Object.freeze({
    ...v6,
    version: "v7",
    snippets: Object.freeze({
        ...v6.snippets,
        fsSyncJson,
        startServerJson
    })
});

export default v7;
