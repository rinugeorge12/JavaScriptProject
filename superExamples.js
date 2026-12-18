/* class Employee{
    constructor(name, salary){
        this.name = name;
        this.salary = salary;
    }
    displayEmployee() {
    console.log("Employee Name:", this.name);
    console.log("Employee Salary:", this.salary);
  }
}
class Tester extends Employee{
    constructor(name, salary, tool){
        super(name, salary)
        this.tool = tool;
    }
    displayTester(){
        console.log("Testing Tool:", this.tool);
    }
}

const tester = new Tester("iza", 20000, "Playwright");
tester.displayEmployee();
tester.displayTester(); */



class Login{
    loginDetails(){
        console.log("User logged in successfully");
    }
}

class AdminLogin extends Login{
    loginDetails(){
        super.loginDetails();
        console.log("Admin logged in successfully");
    }
}
const adminlogin = new AdminLogin();
adminlogin.loginDetails();