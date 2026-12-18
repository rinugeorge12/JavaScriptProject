//multi level inheritance
//Parent class
class User{
    constructor(name, email){
        this.name = name;
        this.email = email;
    }
    login(){
        console.log(this.name + " Logged into shopping app!!");
    }
    userDetails(){
        console.log("User Name :", this.name);
        console.log("User Email ID :", this.email);
    }
}
//Child class
class Customer extends User{
    placeOrder(product){
        console.log("Order placed!!", product);
    }
}
//Child class
class PremiumCustomer extends Customer{
    applyDiscount(){
        console.log("20% premium discount applied!!");
    }
}

const premiumcustomer = new PremiumCustomer("Iza", "iza@gmail.com");
premiumcustomer.login();
premiumcustomer.userDetails();
premiumcustomer.placeOrder("iPhone 18 Pro");
premiumcustomer.applyDiscount();