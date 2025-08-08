var Vehicle = /** @class */ (function () {
    function Vehicle(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    return Vehicle;
}());
var vehicle1 = new Vehicle("Toyota", 2020, "Toyota Motor");
var vehicle2 = new Vehicle("Honda", 2022, "Honda Motor");
console.log("Vehicle 1: Name - ".concat(vehicle1.name, ", Year - ").concat(vehicle1.year, ", Company - ").concat(vehicle1.company));
console.log("Vehicle 2: Name - ".concat(vehicle2.name, ", Year - ").concat(vehicle2.year, ", Company - ").concat(vehicle2.company));
