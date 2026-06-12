const fs = require('fs');
const path = require('path');
const pPath = path.join(__dirname, '../products.js');
const Products = require(pPath);

for (const category in Products) {
  Products[category].forEach((p, index) => {
    // Generate a unique, stable LoremFlickr URL for each product using a lock index
    // We use the category to ensure the image is relevant (e.g., vegetables, drinks)
    const keyword = category === 'masala' ? 'spices' : category;
    p.image = `https://loremflickr.com/300/300/${keyword},food/all?lock=${index + 1}`;
  });
}

const fileContent = "const Products = " + JSON.stringify(Products, null, 2) + ";\n\nif (typeof module !== 'undefined') {\n  module.exports = Products;\n}\n";

fs.writeFileSync(pPath, fileContent);
console.log('Successfully updated images to LoremFlickr.');
