const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Column = sequelize.define(
    "Column",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      position: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      boardId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "Boards", // table name
          key: "id",
        },
        onDelete: "CASCADE", // if board is deleted, its columns will be deleted too
      },
    },
    { timestamps: true }
  );

  Column.associate = (models) => {
    Column.belongsTo(models.Board, { foreignKey: "boardId" });
  };

  return Column;
};
