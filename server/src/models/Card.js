const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Card = sequelize.define("Card", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: DataTypes.TEXT,
    labels: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
    dueDate: DataTypes.DATE,
    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, { timestamps: true });

  return Card;
};
