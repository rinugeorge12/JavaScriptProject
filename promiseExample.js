let promise = new Promise((resolve, reject) => {
    let success = true;

    if(success){
        console.log(resolve("Task completed successfully"));
    }
    else{
        console.log(reject("Task Failed"));
    }
});

//.then  .catch  .finally

let promise1 = new Promise((resolve, reject) => {
    resolve("Login successful")
});  
//to handle succcess
promise1.then((result) => {
    console.log(result)
})
//to handle error
.catch((error) => {
    console.log(error)
})
//will print whether the result is succe or fail
.finally(() => {
    console.log("Process Completed");
})

function getData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data Received")
        }, 2000);
    });
}

async function display(){
    let result = await getData();
    console.log(result);
    console.log("End");
}
display();