import create from "./create.json" with {type: 'json'};
import read from "./read.json"  with {type: 'json'};
import update from "./update.json" with {type: 'json'};
import remove from "./delete.json" with { type: 'json' };
import createAndRedirect from "./createAndRedirect.json" with { type: 'json' };

const templates = Object.freeze({
    create, read, update, delete: remove, createAndRedirect
});

export default templates;