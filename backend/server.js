
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.json({
    message: "Hello from Jenkins deployed backend!"
  });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on port 5000");
});
