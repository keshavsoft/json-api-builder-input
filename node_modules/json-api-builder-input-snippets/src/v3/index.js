import routesJs from "json-api-builder-input-snippets-routes-js";
import read from "./read.json" with {type: "json"};

const v3 = Object.freeze({
    version: "v3",
    snippets: {
        routes: {
            import: routesJs?.import,
            consume: routesJs?.consume
        },
        handlers: {
            read
        }
    }
});

export default v3;