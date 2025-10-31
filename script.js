// 🎯 Simple High-Low Number Guessing Game (Fixed)

function playHighLowGame() {
  alert("🎮 Welcome to the High-Low Game!")
  alert("🤡 I'd ask if you want to play, but as you can see, you don't have a choice! Muahahaha! 🤡");
  alert("I'm thinking of a number between 1 and 100.");

  let playAgain = true;

  while (playAgain) {
    const target = Math.floor(Math.random() * 100) + 1;
    const guesses = [];
    let input;

    while (true) {
      input = prompt("Enter a number (1–100):");
      if (input === null) break; // break allows user to cancel

      const guess = Number(input.trim()); // .trim will cut out extra space from user input " 42 " > output "42"
      if (!Number.isInteger(guess) || guess < 1 || guess > 100) { // checks that user inputs whole number and input is between 1 & 100
        alert("❌ Let's try that again. Please enter a whole number between 1 & 100."); // alerts user if unput falls outside of scope
        continue;
      }

      guesses.push(guess); // keeps count of number of guesses

      if (guess === target) {
        alert(`✅ Correct! The number was ${target}. You guessed it in ${guesses.length} tries. Your guesses: ${guesses.join(", ")}`); // reminds users of the guesses that they made
        break;
      }

      alert(guess < target ? "Too low!" : "Too high!");
    }

    if (input === null) alert(`Game cancelled. The number was ${target}.`);

    playAgain = confirm("Play again?");
  }

  alert("🎉 Thanks for playing!");
}

playHighLowGame();