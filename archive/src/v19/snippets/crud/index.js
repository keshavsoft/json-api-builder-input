import importJson from "./import.json" with { type: "json" };
import createConsume from "./create/consume.json" with { type: "json" };
import readConsume from "./read/consume.json" with { type: "json" };
import updateConsume from "./update/consume.json" with { type: "json" };
import deleteConsume from "./delete/consume.json" with { type: "json" };
import createAndRedirectConsume from "./createAndRedirect/consume.json" with { type: "json" };

const snippets = Object.freeze({
    import: importJson,
    create: Object.freeze({ consume: createConsume }),
    read: Object.freeze({ consume: readConsume }),
    update: Object.freeze({ consume: updateConsume }),
    delete: Object.freeze({ consume: deleteConsume }),
    createAndRedirect: Object.freeze({ consume: createAndRedirectConsume })
});

export default snippets;
