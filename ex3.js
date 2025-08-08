var Employee = /** @class */ (function () {
    function Employee(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    Employee.prototype.printInfo = function () {
        console.log("Name: ".concat(this.name, ", Company: ").concat(this.company, ", Phone: ").concat(this.phone));
    };
    return Employee;
}());
var employee = new Employee("John Doe", "ABC Company", "123-456-7890");
employee.printInfo();
