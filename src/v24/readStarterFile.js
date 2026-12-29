import fs from "node:fs";

const readStarterFile = (name) => {
    const fileUrl = new URL(`./starterFiles/${name}`, import.meta.url);
    return fs.existsSync(fileUrl) ? fs.readFileSync(fileUrl, "utf8") : "";
};

const loadRuntimeFiles = (runtime) =>
    Object.freeze({
        "package.json": JSON.parse(readStarterFile(`${runtime}/package.json`)),
        ".env": readStarterFile(`${runtime}/env.template`),
        ".env.local": readStarterFile(`${runtime}/env.local.template`),
        "README.md": readStarterFile(`${runtime}/README.md`)
    });

const starterFiles = Object.freeze({
    hono: loadRuntimeFiles("hono"),
    node: loadRuntimeFiles("node")
});

export default starterFiles;
