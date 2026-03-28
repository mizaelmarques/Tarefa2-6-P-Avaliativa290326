const express = require('express');
const router = express.Router();

const userController = require("../controllers/userController");
const validateUser = require('../middlewares/validateuser');


router.get('/users', userController.listUsers);


router.get('/users/:id', userController.getUser);


router.post('/users', validateUser, userController.createUser);


router.put('/users/:id', userController.updateUser);


router.delete('/users/:id', userController.deleteUser);


module.exports = router;