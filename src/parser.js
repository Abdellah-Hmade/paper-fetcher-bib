import fs from 'fs';
import bibtexParse from 'bibtex-parse-js';

export function parseBibtexFile(filePath) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
    }
    const bibtexData = fs.readFileSync(filePath, 'utf8');
    return bibtexParse.toJSON(bibtexData);
}