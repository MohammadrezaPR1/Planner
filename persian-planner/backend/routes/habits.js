
const express = require('express');
const router = express.Router();
const controller = require('../controllers/habitController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, controller.getAll);
router.post('/', auth, controller.create);
router.post('/toggle', auth, controller.toggleCompletion);
router.delete('/:id', auth, controller.delete);

module.exports = router;
