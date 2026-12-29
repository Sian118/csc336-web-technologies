require("dotenv").config();
const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");
const mongoose = require("mongoose");
const path = require("path");
const { requestLogger, setLocals } = require("./middleware");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.get("/favicon.ico", function (req, res) {
  res.status(204).end();
});

app.use(requestLogger);
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 }
}));
app.use(flash());
app.use(setLocals);

app.use("/", require("./routes/shop"));
app.use("/cart", require("./routes/cart"));

app.use(function (req, res) {
  res.status(404).render("404", { title: "Page not found", message: "Page not found" });
});

app.use(function (error, req, res, next) {
  console.log(error);
  res.status(500).render("500", { title: "Server error" });
});

const port = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(function () {
    console.log("Connected to MongoDB");
    app.listen(port, function () {
      console.log("Server running at http://localhost:" + port);
    });
  })
  .catch(function (error) {
    console.log("Could not connect to MongoDB: " + error.message);
    process.exit(1);
  });
