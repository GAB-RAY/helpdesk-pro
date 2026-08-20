/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
const up = function(pgm) {

    pgm.createTable("usuarios", {

        id: "id",

        nome: {
            type: "varchar(150)",
            notNull: true
        },

        email: {
            type: "varchar(150)",
            notNull: true,
            unique: true
        },

        senha_hash: {
            type: "varchar(255)",
            notNull: true
        },

        papel: {
            type: "varchar(20)",
            notNull: true,
            default: "usuario"
        },

        ativo: {
            type: "boolean",
            notNull: true,
            default: true
        },

        criado_em: {
            type: "timestamptz",
            notNull: true,
            default: pgm.func("CURRENT_TIMESTAMP")
        },

        atualizado_em: {
            type: "timestamptz",
            notNull: true,
            default: pgm.func("CURRENT_TIMESTAMP")
        }

    });

    pgm.addConstraint("usuarios", "usuarios_papel_check", {
        check: "papel IN ('usuario', 'tecnico', 'admin')"
    });

};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
const down = function(pgm) {

    pgm.dropTable("usuarios");

};

module.exports = {
    shorthands: shorthands,
    up: up,
    down: down
};