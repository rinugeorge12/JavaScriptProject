//Arrow Function
let greet = () => {
    console.log("Hello JavaScript");
}
greet();

let addition = () => {
    let a = 10;
    if(a % 2 == 0){
        console.log("Even");
    }
    else{
        console.log("Odd");
    }
}
addition();

//call back function

function greet1(name){
    console.log("Hello", name);
}

function display(callback){
    callback("manu");
}
display(greet1);

//parameterized function

function add(a, b){
    console.log(a + b);
}

add(2,3);

//Default parameters

function student(studentName = "Jessica"){
    console.log("Hello", studentName);
}
student();
student("Iza");

//multiple parameters

function studentDetails(name, age, course){
    console.log(name);
    console.log(age);
    console.log(course);
}
studentDetails("Jessica", 25, "Playwright");
