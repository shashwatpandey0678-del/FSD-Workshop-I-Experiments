const fs = require('fs');

const fileName = 'sample.txt';

fs.writeFileSync(fileName, 'Welcome to Node.js File Handling!');

console.log('File created successfully.');

const data = fs.readFileSync(fileName, 'utf8');

console.log('File Content:', data);

fs.appendFileSync(fileName, '\nLearning File System Module.');

console.log('Data appended successfully.');

const updatedData = fs.readFileSync(fileName, 'utf8');

console.log('Updated File Content:', updatedData);

fs.renameSync(fileName, 'renamed-sample.txt');

console.log('File renamed successfully.');

fs.unlinkSync('renamed-sample.txt');

console.log('File deleted successfully.');