const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Node.js Docker Sample App is running!" });
});

app.get("/hello", (req, res) => {
  const name = req.query.name || "Guest";
  res.json({ greeting: `Hello, ${name}!` });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
