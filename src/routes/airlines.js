const express = require('express');
const airlinesController = require('../controllers/airlinesController');

const router = express.Router();

router.get('/', airlinesController.getAirlines);
router.get('/:airlineId', airlinesController.getAirlineById);
router.post('/', airlinesController.createAirline);
router.patch('/:airlineId', airlinesController.updateAirline);
router.delete('/:airlineId', airlinesController.deleteAirline);

module.exports = router;
