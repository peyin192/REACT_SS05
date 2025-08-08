var student = /** @class */ (function () {
    function student(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
    return student;
}());
var student1 = new student(1, "Nguyễn Văn A", "a@gmail.com");
var student2 = new student(2, "Nguyễn Văn B", "b@gmail.com");
var student3 = new student(3, "Nguyễn Văn C", "c@gmail.com");
var student4 = new student(4, "Nguyễn Văn D", "d@gmail.com");
var student5 = new student(5, "Nguyễn Văn E", "e@gmail.com");
var students = [student1, student2, student3, student4, student5];
for (var i = 0; i < students.length; i++) {
    console.log("Student ".concat(i + 1, ": ID - ").concat(students[i].id, ", Name - ").concat(students[i].name, ", Email - ").concat(students[i].email));
}
