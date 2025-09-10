const { sequelize, User, Board, Column, Card } = require("./src/models");

(async () => {
  try {
    console.log("Seeding database...");

    // Create a user
    const user = await User.create({
      email: "ravi123@example.com",
      username: "ravi1233",
      password: "password12323" // will be hashed automatically
    });

    // Create a board for this user
    // const board = await Board.create({
    //   title: "Project Kanban",
    //   description: "Kanban board for project management",
    //   ownerId: user.id
    // });

    // // Create columns in the board
    // const todoColumn = await Column.create({
    //   title: "To Do",
    //   position: 1,
    //   parentBoardId: board.id
    // });

    // const inProgressColumn = await Column.create({
    //   title: "In Progress",
    //   position: 2,
    //   parentBoardId: board.id
    // });

    // // Create a card in "To Do" column
    // const card = await Card.create({
    //   title: "Set up database",
    //   description: "Configure PostgreSQL and Sequelize models",
    //   position: 1,
    //   parentColumnId: todoColumn.id,
    //   assigneeId: user.id
    // });

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
})();
