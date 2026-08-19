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
        id: {
            type: "integer",
            primaryKey: true,
            generated: "BY DEFAULT AS IDENTITY"
        },

        nome: {
           type: "varchar(150)",
           notNull: true
        },
        email: {
          type:"varchar(150)",
          notNull: true,
          unique: true
        },

        senha_hash : {
          type: "varchar(250)",
          notNull: true,
        }

         
    });
};
/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
const down = function(pgm) {

};

module.exports = {
    shorthands: shorthands,
    up: up,
    down: down
};