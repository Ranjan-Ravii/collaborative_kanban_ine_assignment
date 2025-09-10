const dotenv = require("dotenv");
dotenv.config();

const { Sequelize } = require("sequelize");

const UserModel = require("./User");
const BoardModel = require("./Board");
const ColumnModel = require("./Column");
const CardModel = require("./Card");

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false,
});

// Initialize models
const User = UserModel(sequelize);
const Board = BoardModel(sequelize);
const Column = ColumnModel(sequelize);
const Card = CardModel(sequelize);

// Associations
User.hasMany(Board, { foreignKey: "ownerId", onDelete: "CASCADE" });
Board.belongsTo(User, { as: "owner", foreignKey: "ownerId" });

Board.hasMany(Column, { foreignKey: "parentBoardId", onDelete: "CASCADE" });
Column.belongsTo(Board, { foreignKey: "parentBoardId" });

Column.hasMany(Card, { foreignKey: "parentColumnId", onDelete: "CASCADE" });
Card.belongsTo(Column, { foreignKey: "parentColumnId" });

User.hasMany(Card, { foreignKey: "assigneeId" });
Card.belongsTo(User, { as: "assignee", foreignKey: "assigneeId" });

module.exports = { sequelize, User, Board, Column, Card };
