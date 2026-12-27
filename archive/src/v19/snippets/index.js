import importJson from "./routes/hono/import.estree.json" with { type: "json" };
import consume from "./routes/hono/consume.estree.json" with { type: "json" };
import guidelines from "./routes/guidelines.json" with { type: "json" };
import read from "./handlers/read.json" with { type: "json" };
import crud from "./crud/index.js";

const snippets = Object.freeze({
    routes: Object.freeze({
        import: importJson,
        consume,
        guidelines
    }),
    handlers: Object.freeze({
        read
    }),
    crud
});

export default snippets;
