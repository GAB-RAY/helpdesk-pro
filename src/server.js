const express = require ("express");
const conexao = require("./shared/database/conexao");
const tratamentoDeErros = require("./shared/middlewares/tratamentoDeErros");
const usuarioRoutes = require("./modules/usuarios/usuarioRoutes");


const app = express()

app.use(express.json())

app.use("/usuarios", usuarioRoutes);


app.use(tratamentoDeErros);

app.get("/health", function(req, res){
    res.status(200).json({status: "ok"});
});

const porta = 3000

async function testarConexaoComBanco() {
    try {
        const resultado = await conexao.query("SELECT NOW()");

        console.log("PostgreSQL conectado com sucesso.");
        console.log(resultado.rows[0]);
    } catch (erro) {
        console.error("Erro ao conectar com o PostgreSQL:");
        console.error(erro);
    }
}

testarConexaoComBanco();

app.listen(porta, function() {
    console.log(`servidor funcionando na porta ${porta}`);
})

