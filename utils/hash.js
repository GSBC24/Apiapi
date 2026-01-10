const crypto = require('crypto');

exports.createSalt = () => crypto.randomBytes(16);

exports.hashPassword = (password, salt) =>
  crypto.createHmac('sha256', salt).update(password).digest();
