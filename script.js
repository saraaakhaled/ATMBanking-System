let userPIN = "1234";
let currentBalance = 1000;
let selectedOperation;
let transactionAmount;
let pinAttempts = 0;
let enteredPIN;

console.log("===== ATM Banking System =====");

while (pinAttempts < 3) {

    enteredPIN = prompt("Enter your 4-digit PIN:");

    if (enteredPIN === userPIN) {

        console.log("Welcome!");

        selectedOperation = prompt(
            "Choose an operation:\n" +
            "1. Withdraw\n" +
            "2. Deposit\n" +
            "3. Check Balance\n" +
            "4. Change PIN"
        );

        if (selectedOperation === "1") {

            transactionAmount = Number(prompt("Enter amount to withdraw:"));

            if (transactionAmount > 0 && transactionAmount <= currentBalance) {

                currentBalance -= transactionAmount;

                console.log("Withdrawal Successful!");
                console.log("Current Balance: " + currentBalance);

            } else {

                console.log("Invalid amount or insufficient balance!");

            }

        } else if (selectedOperation === "2") {

            transactionAmount = Number(prompt("Enter amount to deposit:"));

            if (transactionAmount > 0) {

                currentBalance += transactionAmount;

                console.log("Deposit Successful!");
                console.log("Current Balance: " + currentBalance);

            } else {

                console.log("Deposit amount must be greater than zero!");

            }

        } else if (selectedOperation === "3") {

            console.log("Current Balance: " + currentBalance);

        } else if (selectedOperation === "4") {

            let newPIN = prompt("Enter your new 4-digit PIN:");

            if (/^\d{4}$/.test(newPIN)) {

                userPIN = newPIN;

                console.log("PIN changed successfully!");

            } else {

                console.log("PIN must contain exactly 4 digits!");

            }

        } else {

            console.log("Invalid operation!");

        }

        break;

    } else {

        pinAttempts++;
        console.log("Incorrect PIN!");

    }
}

if (pinAttempts === 3) {

    console.log("Account Locked!");

}