const connection = require("./src/config/db.js");
const i18n = require("./src/config/localization.js");
require("dotenv").config();
const express = require("express");
const app = express();
connection();

app.use(express.json());
app.use(i18n.init);
const authRoutes = require("./src/routes/user.js");
app.use("/api/auth", authRoutes);
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening to port ${port}...`));
