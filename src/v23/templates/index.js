import honoSendInput from "./app/hono/sendInput.json" with { type: "json" };
import honoSimple from "./app/hono/simple.json" with { type: "json" };
import nodeSimple from "./app/node/simple.json" with { type: "json" };
import routes from "./routes/hono/estree.json" with { type: "json" };
import dataStore from "./dataStore/index.js";
import handlers from "./handlers/index.js";
import crud from "./crud/index.js";

const templates = Object.freeze({
    app: Object.freeze({
        hono: Object.freeze({
            sendInput: honoSendInput,
            simple: honoSimple
        }),
        node: Object.freeze({
            simple: nodeSimple
        })
    }),
    routes,
    dataStore,
    handlers,
    crud
});

export default templates;
