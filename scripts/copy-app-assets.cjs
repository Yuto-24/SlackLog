'use strict';

const fs = require('fs');
const path = require('path');

const source = path.resolve(__dirname, '../src');
const output = path.resolve(__dirname, '../dist');

function copy(relativePath) {
	const destination = path.join(output, relativePath);
	fs.mkdirSync(path.dirname(destination), { recursive: true });
	fs.copyFileSync(path.join(source, relativePath), destination);
}

function copyHtml(relativeDir = '') {
	const entries = fs.readdirSync(path.join(source, relativeDir), { withFileTypes: true });
	for (const entry of entries) {
		const relativePath = path.join(relativeDir, entry.name);
		if (entry.name.startsWith('.')) continue;
		if (entry.isDirectory()) copyHtml(relativePath);
		else if (entry.isFile() && entry.name.endsWith('.html')) copy(relativePath);
	}
}

copy('appsscript.json');
copyHtml();
