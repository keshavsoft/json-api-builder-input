import importJson from "./read/import.json" with {type: "json"};
import consume from "./read/consume.json" with {type: "json"};

const snippets = Object.freeze({
    import: importJson,
    consume
});

export default snippets;