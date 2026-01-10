const express = require('express');
const router = express.Router();
const { User } = require('../models');
const { createSalt, hashPassword } = require('../utils/hash');
const { generateToken } = require('../utils/jwt');

router.post('/signup', async (req, res) => {
  const salt = createSalt();
  const password = hashPassword(req.body.password, salt);

  await User.create({
    name: req.body.name,
    email: req.body.email,
    encryptedPassword: password,
    salt
  });

  res.json({
    status: 'success',
    data: { statusCode: 201, result: 'User created' }
  });
});

router.post('/login', async (req, res) => {
  const user = await User.findOne({ where: { email: req.body.email } });
  if (!user)
    return res.status(400).json({
      status: 'fail',
      data: { statusCode: 400, result: 'Invalid credentials' }
    });

  const hashed = hashPassword(req.body.password, user.salt);
  if (!hashed.equals(user.encryptedPassword))
    return res.status(400).json({
      status: 'fail',
      data: { statusCode: 400, result: 'Invalid credentials' }
    });

  res.json({
    status: 'success',
    data: { statusCode: 200, result: generateToken(user) }
  });
});

module.exports = router;
