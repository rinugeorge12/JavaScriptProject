class payment{
    makePayment(){
        console.log("Processing general payment");
    }
}

class creditcard extends payment{
    makePayment(){
        console.log("Processing payment with credit card");
    }
}

class UPI extends payment{
      makePayment(){
        console.log("Processing payment with UPI");
    }
}

const creditcard1 = new creditcard();
creditcard1.makePayment();
const upi = new UPI();
upi.makePayment();