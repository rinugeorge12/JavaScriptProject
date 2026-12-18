class Employee {
  constructor(name, employeeId) {
    this.name = name;
    this.employeeId = employeeId;
  }

  employeeDetails() {
    console.log("Employee Name:", this.name);
    console.log("Employee ID:", this.employeeId);
  }
}

class Developer extends Employee {
  writeCode() {
    console.log("Writing JS code");
  }
}

class Tester extends Employee {
  testCode() {
    console.log("Executing test code");
  }
}

class Designer extends Employee {
  designUI() {
    console.log("Designing UI");
  }
}

const developer = new Developer("Iza", 12145);
developer.writeCode();
developer.employeeDetails();

const tester = new Tester("Serah", 456454);
tester.testCode();
tester.employeeDetails();

const designer = new Designer("Liz", 68484);
designer.designUI();
designer.employeeDetails();