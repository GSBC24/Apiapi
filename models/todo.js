module.exports = (sequelize, DataTypes) => {
  const Todo = sequelize.define('Todo', {
    name: DataTypes.STRING,
    description: DataTypes.STRING
  });

  Todo.associate = models => {
    Todo.belongsTo(models.User);
    Todo.belongsTo(models.Category);
    Todo.belongsTo(models.Status);
  };

  return Todo;
};
