const router = require('express').Router();

const { signUp, allUsers, oneUser, deleteUser, updateUser } = require('../controllers/userController');

router.post('/register', signUp)
router.get('/users', allUsers)
router.get('/user/:id', oneUser)
router.patch('/user/:id', updateUser)
router.delete('/user/:id', deleteUser)

module.exports = router