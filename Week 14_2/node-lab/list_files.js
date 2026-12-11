// Study guide exercise 3: print the name and size of every file in the current folder
const fs = require('fs/promises');
const path = require('path');

async function listFiles() {
  const files = await fs.readdir('.');
  for (const file of files) {
    const stat = await fs.stat(path.join('.', file));
    if (stat.isFile()) {
      console.log(`${file}: ${stat.size} bytes`);
    }
  }
}

listFiles().catch(err => {
  console.error('Failed:', err.message);
  process.exit(1);
});
