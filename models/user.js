module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    encryptedPassword: DataTypes.BLOB,
    salt: DataTypes.BLOB
  });

  User.associate = models => {
    User.hasMany(models.Todo);
    User.hasMany(models.Category);
  };

  return User;
};
