const fs = require('fs');
const path = require('path');

// We will build a pure SVG data-uri fallback in JS and also output SVG/PNG
const dir = path.join(__dirname, '..', 'images', 'peeps');
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

console.log('Peeps directory ready at', dir);
