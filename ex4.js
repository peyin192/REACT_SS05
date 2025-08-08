var Vehicle = /** @class */ (function () {
    function Vehicle(name, year, company, id) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    Vehicle.prototype.displayInfo = function () {
        console.log("Name: ".concat(this.name, ", Year: ").concat(this.year, ", Company: ").concat(this.company, ", ID: ").concat(this.id));
    };
    return Vehicle;
}());
var vehicle = new Vehicle("Toyota", 2020, "Toyota", 12345);
vehicle.displayInfo();
