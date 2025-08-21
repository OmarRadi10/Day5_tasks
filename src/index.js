const readline = require("readline");
const math = require("../lib/math");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//===========================================================================================
function hr(title) {
  console.log("\n----- " + title + " -----");
}
//===========================================================================================
hr("Task1 (calculatorApp)");

function calculatorApp() {
  hr("Calculator");

  rl.question("Enter your calculation (ex. 2 + 3 - 1 * 4): ", function (exp) {
    let clean = exp.split(" ").join("");
    const allowed = "0123456789+-*/().";
    let valid = true;

    for (let i = 0; i < clean.length; i++) {
      if (allowed.indexOf(clean[i]) === -1) {
        valid = false;
        break;
      }
    }

    if (!valid) {
      console.log("Invalid input! Only numbers and + - * / ( ) allowed.");
      return calculatorApp();
    }

    try {
      let result = new Function("return " + clean)();
      hr("Result");
      console.log(exp + " = " + result);
    } catch (e) {
      console.log("Error in calculation: " + e.message);
    }

    guessGame();
  });
}

//===========================================================================================
// Task 2 (Guess Game)
//===========================================================================================
hr("Task2 (guessGame)");

function guessGame() {
  hr("Guess Game");

  const randomNum = math.randomTo50();
  let mohawla = 5;

  function askGuess() {
    if (mohawla === 0) {
      console.log(`You lost the game \nThe number was ${randomNum}`);
      return userInfo();
    }

    rl.question(
      `Guess a number (0-50), attempts left ${mohawla}: `,
      function (answer) {
        const guess = parseInt(answer);

        if (guess === randomNum) {
          console.log("You won the game ");
          return userInfo();
        } else {
          console.log("Try again ");
          mohawla--;
          askGuess();
        }
      }
    );
  }

  askGuess();
}

//===========================================================================================
// Task 3 (User Info)
//===========================================================================================
hr("Task3 (userInfo)");

function userInfo() {
  hr("User Info");

  rl.question("What is your name? ", function (esm) {
    rl.question("What is your age? ", function (senInput) {
      const sen = parseInt(senInput);

      if (isNaN(sen) || sen < 10) {
        console.log("Invalid age");
        rl.close();
        return;
      }

      rl.question(
        "What is your favorite programming language? ",
        function (fav) {
          hr("Summary");
          console.log(`Name: ${esm || "(no name)"}`);
          console.log(`Age: ${sen}`);
          console.log(`Favorite language: ${fav || "(not specified)"}`);
          console.log("----------------\n");
          rl.close();
        }
      );
    });
  });
}

//===========================================================================================
// Start Program
//===========================================================================================
calculatorApp();

//==============================================================================================================

// 1. Import the math module
// and use it in the application

// TASK 1:
// Make simple calculator app that asks the user for operation to make
// The application will parse the given operation and call the appropriate function
// from the math module.
// The application will then print the result to the console.
// The application will then ask the user if they want to continue.
// If the user wants to continue, the application will repeat the process.
// If the user does not want to continue, the application will exit.

// TASK 2 (Bouns 50 points):
// Make a guessing game that asks the user to guess a number between 0 and 50.
// The application will generate a random number between 0 and 50 using the randomTo50 function.
// The application will then ask the user to guess the number.
// The user has 5 attempts to guess the number. if the attempt is wrong, the application will print "Try again " to the console.
// If the user does not guess the number correctly 5 times, the application will print "You lost the game!! try again " to the console.
// If the user guesses the number correctly, the application will print "You won the game!! congrats " to the console.

// TASK 3 (Bouns 50 points):
// Make a function that ask the user the following questions:
// 1. What is your name?
// 2. What is your age? (if age is not a number or is less than 10, the application will print "Invalid age" and end the program)
// 3. What is the Favorite programming language
// Then after the user answers all the questions, the application will print the following.
// console.log("\n--- Summary ---");
// console.log(`Name: ${name || "(no name)"}`);
// console.log(`Age: ${age}`);
// console.log(`Favorite language: ${fav || "(not specified)"}`);
// console.log("----------------\n");
