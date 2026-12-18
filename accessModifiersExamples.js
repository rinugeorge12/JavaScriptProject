
//DEFAULT ACCESS MODIFIER IS PUBLIC
/* class Employee{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    display(){
        console.log("Name : ", this.name);
        console.log("Age : ", this.age);
    }
}

const emp = new Employee("Iza", 30);
emp.display(); */


//Private Access Modifier

class Login{
    #password;
    constructor(username, password){
        this.username = username;
        this.#password = password;
    }
    validatePassword(inputPassword){
        if(this.#password === inputPassword){
            console.log("Log in successful");
        }
        else{
            console.log("Invalid password");
        }
    }
}

const login = new Login("Iza", "98dded");
login.validatePassword("98dded");
login.validatePassword("dsd874");
//console.log(login.#password);


//PROTECTED ACCESS MODIFIER

/* class Employees{
    constructor(name){
        this._id = 123;
        this.name = name;
    }
    displayId(){
        console.log("ID : " + this._id);
    }
}

class Tester extends Employees{
    showEmployeeDetails(){
       console.log("Employee Name : " + this.name);
       console.log("Employee ID : " + this._id);
    }
}

const tester = new Tester("Iza");
tester.displayId();
tester.showEmployeeDetails();
console.log(tester._id);
 */

//protected
class Employee{

    constructor(name){
        this._id = 123;
        this.name = name;
    }
    displayId(){
        console.log("Display Id : " + this._id);
    }
}
class Tester extends Employee{

    showEmployeeDetails(){
        console.log("Employee name : " + this.name);
        console.log("Employee Id : " + this._id);
    }

}
const t1 = new Tester("chinnu");
t1.displayId();
t1.showEmployeeDetails();
console.log(t1._id);