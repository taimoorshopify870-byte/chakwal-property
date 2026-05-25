const fs = require('fs');
const https = require('https');

const content = fs.readFileSync('src/data/mockData.js', 'utf8');
const urls = [...content.matchAll(/https:\/\/images\.unsplash\.com\/[^"']+/g)].map(m => m[0]);
const uniqueUrls = [...new Set(urls)];

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', () => resolve({ url, status: 500 }));
  });
}

async function main() {
  console.log(`Checking ${uniqueUrls.length} unique URLs...`);
  const results = await Promise.all(uniqueUrls.map(checkUrl));
  const broken = results.filter(r => r.status >= 400);
  console.log('Broken URLs:', broken);
}

main();
