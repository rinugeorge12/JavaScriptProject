//single level inheritance
//Parent class
class Employee {
    constructor(name, employeeId){
        this.name = name;
        this.employeeId=employeeId;
    }
    login(){
        console.log(this.name, "You have successfully logged in!!");
    }
    employeeDetails(){
        console.log("Employee name :", this.name);
        console.log("Employee ID :", this.employeeId);
    }
}
//Child class
class Developer extends Employee{
    constructor(name, employeeId, technology){
        super(name, employeeId);
        this.technology = technology;
    }
    developerDetails(){
        console.log("Technology :",this.technology);
    }
}

const developer = new Developer("iza", 12487, "JS");
developer.login();
developer.employeeDetails();
developer.developerDetails();