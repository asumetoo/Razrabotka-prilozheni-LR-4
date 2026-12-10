const fileService = require('./fileService');

let airlinesFilePath;

const init = (filePath) => {
    airlinesFilePath = filePath;
};

const findAirlines = (airlineName = '') => {
    const airlines = fileService.readData(airlinesFilePath);
    return airlines.filter(airline =>
        airline.name.toLowerCase().includes(airlineName.trim().toLowerCase())
    );
};

const findAirline = (airlineId) => {
    const airlines = fileService.readData(airlinesFilePath);
    return airlines.find(airline => airline.id === airlineId);
};

const createAirline = (airlineData) => {
    const airlines = fileService.readData(airlinesFilePath);
    const airlineId = Math.max(0, ...airlines.map(airline => airline.id)) + 1;
    const newAirline = {...airlineData, id: airlineId};
    airlines.push(newAirline);
    fileService.writeData(airlinesFilePath, airlines);
    return newAirline;
};

const updateAirline = (airlineId, airlineData) => {
    const airlines = fileService.readData(airlinesFilePath);
    const airlineIndex = airlines.findIndex(airline => airline.id === airlineId);
    if (airlineIndex === -1) return null;
    airlines[airlineIndex] = {...airlines[airlineIndex], ...airlineData, id: airlineId};
    fileService.writeData(airlinesFilePath, airlines);
    return airlines[airlineIndex];
};

const deleteAirline = (airlineId) => {
    const airlines = fileService.readData(airlinesFilePath);
    const airlineIndex = airlines.findIndex(airline => airline.id === airlineId);
    if (airlineIndex === -1) return false;
    airlines.splice(airlineIndex, 1);
    fileService.writeData(airlinesFilePath, airlines);
    return true;
};

module.exports = {init, findAirlines, findAirline, createAirline, updateAirline, deleteAirline};
