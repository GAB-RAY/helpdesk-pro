const usuarioModel = require("./usuarioModel");
const bcrypt = require("bcrypt");
const AppError = require("../../shared/errors/AppError");

async function cadastrarUsuario(nome, email, senha) {

    if (!nome) {
        throw new AppError("Preencha o nome.", 400);
    }

    const nomeNormalizado = nome.trim();

    if (nomeNormalizado.length < 3 || nomeNormalizado.length > 100) {
        throw new AppError("O nome deve conter entre 3 e 100 caracteres.", 400);
    }

    if (!email) {
        throw new AppError("Preencha o e-mail.", 400);
    }

    const emailNormalizado = email.trim().toLowerCase();

    if (!emailNormalizado.includes("@")) {
        throw new AppError("E-mail inválido.", 400);
    }

     const emailExistente = await usuarioModel.buscarPorEmail(emailNormalizado);
      
    if( emailExistente){
        throw new AppError("email ja existente", 409);
    }

    if (!senha) {
        throw new AppError("Preencha a senha.", 400);
    }

    if (senha.length < 8 || senha.length > 100) {
        throw new AppError("A senha deve conter entre 8 e 100 caracteres.", 400);
    }

    const papel = "usuario";

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuarioCriado = await usuarioModel.criarUsuario(
        nomeNormalizado,
        emailNormalizado,
        senhaHash,
        papel
    );

    return usuarioCriado;
}

module.exports = {
    cadastrarUsuario: cadastrarUsuario
  
    
};