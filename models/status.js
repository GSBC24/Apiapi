module.exports = (sequelize, DataTypes) => {
  const Status = sequelize.define('Status', {
    status: DataTypes.STRING
  });

  Status.associate = models => {
    Status.hasMany(models.Todo);
  };

  return Status;
};
