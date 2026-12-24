import templates from "json-api-builder-input-templates";
import snippets from "json-api-builder-input-snippets";

const starterFiles = Object.freeze({
    "package.json": JSON.stringify({
        name: "my-hono-json-api",
        version: "1.0.0",
        type: "module",
        scripts: { start: "node app.js" },
        dependencies: {
            "@hono/node-server": "^1.13.0",
            hono: "^4.6.0"
        }
    }, null, 2) + "\n",
    ".env": "PORT=3001\nDATA_ROOT=./data\n",
    ".env.local": "# Local overrides (do not commit)\nPORT=3001\n",
    "README.md": `# my-hono-json-api

Generated with **KeshavSoft JSON API Builder**.

## Structure

- \`app.js\` — Hono HTTP server entry point
- \`api/\` — Route and endpoint modules
- \`data/\` — JSON data files (\`.json\` only)
- \`dataStore/\` — Reusable JSON file CRUD helpers (\`resolveFile\`, \`readAll\`, \`writeAll\`, \`appendWithTSToken\`)

## Run

\`\`\`bash
npm install
npm start
\`\`\`
`
});

const v10 = Object.freeze({
    version: "v10",
    templates,
    snippets,
    files: starterFiles
});

export { templates, snippets, starterFiles };
export default v10;
