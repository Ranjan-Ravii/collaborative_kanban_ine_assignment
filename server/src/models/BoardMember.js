const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const BoardMember = sequelize.define(
    "BoardMember",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      boardId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM("member", "admin"),
        defaultValue: "member",
      },
    },
    {
      timestamps: true, // enables createdAt & updatedAt
      tableName: "BoardMembers",
    }
  );

  return BoardMember;
};
