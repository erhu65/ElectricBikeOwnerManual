const fs = require("fs");
const path = require("path");

function fixPaths(dir) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      fixPaths(filePath);
    } else if (file.endsWith(".html")) {
      let content = fs.readFileSync(filePath, "utf8");

      // Replace absolute paths with relative paths
      content = content.replace(/\/_next\//g, "./_next/");

      fs.writeFileSync(filePath, content);
      console.log(`Fixed paths in: ${filePath}`);
    }
  });
}

// Fix paths in the out directory
fixPaths("./out");
console.log("All paths have been fixed!");
