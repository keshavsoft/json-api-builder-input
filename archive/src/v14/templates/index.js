import sendInput from "./app/hono/sendInput.json" with {type: 'json'};
import simple from "./app/hono/simple.json"  with {type: 'json'};
import routes from "./routes/hono/estree.json" with {type: 'json'};
import dataStore from "./dataStore/index.js";
import handlers from "./handlers/index.js";
import crud from "./crud/index.js";

const templates = Object.freeze({
    app: {
        sendInput,
        simple
    },
    routes,
    dataStore,
    handlers, crud
});

export default templates;