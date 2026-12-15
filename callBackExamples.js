function login(callback){
    setTimeout(() => {
        console.log("Login Successful");
        callback();
    }, 2000);
}
function dasboard(){
    console.log("Welcome Dashboard");
}

login(dasboard);