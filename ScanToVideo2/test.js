const imagesFolder = './inner-images'; // Path to your images folder
const outputFolder = './pattern-files'; // Path to save .patt files

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

// Load the AR.js pattern file script
const scriptContent = fs.readFileSync('./threex-arpatternfile.js', 'utf8');
const dom = new JSDOM(`<!DOCTYPE html><html><body></body></html>`, { runScripts: "dangerously" });
const window = dom.window;
const document = window.document;
eval(scriptContent);

// Function to generate .patt files
function generatePattFiles() {
    fs.readdirSync(imagesFolder).forEach(file => {
        if (file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png')) {
            const imagePath = path.join(imagesFolder, file);
            const outputFilePath = path.join(outputFolder, file.replace(/\.[^/.]+$/, '.patt'));

            const image = new window.Image();
            image.onload = () => {
                const patternFileString = window.THREEx.ArPatternFile.encodeImage(image);
                fs.writeFileSync(outputFilePath, patternFileString);
                console.log(`✅ Generated: ${outputFilePath}`);
            };
            image.src = `file://${imagePath}`;
        }
    });
}

// Ensure the output folder exists
if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder);
}

// Generate .patt files
generatePattFiles();