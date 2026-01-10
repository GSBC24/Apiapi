const jwt = require('jsonwebtoken');

exports.generateToken = user =>
  jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
