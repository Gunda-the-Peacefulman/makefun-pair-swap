const fs = require('node:fs');
const name = fs.readdirSync('/input')[0];
const input = fs.readFileSync('/input/' + name, 'utf8');
const output = input.replace(/([^\n])([^\n])/gu, '$2$1');
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), output);
