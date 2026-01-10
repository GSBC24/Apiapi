module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    name: DataTypes.STRING
  });

  Category.associate = models => {
    Category.belongsTo(models.User);
    Category.hasMany(models.Todo);
  };

  return Category;
};
