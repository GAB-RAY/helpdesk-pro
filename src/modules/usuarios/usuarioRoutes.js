const express = require("express");

const usuarioController = require("./usuarioController");

const usuarioRoutes = express.Router();

usuarioRoutes.post("/", usuarioController.cadastrarUsuario);

module.exports = usuarioRoutes;