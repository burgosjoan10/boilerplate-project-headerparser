
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.static("public"));

app.set("trust proxy", true);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

app.get("/api/hello", (req, res) => {
  res.json({ greeting: "hello API" });
});

app.get("/api/whoami", (req, res) => {
  res.json({
    ipaddress: req.ip,
    language: req.headers["accept-language"] || "",
    software: req.headers["user-agent"] || ""
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Servidor funcionando");
});
