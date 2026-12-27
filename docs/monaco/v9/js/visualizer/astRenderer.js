export const generateJsFromAst = async (node) => {
    const printer = window.ks?.estree?.printer;
    if (typeof printer !== 'function') {
        throw new Error('estree-printer (window.ks.estree.printer) is not loaded.');
    }
    return printer(node);
};

const getDeclarationName = (stmt) => {
    if (!stmt || typeof stmt !== 'object') return '';
    if (stmt.type === 'FunctionDeclaration' && stmt.id?.name) return `${stmt.id.name}()`;
    if (stmt.type === 'VariableDeclaration' && Array.isArray(stmt.declarations)) {
        return stmt.declarations
            .map((decl) => decl.id?.name)
            .filter(Boolean)
            .join(', ');
    }
    return '';
};

const hasSourceOffsets = (node) => (
    Boolean(node && typeof node === 'object' && ('start' in node || 'end' in node || 'loc' in node))
);

export const extractAstFacts = (node) => {
    if (!node || typeof node !== 'object') return [];
    const facts = [{ label: 'AST Node', value: node.type || 'Unknown' }];

    if (node.type === 'Program' && Array.isArray(node.body)) {
        const imports = node.body
            .filter((s) => s.type === 'ImportDeclaration' && s.source?.value)
            .map((s) => s.source.value);
        const exports = node.body.filter((s) => s.type?.includes('Export'));
        const decls = node.body.map(getDeclarationName).filter(Boolean);

        facts.push({ label: 'Statements', value: String(node.body.length) });
        if (imports.length > 0) facts.push({ label: 'Imports', value: imports.join(', ') });
        if (exports.length > 0) {
            const labels = exports.map((e) => (e.type === 'ExportDefaultDeclaration' ? 'default' : 'named'));
            facts.push({ label: 'Exports', value: labels.join(', ') });
        }
        if (decls.length > 0) facts.push({ label: 'Declares', value: decls.join(', ') });
    } else if (node.type === 'ImportDeclaration' && node.source?.value) {
        facts.push({ label: 'From', value: node.source.value });
        if (Array.isArray(node.specifiers)) {
            const specs = node.specifiers.map((s) => s.local?.name).filter(Boolean);
            if (specs.length > 0) facts.push({ label: 'Bindings', value: specs.join(', ') });
        }
    } else if (node.type === 'VariableDeclaration') {
        const names = getDeclarationName(node);
        if (names) facts.push({ label: 'Declares', value: names });
    }

    facts.push({
        label: 'Offsets',
        value: hasSourceOffsets(node) ? 'Includes start/end/loc' : 'Stripped'
    });

    return facts;
};
