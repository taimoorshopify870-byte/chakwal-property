const fs = require('fs');

const file = 'src/data/mockData.js';
let content = fs.readFileSync(file, 'utf8');

const houseImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1600607687931-cebfad2114ce?w=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&fit=crop&q=80'
];

const plotImages = [
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1629196914214-4340b016f40b?w=1200&fit=crop&q=80'
];

const shopImages = [
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&fit=crop&q=80',
  'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=1200&fit=crop&q=80'
];

let hIdx = 0, pIdx = 0, sIdx = 0;

// regex to find each property block and replace its image array
content = content.replace(/type:\s*"(Ghar|Plot|Shop)"[\s\S]*?images:\s*\[\s*"([^"]+)"\s*\]/g, (match, type, imgUrl) => {
  let newImg;
  if (type === 'Ghar') {
    newImg = houseImages[hIdx % houseImages.length];
    hIdx++;
  } else if (type === 'Plot') {
    newImg = plotImages[pIdx % plotImages.length];
    pIdx++;
  } else {
    newImg = shopImages[sIdx % shopImages.length];
    sIdx++;
  }
  return match.replace(imgUrl, newImg);
});

// Since the array might have multiple images or different formatting, let's just do a simpler search and replace:
// Wait, the properties in mockData.js are structured consistently with:
// images: [
//   "url"
// ]
// The above regex captures it nicely.

fs.writeFileSync(file, content);
console.log('Images fixed.');
