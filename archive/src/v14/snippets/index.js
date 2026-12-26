import importJson from "./routes/hono/import.estree.json" with {type: "json"};
import consume from "./routes/hono/consume.estree.json" with {type: "json"};
import read from "./handlers/read.json" with {type: "json"};
import readCrud from "./crud/index.js"

const snippets = Object.freeze({
    routes: {
        import: importJson,
        consume
    },
    handlers: {
        read
    },
    crud: {
        read: readCrud
    }
});

export default snippets;