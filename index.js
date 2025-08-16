const fs = require('fs');
const path = require('path');

const folderPath = "D:/Courses/Three.js Journey - The ultimate Three.js course/[TutsNode.net] - Three.js Journey - The ultimate Three.js course";
const namesFile = "D:/Courses/Three.js Journey - The ultimate Three.js course/Three.jsJourney.txt";
// Read the names from the file
const newNames = fs.readFileSync(namesFile, 'utf-8')
    .split('\n')
    .map(name => name.trim())
    .filter(name => name.length > 0);

// Get files in the folder and sort them
const files = fs.readdirSync(folderPath).sort();

if (files.length !== newNames.length) {
    console.log("Files in folder:", files.length);
    console.log("Names in file:", newNames.length);
    console.error("Error: number of files doesn't match number of names");
    process.exit(1);
}

files.forEach((oldName, i) => {
    const ext = path.extname(oldName);
    const oldPath = path.join(folderPath, oldName);
    const newPath = path.join(folderPath,`${i+1}. ` + newNames[i] + ext);

    fs.renameSync(oldPath, newPath);
});

console.log("Files renamed successfully!");
