
let students = [
    { name: "John", marks: 85, grade: "A" },
    { name: "David", marks: 72, grade: "B" },
    { name: "Peter", marks: 90, grade: "A+" },
    { name: "Sarah", marks: 65, grade: "C" }
];

console.log("All Students:");

students.forEach((obj) => {
    console.log(obj.name + " - " + obj.marks + " - " + obj.grade);
});

const studentNames = students.map((obj) => {
    return obj.name;
});

console.log("Student Names:");
console.log(studentNames);

const passedStudents = students.filter((obj) => {
    return obj.marks >= 80;
});

console.log("Students who scored 80 or above:");
console.log(passedStudents);