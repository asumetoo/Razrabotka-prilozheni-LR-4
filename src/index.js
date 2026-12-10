const express = require('express');
const path = require('path');
const airlinesRouter = require('./routes/airlines');
const airlinesService = require('./services/airlinesService');

const app = express();
const PORT = process.env.PORT || 3000;

const airlinesFilePath = path.join(__dirname, 'data', 'airlines.json');
airlinesService.init(airlinesFilePath);

app.use(express.json());
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/', (req, res) => {
    res.json({message: 'API авиакомпаний работает', airlines: '/airlines'});
});
app.use('/airlines', airlinesRouter);

app.use((req, res) => {
    res.status(404).json({error: 'Маршрут не найден'});
});

app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({error: 'Некорректный JSON'});
    }
    console.error(error.message);
    res.status(error.status || 500).json({error: 'Ошибка обработки запроса'});
});

app.listen(PORT, () => {
    console.log(`Сервер авиакомпаний: http://localhost:${PORT}`);
});
