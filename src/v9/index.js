import path from "node:path";
import { fileURLToPath } from "node:url";

// import routesJson from "./source-of-truth/templates/routes.estree.json" with {type: "json"};
import routesJson from "./source-of-truth/templates/routes/sendInput.estree.json" with {type: "json"};
import simpleRoutesJson from "./source-of-truth/templates/routes/simple.estree.json" with {type: "json"};

import endPointsJson from "./source-of-truth/templates/end-points.estree.json" with {type: "json"};
import appJson from "./source-of-truth/templates/app.json" with {type: "json"};

import routeImportJson from "./source-of-truth/snippets/routes/import.json" with {type: "json"};
import routeMountJson from "./source-of-truth/snippets/routes/mount.json" with {type: "json"};

import endpiontsImportJson from "./source-of-truth/snippets/endpoints/import.json" with {type: "json"};
import endpointsMountJson from "./source-of-truth/snippets/endpoints/mount.json" with {type: "json"};

import appjsImportJson from "./source-of-truth/snippets/appjs/import.json" with {type: "json"};
import appjsMountJson from "./source-of-truth/snippets/appjs/mount.json" with {type: "json"};

const versionRoot = path.dirname(fileURLToPath(import.meta.url));

const v9 = Object.freeze({
  version: "v9",
  inputRoot: versionRoot,
  dataRoot: path.join(versionRoot, "data"),
  sourceOfTruthRoot: path.join(versionRoot, "source-of-truth"),
  templates: {
    appJson,
    routesJson: {
      sendInput: routesJson,
      simple: simpleRoutesJson
    },
    endPointsJson
  },
  snippets: {
    appjs: {
      importJson: appjsImportJson,
      mountJson: appjsMountJson
    },
    routes: {
      importJson: routeImportJson,
      mountJson: routeMountJson
    },
    endpoints: {
      importJson: endpiontsImportJson,
      mountJson: endpointsMountJson
    }
  }
});

export default v9;