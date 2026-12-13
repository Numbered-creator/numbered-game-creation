function changeToLightTheme() {
  document.getElementById("1to10").style.backgroundColor = "powderblue";
  document.getElementById("guessSuggestions1").style.color = "black";
  document.getElementById("1to10btn").style.color = "black";
  document.getElementById("1to100").style.backgroundColor = "powderblue";
  document.getElementById("guessSuggestions2").style.color = "black";
  document.getElementById("1to100btn").style.color = "black";
  document.getElementById("1to1000").style.backgroundColor = "powderblue";
  document.getElementById("guessSuggestions3").style.color = "black";
  document.getElementById("1to1000btn").style.color = "black";
  document.getElementById("theMain").style.backgroundColor = "lightblue";
  document.getElementById("darkMode1").style.color = "black";
  document.getElementById("darkMode2").style.color = "black";
  document.getElementById("intro").style.backgroundColor = "powderblue";
  document.getElementById("intro").style.color = "black";
  document.getElementById("settings").style.backgroundColor = "powderblue";
  document.getElementById("settings").style.color = "black";
  document.getElementById("daily").style.backgroundColor = "powderblue";
  document.getElementById("guessSuggestions4").style.color = "black";
  document.getElementById("dailybtn").style.color = "black";
}

function changetoDarkTheme() {
  document.getElementById("1to10").style.backgroundColor = "#0A192F";
  document.getElementById("1to10btn").style.color = "white";
  document.getElementById("guessSuggestions1").style.color = "white";
  document.getElementById("1to100").style.backgroundColor = "#0A192F";
  document.getElementById("1to100btn").style.color = "white";
  document.getElementById("guessSuggestions2").style.color = "white";
  document.getElementById("1to1000").style.backgroundColor = "#0A192F";
  document.getElementById("1to1000btn").style.color = "white";
  document.getElementById("guessSuggestions3").style.color = "white";
  document.getElementById("theMain").style.backgroundColor = "#0A192F";
  document.getElementById("darkMode1").style.color = "white";
  document.getElementById("darkMode2").style.color = "white";
  document.getElementById("intro").style.backgroundColor = "#0A192F";
  document.getElementById("intro").style.color = "white";
  document.getElementById("settings").style.backgroundColor = "#0A192F";
  document.getElementById("settings").style.color = "white";
  document.getElementById("daily").style.backgroundColor = "#0A192F";
  document.getElementById("guessSuggestions4").style.color = "white";
  document.getElementById("dailybtn").style.color = "white";

}
function onetotenunHide() {
  document.getElementById("1to10").style.display = "block";
  document.getElementById("1to100").style.display = "none";
  document.getElementById("1to1000").style.display = "none";
  document.getElementById("daily").style.display = "none";

}
let min = 1;
let max = 9;
let attempt = 0;
let randomNum = Number(Math.random() * (max - min + 1) + min);
let randomNumRounded = Math.round(randomNum);
function enter1to10() {
  let rawUser = document.getElementById("theMargin1").value;
  let user = Number(document.getElementById("theMargin1").value);
  if (rawUser === "") {
    document.getElementById("guessSuggestions1").textContent = "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";

  }
  else if (randomNumRounded == user) {
    if (attempt >= 4) {
      document.getElementById("guessSuggestions1").textContent = "Too many attempts. If you would like to play again, click the reset button.";
    } else {

      attempt += 1;
      document.getElementById("guessSuggestions1").textContent = "Spot On! Attempts: " + attempt;
    }
  } else if (randomNumRounded > user) {
    attempt += 1;
    if (attempt >= 4) {
      document.getElementById("guessSuggestions1").textContent = "Too many attempts. If you would like to play again, please click the reset button."
    } else {
      document.getElementById("guessSuggestions1").textContent = "Higher! Attempt has been added. Attempts: " + attempt;
    }
  } else if (randomNumRounded < user) {
    if (attempt >= 4) {
      document.getElementById("guessSuggestions1").textContent = "Too many attempts. If you would like to play again, please click the reset button."
    } else {
      attempt += 1;
      document.getElementById("guessSuggestions1").textContent = "Lower! Attempt has been added. Attempts: " + attempt;
    }

  }
}
function onetoonehundredunHide() {
  document.getElementById("1to10").style.display = "none";
  document.getElementById("1to100").style.display = "block";
  document.getElementById("1to1000").style.display = "none";
  document.getElementById("daily").style.display = "none";

}
let min2 = 1;
let max2 = 99;
let attempt2 = 0;
let randomNum2 = Number(Math.random() * (max2 - min2 + 1) + min2);
let randomNumRounded2 = Math.round(randomNum2);

