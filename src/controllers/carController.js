const carRepository = require("../repositories/carRepository");

async function listCars(req, res) {
    const cars = await carRepository.getAllCars();
    res.json(cars);
}


async function getCar(req, res) {
    try {
        const car = await carRepository.getCarById(req.params.id);

        if (!car) {
            return res.status(404).json({ erro: "carro não encontrado" })
        }
        res.json(car);
    } catch (error) {
        console.error("Erro ao buscar carro:", error);
        res.status(500).json({ erro: "Erro interno no servidor" });
    }
}


async function createCar(req, res) {
    try {
        const { modelo, marca, ano } = req.body;
        const newCar = await carRepository.createCar({ modelo, marca, ano });
        res.status(201).json(newCar);
    } catch (error) {
        console.error("Erro ao criar carro:", error);
        res.status(500).json({ erro: "Erro interno no servidor" });
    }
}


async function updateCar(req, res) {
    try {
        const { modelo, marca, ano } = req.body;
        const car = await carRepository.getCarById(req.params.id);

        if (!car) {
            return res.status(404).json({ erro: "carro não encontrado" })
        }

        const updatedCar = await carRepository.updateCar(req.params.id, { modelo, marca, ano });
        res.json(updatedCar);
    } catch (error) {
        console.error("Erro ao atualizar carro:", error);
        res.status(500).json({ erro: "Erro interno no servidor" });
    }
}


async function deleteCar(req, res) {
    try {
        const car = await carRepository.getCarById(req.params.id);

        if (!car) {
            return res.status(404).json({ erro: "carro não encontrado" })
        }

        await carRepository.deleteCar(req.params.id);
        res.status(204).send();
    } catch (error) {
        console.error("Erro ao deletar carro:", error);
        res.status(500).json({ erro: "Erro interno no servidor" });
    }
}

module.exports = {
    listCars,
    getCar,
    createCar,
    updateCar,
    deleteCar
};