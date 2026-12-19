const router = require('express').Router();
const userController = require('../controllers/user.controller');

router.get('/', userController.findAll);
router.post('/', () => {});
router.get('/:id', () => {});
router.delete('/:id', () => {});
router.post('/:id', () => {});

module.exports = router;