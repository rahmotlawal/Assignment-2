const user1 = {
    name: "Rahmot",
    balance: 500,
    currency: "USD",
    type: "savings"
}

const user2 = {
    name: "Goodness",
    balance: 4000,
    currency: "USD",
    type: "checking"
}

const user3 = {
    name: "Flourish",
    balance: 300,
    currency: "NGN",
    type: "spending"
}

const user4 = {
    name: "Desire",
    balance: 100,
    currency: "USD",
    type: "checking"
}

const depositA = 1500;
const depositB = 500;
const withdrawal = 1000;


// deposit money into first account
user1.balance += depositA;
console.log(user1.balance);

// deposit money into second account
user3.balance += depositB;
console.log(user3.balance);

// withdrawal money from the thrird account
if(user2.balance >= withdrawal) {
    console.log(user2.balance-=withdrawal)
} else {
    console.log("insufficient funds for withdrawal")
}
