const i18n = require("i18n");
const path = require("path");
const connection = require("./src/config/db.js");
require("dotenv").config();
const express = require("express");
const app = express();
connection();

i18n.configure({
  locales: ["en", "ar"],
  directory: path.join(__dirname, "locales"),
  defaultLocale: "ar",
  queryParameter: "lang",
  header: "accept-language",
  objectNotation: true,
  autoReload: true,
});

app.use(express.json());

app.use(i18n.init);

const authRoutes = require("./src/routes/user.js");
app.use("/api/auth", authRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening to port ${port}...`));
