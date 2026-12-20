const router = require('express').Router();
const userController = require('../controllers/user.controller');

router.get('/', userController.findAll);
router.post('/', userController.create);
router.get('/:id', userController.findOne);
router.delete('/:id', userController.delete);
router.put('/:id', userController.update);
router.post('/login', userController.login);

module.exports = router;