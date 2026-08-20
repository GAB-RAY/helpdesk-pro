const conexao = require("../../shared/database/conexao");

async function criarUsuario(nome, emailNormalizado, senhaHash, papel) {
    const comandoSql = `
        INSERT INTO usuarios (nome, email, senha_hash, papel)
        VALUES ($1, $2, $3, $4)
        RETURNING id, nome, email, papel, ativo, criado_em, atualizado_em
    `;

    const valoresDoComando = [
        nome,
        emailNormalizado,
        senhaHash,
        papel
    ];

    const resultado = await conexao.query(
        comandoSql,
        valoresDoComando
    );

    return resultado.rows[0];
}

async function buscarPorEmail(emailNormalizado) {
    const comandoSql = `
        SELECT id, nome, email, papel, ativo, criado_em, atualizado_em
        FROM usuarios
        WHERE email = $1
    `;

    const valoresDoComando = [emailNormalizado];

    const resultado = await conexao.query(
        comandoSql,
        valoresDoComando
    );

    return resultado.rows[0];
}

module.exports = {
    criarUsuario: criarUsuario,
    buscarPorEmail: buscarPorEmail
};