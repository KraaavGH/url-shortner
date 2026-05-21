require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const urlRoute = require("./routes/url");

const app = express();

const port = process.env.PORT || 5000;
const mongo_url = process.env.MONGODB_URI;

console.log("Mongo URI:", mongo_url);

// MongoDB Connection
mongoose
  .connect(mongo_url)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View Engine
app.set("view engine", "jade");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Home Route (Frontend)
app.get("/", async (req, res) => {
  try {
    const Url = require("./model/url");

    const history = await Url.find().sort({ _id: -1 });

    res.render("index", {
      shortUrl: null,
      error: null,
      history,
      port,
    });

  } catch (err) {
    console.log(err);

    res.render("index", {
      shortUrl: null,
      error: null,
      history: [],
      port,
    });
  }
});

// URL Routes
app.use("/", urlRoute);

// Start Server
app.listen(port, () => {
  console.log(`Server started at ${port}`);
});