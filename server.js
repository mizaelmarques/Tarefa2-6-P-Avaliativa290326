const app = require('./src/app');
const connectmongo = require("./src/config/mongo");
const { setupDatabase } = require("./src/config/mysql");

const PORT = 3000;

async function startServer() {
    await connectmongo();
    await setupDatabase();

    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta: ${PORT}`);
    });
}

startServer()