const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, 'CODES ORIGINAIS', 'TODOS OS CODES.TXT');
const outDir = path.join(__dirname, 'modulos');

const content = fs.readFileSync(srcPath, 'utf8');

// Split by the start of scripts
let parts = content.split('// ==UserScript==');
// The first element might be empty or junk.
parts = parts.slice(1);

const fileNames = [
    '99freelas-scraping.js',
    '99freelas-disparo.js',
    '99freelas-perfis.js',
    'instagram-directs.js',
    'instagram-marcacao.js'
];

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

parts.forEach((part, index) => {
    if (index < fileNames.length) {
        fs.writeFileSync(path.join(outDir, fileNames[index]), '// ==UserScript==' + part);
        console.log('Saved', fileNames[index]);
    }
});
