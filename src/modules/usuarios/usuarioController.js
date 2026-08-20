const usuarioService = require("./usuarioService");

async function cadastrarUsuario(req, res) {
    const nome = req.body.nome;
    const email = req.body.email;
    const senha = req.body.senha;

    const usuarioCriado = await usuarioService.cadastrarUsuario(
        nome,
        email,
        senha
    );

    return res.status(201).json(usuarioCriado);
}

module.exports = {
    cadastrarUsuario: cadastrarUsuario
};