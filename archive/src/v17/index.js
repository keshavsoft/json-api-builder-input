import v16 from "../v16/index.js";
import guidelines from "./snippets/routes/guidelines.json" with { type: "json" };

const snippets = Object.freeze({
    ...v16.snippets,
    routes: Object.freeze({
        ...v16.snippets.routes,
        guidelines
    })
});

const v17 = Object.freeze({
    ...v16,
    version: "v17",
    snippets
});

export default v17;
