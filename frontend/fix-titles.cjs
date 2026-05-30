const fs = require('fs');
const glob = require('glob');
const path = require('path');

const files = glob.sync('src/app/**/page.js', { cwd: __dirname, absolute: true });

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace: title: "Something | ${process.env.NEXT_PUBLIC_SITE_NAME || "NewTech Agency"}"
  content = content.replace(/title:\s*".*?\$\{process\.env\.NEXT_PUBLIC_SITE_NAME\s*\|\|\s*\\"NewTech Agency\\"\}.*?"/g, (match) => {
    // If it's something like "Services | ...", since Next.js automatically appends via template, we just need "Services"
    const titleMatch = match.match(/title:\s*"(.*?)\s*\|/);
    if (titleMatch && titleMatch[1]) {
      return `title: "${titleMatch[1]}"`;
    }
    return `title: process.env.NEXT_PUBLIC_SITE_NAME || "NewTech Agency"`;
  });
  
  // If it's already using string literal interpolation incorrectly, fix it
  content = content.replace(/title:\s*".*?NewTech Agency.*?"/g, (match) => {
    const titleMatch = match.match(/title:\s*"(.*?)\s*\|/);
    if (titleMatch && titleMatch[1]) {
      return `title: "${titleMatch[1]}"`;
    }
    return `title: process.env.NEXT_PUBLIC_SITE_NAME || "NewTech Agency"`;
  });

  fs.writeFileSync(file, content);
}

console.log("Metadata titles fixed");
