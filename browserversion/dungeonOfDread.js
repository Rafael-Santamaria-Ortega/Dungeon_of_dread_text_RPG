const gameDiv = document.getElementById("game");
const choicesDiv = document.getElementById("choices");

function print(text, clear = false) {
  if (clear) gameDiv.innerHTML = ""; 
  gameDiv.innerHTML += `<p>${text}</p>`;
}

function clearChoices() {
  choicesDiv.innerHTML = "";
}

function waitForEnter(nextFunction) {
  clearChoices();

  const hint = document.createElement("p");
  hint.innerHTML = "<em>(Press Enter to continue)</em>";
  choicesDiv.appendChild(hint);

  document.onkeydown = function (e) {
    if (e.key === "Enter") {
      document.onkeydown = null;
      nextFunction();
    }
  };
}

function intro() {

  const introText = [
    `Welcome to a journey into the world of fantasy. This adventure into the Dungeon of Dread is a DUNGEONS & DRAGONS adventure. Some choices will be simple, some will be sensible, some will be foolhardy, and some will be dangerous! You must make all the decisions. Remember, your choice determines the outcome of your adventure.`,
	`In this adventure, you are a human fighter. As an adult, you stand 6.0'' tall and weigh about 160 pounds. You are smart and have survived many adventures using little more than your wits. You are well schooled in the use of of weapons and are a powerful opponent.
	<br><br>
    You carry a sword and a dagger, and wear a long-sleeved, green tunic over leather breeches. Fine leather boots guard your feet. A long green hunter's cloak protects you from the cold. You carry flasks of oil, a tinder box, a length of rope, and other gear in a leather pouch tied to your belt, and food and water in a sack slung over your shoulder.
	<br><br>
	Good luck adventurer... You will need it.`,
	`You have stopped for the night in a strange forest, tired after a long day's walk. The area seems eerie and strange. There is no moonlight, so the shadows are very black. The air is still and heavy. Even the usual night noises of small birds and animals are missing. Ordinarily, you would have pressed on through the dark woods to the nearest town, but this night you are too tired to take another step.
	<br><br>
	Wrapping your cloak firmly around yourself, you lie down upon a soft bed of moss with your sword close at hand. You are soon fast asleep. You dream that summer breezes ruffle your clothes. A strong breeze tugs at your cloak. You slowly awaken. Breeze? There is no breeze, the night is calm. Your reflexes scream an alarm and you awaken!`,
	`Eyes snapping open, you see a three foot tall halfling (probably a thief) quietly searching your clothes. In one smooth, swift movement, you jump to your feet and grab the unlucky halfling by the scruff of his neck. The halfling's eyes shine in the moonlight and his fear is easy to see
	<br><br>
	'Well, halfling, can you give me one reason why I shouldn't feed you to the crows?'
	<br><br>
	'Oh, please don't do that!', whines the halfling,'I'm just a poor hungry halfling named Laurus. I'm no danger to anyone. Why, I just now escaped a terrible fate. If you spare me and feed me, I'll tell you where to find all the treasure in the world.`,
	`You hesitate, then lower him to the ground, saying, 'I have no need for all the world's riches, but what you say sparks my interest. I will spare your life and feed you if your story interests me enough to pay for my lost sleep. But I warn you, if the tale does not, I will feed you to the crows!`
  ];

  let introIndex = 0;

  gameDiv.innerHTML = "";
  showNextIntroText();

  function showNextIntroText() {
    if (introIndex < introText.length) {
      print(introText[introIndex], true); // clear = true
      introIndex++;
      waitForEnter(showNextIntroText);
    } else {
      print("End of intro.", true);
    }
  };
}

window.onload = function () {
  intro();
};