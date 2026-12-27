import v17 from "../v17/index.js";
import createAndRedirectConsume from "./snippets/crud/createAndRedirect/consume.json" with { type: "json" };
import createAndRedirectTemplate from "./templates/crud/hono/createAndRedirect.json" with { type: "json" };

const snippets = Object.freeze({
    ...v17.snippets,
    crud: Object.freeze({
        ...v17.snippets.crud,
        createAndRedirect: Object.freeze({
            consume: createAndRedirectConsume
        })
    })
});

const templates = Object.freeze({
    ...v17.templates,
    crud: Object.freeze({
        ...v17.templates.crud,
        hono: Object.freeze({
            ...v17.templates.crud.hono,
            createAndRedirect: createAndRedirectTemplate
        })
    })
});

const v18 = Object.freeze({
    ...v17,
    version: "v18",
    snippets,
    templates
});

export default v18;
