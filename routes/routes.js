const express = require("express");
const routes = express();
const cadastroController = require("../controller/cadastroController.js");

routes.use(cadastroController);

module.exports = routes;
