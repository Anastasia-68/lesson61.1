const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const usersController = require('../controllers/usersController');

router.get('/', auth, usersController.getUsers);
router.post('/', auth, validate, usersController.createUser);

router.get('/:userId', auth, usersController.getUserById);

module.exports = router;
