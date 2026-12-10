const fs = require('fs');

const readData = (filePath) => {
    const fileText = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileText);
};

const writeData = (filePath, data) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
};

module.exports = {readData, writeData};
