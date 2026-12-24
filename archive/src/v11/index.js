import fs from "node:fs";
import templates from "json-api-builder-input-templates";
import snippets from "json-api-builder-input-snippets";

const readJson = (relativePath) =>
    JSON.parse(fs.readFileSync(new URL(relativePath, import.meta.url), "utf8"));

const readStarterFile = (name) => {
    const fileUrl = new URL(`./starterFiles/${name}`, import.meta.url);
    return fs.existsSync(fileUrl) ? fs.readFileSync(fileUrl, "utf8") : "";
};

const starterFiles = Object.freeze({
    "package.json": JSON.parse(readStarterFile("package.json")),
    ".env": readStarterFile(".env"),
    ".env.local": readStarterFile(".env.local"),
    "README.md": readStarterFile("README.md")
});

const mappings = Object.freeze(readJson("./mappings.json"));
const rules = Object.freeze(readJson("./rules.json"));

const v11 = Object.freeze({
    version: "v11",
    templates,
    snippets,
    files: starterFiles,
    mappings,
    rules
});

export { templates, snippets, starterFiles, mappings, rules };
export default v11;
