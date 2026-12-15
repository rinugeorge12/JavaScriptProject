//JavaScript program to process the test results of multiple learners.
const learners = [
    { name: "Anu", marks: 75 },
    { name: "Rahul", marks: 42 },
    { name: "Meena", marks: 68 },
    { name: "Arun", marks: 35 }
];

function calculateResult(marks){
    if(marks >= 50){
        return "Pass";
    }
    else{
        return "Fail";
    }
}

const displayResult = (name, result) => {
    console.log(name + " - " + result);
}

for(let obj of learners) {
   displayResult(obj.name, calculateResult(obj.marks));
}
