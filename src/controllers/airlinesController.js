const airlinesService = require('../services/airlinesService');

const readAirlineId = (req, res) => {
    const airlineId = Number(req.params.airlineId);
    if (!Number.isSafeInteger(airlineId) || airlineId < 1) {
        res.status(400).json({error: 'ID авиакомпании должен быть положительным целым числом'});
        return null;
    }
    return airlineId;
};

const checkAirlineData = (airlineData, isUpdate = false) => {
    if (!airlineData || typeof airlineData !== 'object' || Array.isArray(airlineData)) {
        return 'Передайте объект с данными авиакомпании';
    }
    const airlineFields = ['name', 'description', 'image', 'flights'];
    if (Object.keys(airlineData).some(field => !airlineFields.includes(field))) {
        return 'Допустимые поля: name, description, image, flights. ID назначается сервером';
    }
    if (Object.keys(airlineData).length === 0) return 'Нет данных для сохранения';
    for (const field of ['name', 'description', 'image']) {
        if ((!isUpdate || field in airlineData) &&
            (typeof airlineData[field] !== 'string' || !airlineData[field].trim())) {
            return `Поле ${field} должно содержать непустую строку`;
        }
    }
    if (!isUpdate || 'flights' in airlineData) {
        if (!Array.isArray(airlineData.flights)) return 'Поле flights должно быть массивом';
        const invalidFlight = airlineData.flights.some(flight =>
            !flight || ['number', 'departure', 'destination'].some(field =>
                typeof flight[field] !== 'string' || !flight[field].trim()
            )
        );
        if (invalidFlight) return 'У каждого рейса нужны number, departure и destination';
    }
    return null;
};

const getAirlines = (req, res) => {
    const airlineName = req.query.name || '';
    if (typeof airlineName !== 'string') {
        return res.status(400).json({error: 'Параметр name должен быть строкой'});
    }
    res.json(airlinesService.findAirlines(airlineName));
};

const getAirlineById = (req, res) => {
    const airlineId = readAirlineId(req, res);
    if (airlineId === null) return;
    const airline = airlinesService.findAirline(airlineId);
    if (!airline) return res.status(404).json({error: 'Авиакомпания не найдена'});
    res.json(airline);
};

const createAirline = (req, res) => {
    const airlineError = checkAirlineData(req.body);
    if (airlineError) return res.status(400).json({error: airlineError});
    const airline = airlinesService.createAirline(req.body);
    res.status(201).json(airline);
};

const updateAirline = (req, res) => {
    const airlineId = readAirlineId(req, res);
    if (airlineId === null) return;
    const airlineError = checkAirlineData(req.body, true);
    if (airlineError) return res.status(400).json({error: airlineError});
    const airline = airlinesService.updateAirline(airlineId, req.body);
    if (!airline) return res.status(404).json({error: 'Авиакомпания не найдена'});
    res.json(airline);
};

const deleteAirline = (req, res) => {
    const airlineId = readAirlineId(req, res);
    if (airlineId === null) return;
    if (!airlinesService.deleteAirline(airlineId)) {
        return res.status(404).json({error: 'Авиакомпания не найдена'});
    }
    res.status(204).send();
};

module.exports = {getAirlines, getAirlineById, createAirline, updateAirline, deleteAirline};
