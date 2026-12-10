import fs from 'node:fs/promises';
import path from 'node:path';

async function createFile() {
  try {
    await fs.writeFile('test.txt', 'learn fs in node.js');
    console.log('file created!!');
  } catch(err) {
    console.log('error while creating the file!!', err);
  }
}

createFile();

await fs.appendFile('test.txt','using append to add extra text in same file!!');

const data = await fs.readFile('test.txt', 'utf-8');

console.log(data);

const updatedData = data.replace('!!','updated text');

await fs.writeFile('test.txt', updatedData);

// await fs.unlink('test.txt');


try {
  await fs.access('test.txt');
  console.log('file exists');
} catch (error) {
  console.log('not exist')
}

const stat = await fs.stat('test.txt');

console.log(stat);

const filePath = path.resolve(
  'users',
  'images',
  'profile.png'
)

console.log(filePath);

console.log(path.basename('/images/profile.png'));
console.log(path.dirname('/images/profile.png'));
