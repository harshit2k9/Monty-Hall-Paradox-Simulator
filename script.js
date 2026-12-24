const doors = [];
let state = "PICK";
let pickedDoor;
let revealedDoor;
let switchButton, stayButton, playAgain;
let outcomeP;
let resultsP;
let totalSwitchPlays = 0;
let totalStayPlays = 0;
let totalSwitchWins = 0;
let totalStayWins = 0;

function startOver() {
  for (const door of doors) {
    door.prize = "🐐";
    door.html("");
    door.style("background-color", "#AAA");
  }
  const winner = random(doors);
  winner.prize = "🐘";
  playAgain.hide();
  switchButton.hide();
  stayButton.hide();
  outcomeP.html("");
  state = "PICK";
}

function setup() {
  noCanvas();
  for (let i = 0; i < 3; i++) {
    doors[i] = createDiv("");
    doors[i].parent("#doors");
    doors[i].class("door");
    doors[i].index = i;
    doors[i].mousePressed(pickDoor);
  }
  switchButton = createButton("Switch");
  switchButton.mousePressed(playerSwitch);
  switchButton.hide();
  stayButton = createButton("Stay");
  stayButton.mousePressed(playerStay);
  stayButton.hide();
  playAgain = createButton("Play Again");
  playAgain.mousePressed(startOver);
  playAgain.hide();
  resultsP = createP("");
  outcomeP = createP("");
  startOver();
}

function pickDoor() {
  if (state !== "PICK") return;
  state = "DECIDE";
  this.style("background-color", "#AAF");
  pickedDoor = this;
  reveal();
}

function reveal() {
  const options = doors.filter((door) => door !== pickedDoor && door.prize !== "🐘");
  revealedDoor = random(options);
  revealedDoor.html(revealedDoor.prize);
  switchButton.show();
  stayButton.show();
}

function playerSwitch() {
  if (state !== "DECIDE") return;
  totalSwitchPlays++;
  const newPick = doors.find((door) => door !== pickedDoor && door !== revealedDoor);
  if (!newPick) return;
  pickedDoor = newPick;
  checkWin(true);
}

function playerStay() {
  if (state !== "DECIDE") return;
  totalStayPlays++;
  checkWin(false);
}

function checkWin(didSwitch) {
  state = "RESULT";
  switchButton.hide();
  stayButton.hide();
  for (const door of doors) {
    door.html(door.prize);
    door.style("background-color", "#AAA");
  }

  if (pickedDoor.prize === "🐘") {
    outcomeP.html("You win!");
    pickedDoor.style("background-color", "#AFA");
    if (didSwitch) totalSwitchWins++;
    else totalStayWins++;
  } else {
    outcomeP.html("You lose!");
    pickedDoor.style("background-color", "#FAA");
  }

  const switchRate = totalSwitchPlays
    ? nf((100 * totalSwitchWins) / totalSwitchPlays, 2, 2) + "%"
    : "—";
  const stayRate = totalStayPlays
    ? nf((100 * totalStayWins) / totalStayPlays, 2, 2) + "%"
    : "—";
  resultsP.html(`Total switches: ${totalSwitchPlays}<br>Switch win rate: ${switchRate}<br>Total stays: ${totalStayPlays}<br>Stay win rate: ${stayRate}`);
  playAgain.show();
}
