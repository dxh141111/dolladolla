const { app, start } = require("./src/server");

if (require.main === module) start();

module.exports = app;
