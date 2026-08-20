const AppError = require("../errors/AppError");

function tratamentoDeErros(erro, req, res, next) {

    if (erro instanceof AppError) {
        return res.status(erro.statusCode).json({
            message: erro.message
        });
    }

    if (erro.code === "23505") {
        return res.status(409).json({
            message: "Já existe um registro com esse valor único."
        });
    }

    console.error(erro);

    return res.status(500).json({
        message: "Erro interno do servidor."
    });
}

module.exports = tratamentoDeErros;