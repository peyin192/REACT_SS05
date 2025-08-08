var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    // getWidth(): number {
    //     return this.width;
    // }
    // setWidth(width: number): void {
    //     this.width = width;
    // }
    // getHeight(): number {
    //     return this.height;
    // }
    // setHeight(height: number): void {
    //     this.height = height;
    // }
    Rectangle.prototype.calculateArea = function () {
        return this.width * this.height;
    };
    Rectangle.prototype.calculatePerimeter = function () {
        return 2 * (this.width + this.height);
    };
    return Rectangle;
}());
var rectangle = new Rectangle(5, 10);
console.log("Width: ".concat(rectangle.getWidth(), ", Height: ").concat(rectangle.getHeight()));
console.log("Area: ".concat(rectangle.calculateArea()));
console.log("Perimeter: ".concat(rectangle.calculatePerimeter()));
