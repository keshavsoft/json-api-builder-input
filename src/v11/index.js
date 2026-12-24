import fs from "node:fs";
import templates from "json-api-builder-input-templates";
import snippets from "json-api-builder-input-snippets";

const readStarterFile = (name) =>
    fs.readFileSync(new URL(`./starterFiles/${name}`, import.meta.url), "utf8");

const starterFiles = Object.freeze({
    "package.json": JSON.parse(readStarterFile("package.json")),
    ".env": readStarterFile(".env"),
    ".env.local": readStarterFile(".env.local"),
    "README.md": readStarterFile("README.md")
});

const v11 = Object.freeze({
    version: "v11",
    templates,
    snippets,
    files: starterFiles
});

export { templates, snippets, starterFiles };
export default v11;
