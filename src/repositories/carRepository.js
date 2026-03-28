const db = require('../config/mysql');
const Car = require('../models/carModel');

//Listar
async function getAllCars() {
    const [rows] = await db.query('SELECT * FROM carros');

    return rows.map(
        row => new Car(row.id, row.modelo, row.marca, row.ano)
    );
};

//Buscar por id
async function getCarById(id) {
    const [rows] = await db.query(
        'SELECT * FROM carros WHERE id = ?',
        [id]
    )
    if (!rows[0])
        return null;
    return new Car(rows[0].id, rows[0].modelo, rows[0].marca, rows[0].ano);
}

//Criar
async function createCar(car) {
    const { modelo, marca, ano } = car;
    const [result] = await db.query(
        'INSERT INTO carros (modelo, marca, ano) VALUES (?, ?, ?)',
        [modelo, marca, ano]
    );
    return new Car(result.insertId, modelo, marca, ano);
}

//Atualizar
async function updateCar(id, car) {
    const { modelo, marca, ano } = car;
    await db.query(
        'UPDATE carros SET modelo = ?, marca = ?, ano = ? WHERE id = ?',
        [modelo, marca, ano, id]
    );
    return new Car(id, modelo, marca, ano);
}

//Deletar
async function deleteCar(id) {
    await db.query('DELETE FROM carros WHERE id = ?', [id]);
}

module.exports = {
    getAllCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};