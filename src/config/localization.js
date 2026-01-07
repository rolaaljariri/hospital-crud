const i18n = require("i18n");
const path = require("path");
i18n.configure({
  locales: ["en", "ar"],
  directory: path.join(__dirname, "locales"),
  defaultLocale: "ar",
  queryParameter: "lang",
  header: "accept-language",
  objectNotation: true,
  autoReload: true,
});

module.exports = i18n;
