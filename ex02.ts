class student {
    id: number;
    name: string;
    email: string;

    constructor(id: number, name: string, email: string) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
}
let student1 = new student(1, "Nguyễn Văn A", "a@gmail.com");
let student2 = new student(2, "Nguyễn Văn B", "b@gmail.com");
let student3 = new student(3, "Nguyễn Văn C", "c@gmail.com");
let student4 = new student(4, "Nguyễn Văn D", "d@gmail.com");
let student5 = new student(5, "Nguyễn Văn E", "e@gmail.com");
let students = [student1, student2, student3, student4, student5];
for (let i = 0; i < students.length; i++) {
    console.log(`Student ${i + 1}: ID - ${students[i].id}, Name - ${students[i].name}, Email - ${students[i].email}`);
}