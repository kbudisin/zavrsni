require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");

mongoose.connect(process.env.DATABASE_URL);
const db = mongoose.connection;
db.on("error", (error) => console.log(error));
db.once("open", () => console.log("Connected to database"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const usersRouter = require("./app/routes/users");
const clubRouter = require("./app/routes/klubovi");
const gameRouter = require("./app/routes/utakmice");
const playerRouter = require("./app/routes/igraci");
const draftRouter = require("./app/routes/drafts");
const statRouter = require("./app/routes/stats");

app.use("/users", usersRouter);
app.use("/clubs", clubRouter);
app.use("/games", gameRouter);
app.use("/players", playerRouter);
app.use("/drafts", draftRouter);
app.use("/stats", statRouter);

app.use(express.static(path.join(__dirname, "public/browser")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public/browser", "index.html"));
});
app.listen(process.env.PORT, () =>
  console.log(`Server started at http://localhost:${process.env.PORT}`)
);
