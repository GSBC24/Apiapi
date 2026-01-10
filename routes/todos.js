const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Todo, Status } = require('../models');

router.use(auth);

router.get('/', async (req, res) => {
  const todos = await Todo.findAll({ where: { UserId: req.user.id } });

  res.json({
    status: 'success',
    data: { statusCode: 200, result: todos }
  });
});

router.post('/', async (req, res) => {
  const status = await Status.findOne({ where: { status: 'Not Started' } });

  const todo = await Todo.create({
    name: req.body.name,
    description: req.body.description,
    UserId: req.user.id,
    CategoryId: req.body.categoryId,
    StatusId: status.id
  });

  res.json({
    status: 'success',
    data: { statusCode: 201, result: todo }
  });
});

router.delete('/:id', async (req, res) => {
  const deleted = await Status.findOne({ where: { status: 'Deleted' } });

  await Todo.update(
    { StatusId: deleted.id },
    { where: { id: req.params.id, UserId: req.user.id } }
  );

  res.json({
    status: 'success',
    data: { statusCode: 200, result: 'Todo deleted' }
  });
});

module.exports = router;
