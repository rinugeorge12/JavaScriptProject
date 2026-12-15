class Student {

    display(){
        console.log("Hello JavaScript");
    }
}

let student = new Student();
student.display();
let student1 = new Student();
student1.display();


class Employee {
    display(name, rollno){
        console.log(name);
        console.log(rollno);
    }
}

let employee = new Employee();
employee.display("Iza", 12);
let employee1 = new Employee();
employee.display("liz", 11);


class Stud {
    constructor(){
        console.log("Hello JavaScript");
    }
}
let stud = new Stud();
let stud1 = new Stud();


class Emp {
    constructor(name, salary){
        this.name = name;
        this.salary = salary;
    }
    display(){
        console.log("name : ", this.name);
        console.log("salary : ", this.salary);
    }
}
let emp = new Emp("iza", 20000);
let emp1 = new Emp("Liz", 30000);
emp.display();
emp1.display();

class Login {
    constructor(){

    }
    login(username, password){
        console.log(`username : ${username}, password : ${password}`)
    }
}

let login = new Login();
login.login("Iza", "iza123");
let login1 = new Login();
login1.login("liz", "liz5454");
