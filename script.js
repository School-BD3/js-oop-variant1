// Клас Vehicle (базовий)
class Vehicle {
    #fuelLevel; // приватне поле

    constructor(brand, model, year, mileage, fuelLevel) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
        this.#fuelLevel = fuelLevel;
    }

    drive(distance) {
        const fuelConsumed = distance * 0.1; // умовний розхід палива
        if (this.#fuelLevel < fuelConsumed) {
            console.log(`${this.brand} ${this.model} недостатньо палива для поїздки`);
            return;
        }
        this.mileage += distance;
        this.#fuelLevel -= fuelConsumed;
        console.log(`${this.brand} ${this.model} проїхав ${distance} км, залишок палива: ${this.#fuelLevel.toFixed(2)}`);
    }

    refuel(amount) {
        this.#fuelLevel += amount;
        console.log(`${this.brand} ${this.model} заправлено ${amount} л, тепер палива: ${this.#fuelLevel.toFixed(2)}`);
    }

    getMaintenance() {
        return this.mileage * 0.05; // умовна вартість обслуговування
    }

    static filterByYear(vehicles, year) {
        return vehicles.filter(v => v.year >= year);
    }

    static findByBrand(vehicles, brand) {
        return vehicles.filter(v => v.brand === brand);
    }
}

// Наслідування: Car
class Car extends Vehicle {
    constructor(brand, model, year, mileage, fuelLevel, doors, transmission) {
        super(brand, model, year, mileage, fuelLevel);
        this.doors = doors;
        this.transmission = transmission;
    }
}

// Наслідування: Truck
class Truck extends Vehicle {
    constructor(brand, model, year, mileage, fuelLevel, loadCapacity, isLoaded = false) {
        super(brand, model, year, mileage, fuelLevel);
        this.loadCapacity = loadCapacity;
        this.isLoaded = isLoaded;
    }

    load(amount) {
        if (amount <= this.loadCapacity) {
            this.isLoaded = true;
            console.log(`${this.brand} ${this.model} завантажено ${amount} кг`);
        } else {
            console.log(`${this.brand} ${this.model} перевищено вантажопідйомність`);
        }
    }

    unload() {
        this.isLoaded = false;
        console.log(`${this.brand} ${this.model} розвантажено`);
    }
}

// Наслідування: Motorcycle
class Motorcycle extends Vehicle {
    constructor(brand, model, year, mileage, fuelLevel, type) {
        super(brand, model, year, mileage, fuelLevel);
        this.type = type;
    }
}

// Fleet - управління автопарком
class Fleet {
    constructor() {
        this.vehicles = [];
    }

    add(vehicle) {
        this.vehicles.push(vehicle);
        console.log(`${vehicle.brand} ${vehicle.model} додано до автопарку`);
    }

    remove(vehicle) {
        this.vehicles = this.vehicles.filter(v => v !== vehicle);
        console.log(`${vehicle.brand} ${vehicle.model} видалено з автопарку`);
    }

    getStats() {
        const totalMileage = this.vehicles.reduce((sum, v) => sum + v.mileage, 0);
        const avgMileage = (this.vehicles.length ? totalMileage / this.vehicles.length : 0).toFixed(2);
        console.log(`В автопарку ${this.vehicles.length} транспортних засобів, середній пробіг: ${avgMileage} км`);
    }

    listVehicles() {
        this.vehicles.forEach(v => {
            console.log(`${v.constructor.name}: ${v.brand} ${v.model}, ${v.year}, пробіг: ${v.mileage}`);
        });
    }
}

// Приклад використання
const fleet = new Fleet();

const car1 = new Car("Toyota", "Camry", 2020, 20000, 50, 4, "автомат");
const truck1 = new Truck("Volvo", "FH16", 2018, 50000, 120, 20000);
const moto1 = new Motorcycle("Yamaha", "R1", 2021, 5000, 15, "спортивний");

fleet.add(car1);
fleet.add(truck1);
fleet.add(moto1);

fleet.listVehicles();
fleet.getStats();

car1.drive(100);
car1.refuel(20);

truck1.load(15000);
truck1.drive(200);
truck1.unload();

moto1.drive(50);

fleet.getStats();

// Приклад використання статичних методів
console.log("Фільтр по бренду Toyota:", Vehicle.findByBrand(fleet.vehicles, "Toyota"));
console.log("Фільтр по року >= 2020:", Vehicle.filterByYear(fleet.vehicles, 2020));