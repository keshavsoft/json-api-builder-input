import routesJs from "json-api-builder-input-snippets-routes-js";

const v2 = Object.freeze({
    version: "v2",
    snippets: {
        routes: {
            import: routesJs?.import,
            consume: routesJs?.consume
        }
    }
});

export default v2;