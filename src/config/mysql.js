const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root',
    database: 'loja_de_carros'
});

module.exports = pool;

async function setupDatabase() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS carros (
                id INT AUTO_INCREMENT PRIMARY KEY,
                modelo VARCHAR(255) NOT NULL,
                marca VARCHAR(255) NOT NULL,
                ano INT NOT NULL
            );
        `);
        console.log("Tabela 'carros' verificada/criada com sucesso no MySQL");
    } catch (error) {
        console.error("Erro ao configurar tabela no MySQL:", error.message);
    }
}

module.exports.setupDatabase = setupDatabase;