require("dotenv").config();
const express = require("express");
const path = require("path");
const { logger } = require("./middleware");

const app = express();

app.use(express.json());
app.use(logger);

app.use("/api/products", require("./routes/products"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/orders", require("./routes/orders"));

app.use("/api", function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

app.get("/favicon.ico", function (req, res) {
  res.status(204).end();
});

app.use(express.static(path.join(__dirname, "..", "frontend")));

app.use(function (error, req, res, next) {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Bad JSON" });
  }
  console.log(error);
  res.status(500).json({ error: "Something went wrong on the server" });
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Server running at http://localhost:" + port);
});
