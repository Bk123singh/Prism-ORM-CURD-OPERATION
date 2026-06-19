const express = require('express');
const router = express.Router();
const instagramController = require('../controllers/instagramController');

router.get('/users', instagramController.getUsers);
router.get('/users/:id', instagramController.getUserById);
router.post('/users', instagramController.createUser);
router.put('/users/:id', instagramController.updateUser);
router.delete('/users/:id', instagramController.deleteUser);

module.exports = router;
