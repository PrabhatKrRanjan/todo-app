const express = require('express');
const { getTodo, createTodo, deleteTodo, updateTodo } = require('../controllers/todoController');

const router = express.Router();

router.get('/', getTodo);
router.post('/', createTodo);
router.delete('/:id', deleteTodo);
router.put('/:id', updateTodo);

module.exports = router;