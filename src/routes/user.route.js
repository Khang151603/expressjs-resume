const router = require('express').Router();
const userController = require('../controllers/user.controller');
const auth = require('../middlewares/auth');

router.get('/', auth, userController.findAll);
router.post('/', userController.create);
router.get('/:id', auth, userController.findOne);
router.delete('/:id', auth, userController.delete);
router.put('/:id', auth, userController.update);
router.post('/login', userController.login);

module.exports = router;