const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Category, Todo } = require('../models');

router.use(auth);

router.get('/', async (req, res) => {
  const categories = await Category.findAll({
    where: { UserId: req.user.id }
  });

  res.json({
    status: 'success',
    data: { statusCode: 200, result: categories }
  });
});

router.post('/', async (req, res) => {
  const category = await Category.create({
    name: req.body.name,
    UserId: req.user.id
  });

  res.json({
    status: 'success',
    data: { statusCode: 201, result: category }
  });
});

router.put('/:id', async (req, res) => {
  await Category.update(
    { name: req.body.name },
    { where: { id: req.params.id, UserId: req.user.id } }
  );

  res.json({
    status: 'success',
    data: { statusCode: 200, result: 'Updated' }
  });
});

router.delete('/:id', async (req, res) => {
  const todo = await Todo.findOne({ where: { CategoryId: req.params.id } });
  if (todo)
    return res.status(400).json({
      status: 'fail',
      data: { statusCode: 400, result: 'Category in use' }
    });

  await Category.destroy({
    where: { id: req.params.id, UserId: req.user.id }
  });

  res.json({
    status: 'success',
    data: { statusCode: 200, result: 'Deleted' }
  });
});

module.exports = router;
