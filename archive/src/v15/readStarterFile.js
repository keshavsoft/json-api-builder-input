import fs from "node:fs";

const readStarterFile = (name) => {
    const fileUrl = new URL(`./starterFiles/${name}`, import.meta.url);
    return fs.existsSync(fileUrl) ? fs.readFileSync(fileUrl, "utf8") : "";
};

const starterFiles = Object.freeze({
    "package.json": JSON.parse(readStarterFile("package.json")),
    ".env": readStarterFile("env.template"),
    ".env.local": readStarterFile("env.local.template"),
    "README.md": readStarterFile("README.md")
});

export default starterFiles;