function enter1to100() {
  let rawUser2 = document.getElementById("theMargin2").value;
  let user2 = Number(document.getElementById("theMargin2").value);
  if (rawUser2 === "") {
    document.getElementById("guessSuggestions2").textContent = "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";

  } else if (randomNumRounded2 == user2) {
    if (attempt2 >= 7) {
      document.getElementById("guessSuggestions2").textContent = "Too many attempts. If you would like to play again, click the reset button.";
    } else {

      attempt2 += 1;
      document.getElementById("guessSuggestions2").textContent = "Spot On! Attempts: " + attempt2;
    }
  } else if (randomNumRounded2 > user2) {
    if (attempt2 >= 7) {
      document.getElementById("guessSuggestions2").textContent = "Too many attempts. If you would like to play again, click the reset button.";
    } else {
      attempt2 += 1;
      document.getElementById("guessSuggestions2").textContent = "Higher! Attempt has been added. Attempts: " + attempt2;
    }
  } else if (randomNumRounded2 < user2) {
    if (attempt2 >= 7) {
      document.getElementById("guessSuggestions2").textContent = "Too many attempts. If you would like to play again, click the reset button.";
    } else {
      attempt2 += 1;
      document.getElementById("guessSuggestions2").textContent = "Lower! Attempt has been added. Attempts: " + attempt2;
    }

  }
}
function onetoonethousandunHide() {
  document.getElementById("1to10").style.display = "none";
  document.getElementById("1to100").style.display = "none";
  document.getElementById("1to1000").style.display = "block";
  document.getElementById("daily").style.display = "none";

}
let min3 = 1;
let max3 = 999;
let attempt3 = 0;
let randomNum3 = Number(Math.random() * (max3 - min3 + 1) + min3);
let randomNumRounded3 = Math.round(randomNum3);
function enter1to1000() {
  let user3 = Number(document.getElementById("theMargin3").value);
  let rawUser3 = document.getElementById("theMargin3").value;
  if (rawUser3 === "") {
    document.getElementById("guessSuggestions3").textContent = "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";


  } else if (randomNumRounded3 == user3) {
    if (attempt3 >= 10) {
      document.getElementById("guessSuggestions3").textContent = "Too many attempts. If you would like to play again, click the reset button.";
    } else {

      attempt3 += 1;
      document.getElementById("guessSuggestions3").textContent = "Spot On! Attempts: " + attempt3;
    }
  } else if (randomNumRounded3 > user3) {
    if (attempt3 >= 10) {
      document.getElementById("guessSuggestions3").textContent = "Too many attempts. If you would like to play again, click the reset button.";
    } else {
      attempt3 += 1;
      document.getElementById("guessSuggestions3").textContent = "Higher! Attempt has been added. Attempts: " + attempt3;
    }
  } else if (randomNumRounded3 < user3) {
    if (attempt3 >= 10) {
      document.getElementById("guessSuggestions3").textContent = "Too many attempts. If you would like to play again, click the reset button.";
    } else {
      attempt3 += 1;
      document.getElementById("guessSuggestions3").textContent = "Lower! Attempt has been added. Attempts: " + attempt3;
    }
  }
}
function resetAll() {
  document.getElementById("guessSuggestions1").textContent = "Guess suggestions will appear here; type to enter your guess.";
  document.getElementById("theMargin1").value = "";
  user = 0;
  attempt = 0;
  randomNum = Number(Math.random() * (max - min + 1) + min);
  randomNumRounded = Math.round(randomNum);
  document.getElementById("guessSuggestions2").textContent = "Guess suggestions will appear here; type to enter your guess.";
  document.getElementById("theMargin2").value = "";
  user2 = 0;
  attempt2 = 0;
  randomNum2 = Number(Math.random() * (max2 - min2 + 1) + min2);
  randomNumRounded2 = Math.round(randomNum2);
  document.getElementById("guessSuggestions3").textContent = "Guess suggestions will appear here; type to enter your guess.";
  document.getElementById("theMargin3").value = "";
  user3 = 0;
  attempt3 = 0;
  randomNum3 = Number(Math.random() * (max3 - min3 + 1) + min3);
  randomNumRounded3 = Math.round(randomNum3);
}
function showSettings() {
  document.getElementById("settings").style.display = "block";
}
function hideSettings() {
  document.getElementById("settings").style.display = "none";

}
function showHint() {
  document.getElementById("userTip").style.visibility = "visible";
}
function hideHint() {
  document.getElementById("userTip").style.visibility = "hidden";
}
function dailyunHide() {
  document.getElementById("daily").style.display = "block";
  document.getElementById("1to10").style.display = "none";
  document.getElementById("1to100").style.display = "none";
  document.getElementById("1to1000").style.display = "none";
}
let attempts = 0;
function enterDaily() {
  let rawUser4 = document.getElementById("theMargin4").value;
  let user4 = Number(document.getElementById("theMargin4").value);
  let date = new Date();
  let day = date.getDay();
  let randomNumToday = 25;

  if (day === 0) {
    if (rawUser4 === "") {
      document.getElementById("guessSuggestions4").textContent =
        "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";
    } else if (user4 > randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Lower! Attempt has been added. Attempts: " + attempts;
    } else if (user4 < randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Higher! Attempt has been added. Attempts: " + attempts;
    } else if (user4 === randomNumToday) {
      attempts++;
      document.getElementById("guessSuggestions4").textContent =
        "Spot On! Attempts: " + attempts;
    }
  } else if (day === 1) {
    randomNumToday += 53;
    if (rawUser4 === "") {
      document.getElementById("guessSuggestions4").textContent =
        "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";
    } else if (user4 > randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Lower! Attempt has been added. Attempts: " + attempts;
    } else if (user4 < randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Higher! Attempt has been added. Attempts: " + attempts;
    } else if (user4 === randomNumToday) {
      attempts++;
      document.getElementById("guessSuggestions4").textContent =
        "Spot On! Attempts: " + attempts;
    }
  } else if (day === 2) {
    randomNumToday += 100;
    if (rawUser4 === "") {
      document.getElementById("guessSuggestions4").textContent =
        "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";
    } else if (user4 > randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Lower! Attempt has been added. Attempts: " + attempts;
    } else if (user4 < randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Higher! Attempt has been added. Attempts: " + attempts;
    } else if (user4 === randomNumToday) {
      attempts++;
      document.getElementById("guessSuggestions4").textContent =
        "Spot On! Attempts: " + attempts;
    }
  } else if (day === 3) {
    randomNumToday -= 50;
    if (rawUser4 === "") {
      document.getElementById("guessSuggestions4").textContent =
        "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";
    } else if (user4 > randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Lower! Attempt has been added. Attempts: " + attempts;
    } else if (user4 < randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Higher! Attempt has been added. Attempts: " + attempts;
    } else if (user4 === randomNumToday) {
      attempts++;
      document.getElementById("guessSuggestions4").textContent =
        "Spot On! Attempts: " + attempts;
    }
  } else if (day === 4) {
    randomNumToday += 263;
    if (rawUser4 === "") {
      document.getElementById("guessSuggestions4").textContent =
        "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";
    } else if (user4 > randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Lower! Attempt has been added. Attempts: " + attempts;
    } else if (user4 < randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Higher! Attempt has been added. Attempts: " + attempts;
    } else if (user4 === randomNumToday) {
      attempts++;
      document.getElementById("guessSuggestions4").textContent =
        "Spot On! Attempts: " + attempts;
    }
  } else if (day === 5) {
    randomNumToday -= 200;
    if (rawUser4 === "") {
      document.getElementById("guessSuggestions4").textContent =
        "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";
    } else if (user4 > randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Lower! Attempt has been added. Attempts: " + attempts;
    } else if (user4 < randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Higher! Attempt has been added. Attempts: " + attempts;
    } else if (user4 === randomNumToday) {
      attempts++;
      document.getElementById("guessSuggestions4").textContent =
        "Spot On! Attempts: " + attempts;
    }
  } else if (day === 6) {
    randomNumToday += 123;
    if (rawUser4 === "") {
      document.getElementById("guessSuggestions4").textContent =
        "Enter something first. If you accidentally clicked this in the middle of a game, this will not affect your attempt count. ";
    } else if (user4 > randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Lower! Attempt has been added. Attempts: " + attempts;
    } else if (user4 < randomNumToday) {
      attempts += 1;
      document.getElementById("guessSuggestions4").textContent =
        "Higher! Attempt has been added. Attempts: " + attempts;
    } else if (user4 === randomNumToday) {
      attempts++;
      document.getElementById("guessSuggestions4").textContent =
        "Spot On! Attempts: " + attempts;
    }
  }
}
console.log("Thanks for playing Guess the Number!");