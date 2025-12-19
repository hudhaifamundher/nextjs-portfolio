const express = require("express");
const serverless = require("serverless-http");

const app = express();
const router = express.Router();

app.use(express.json());

// test route
router.get("/", (req, res) => {
  res.json({ message: "App is running 🚀" });
});

// example POST route
router.post("/add", (req, res) => {
  res.json({
    success: true,
    data: req.body
  });
});

app.use("/.netlify/functions/api", router);

module.exports.handler = serverless(app);
