


const nodes = {
    start: {
        title: "Sleep",
        content: "Do you want to sleep?",
        yes: "Sleep",
        no: "Stay awake",
        image: "https://example.com/image.jpg",
    },

    Sleep: {
        title: "A weird place",
        content: "you wake up in a town, Do you want to explore the town?",
        yes: "explore",
        no: "Somewhere else"
    },

    "Stay awake": {
        title: "Game over",
        content: "You decided to stay awake."
        
        
    },

    explore: {
        title: "Town",
        content: "You explore the town and find a shop. Do you want to enter the shop?",
        yes: "go inside the shop",
        no: "go to a different building",
    },

    "Somewhere else": {
        title: "Look around",
        content: "You decided to leave the town, and find a cave. Do you want to enter the cave?",
        yes: "go inside the cave",
        no: "go no where"
    },

    "go inside the shop": {
        title: "Shop",
        content: " you enter the shop and see the shop keeper. He asks if you want to buy an item. you also have the choice to steal it. Buy or steal?",
        yes: "buy",
        no: "steal"
    },

    "go inside the cave": {
        title: "Cave",
        content: "You enter the cave and find a crowbar. you have a strange feeling like you should get the crowbar. Do you want to take the crowbar?",
        yes: "take the crowbar",
        no: "leave the crowbar"
    },
        "go to a different building": {
        title: "Different building",
        content: "You decided to go to a different building, and find a library. Do you want to enter the library?",
        yes: "go inside the library",
        no: " Wake up",
        },

        "go no where": {
        title: "Game over",
        content: "You decided to wake up because the dream wasn't to exciting and you got bored."
        },

        "Wake up":{
        title: "Game over",
        content: "You decided to wake up because the dream wasn't to exciting and you got bored."
        },

        "buy": {
        title: "Game over",
        content: "When you try the item, you realize you have no money, and for wasting the shop keeps time, he kills you in a horrifying fashion."

        },
        "steal": {
        title: "Game over",
        content: "When you try to steal the item, the shop keeper catches you and for stealing, he starts beating you to death."
        },

        "go inside the library": {
        title: "Library",
        content: "You enter the library and see a sign that says 'Do not make noise'. Do you want to make noise?",
        yes: "leave before you are notised",
        no: "make a lot of noise",
        },

        "take the crowbar": {
        title: "you got a crowbar",
        content: "you now feel more secure. do you feel ok to go back the town?",
        yes: "go back to the town",
        no: "stay in the cave"
        },

    "leave the crowbar": {
        title: "you left the crowbar",
        content: "you feel the same. do you want to keep going forward",
        yes: "keep going forward",
        no: "stay in the cave"
    },
    
    "leave before you are notised": {
        title: "Not notised",
        content: "You decided to leave before you are notised, and make it out of the town and into a open field, but you see something in the distance. do you want to check it out?",
        yes: "check it out",
        no: "keep walking"
    },

    "make a lot of noise": {
        title: "Game over",
        content: "You decided to make alot of noise, alerting everyone in the villiage and they come into the library and tear your mouth off to make sure you stay silent from now on."
    },

    "check it out": {
        title: "A monster",
        content: "You check it out and find a villiger, he looks at you, and then you look at him, after a while he charges at you with a ?",
        yes: "fight the monster",
        no: "run away"
    },

    "keep walking": {
        title: "kept walking",
        content: "You decided to keep walking and found a river, its filled with a weird substance, you put it in a bottle, you want to test it out, do you want to test it out on a tree or a living animal. Yes = tree, no = animal",
        yes: "test it on a tree",
        no: "test it on an animal"
    },
    
    "stay in the cave": {
        title: "Stayed in the cave",
        content: "You decided to stay in the cave and explore, you see a stange object at the end of the tunnel, shaped like one of the viligers, you have a strange feeling that if you dont fight youll die, do you want to fight.",
        yes: "fight the object",
        no: "Run"
    },

    "go back to the town": {
        title: "Back to the town",
        content: "You decided to go back to the town, and find a villiger, he looks at you, and then you look at him, after a while he charges at you. Do you want to fight the monster?",
        yes: "fight the monster",
        no: "run out of the town"
    },

    "fight the monster": {
        title: "Fight the monster",
        content: "You decided to fight the monster, and you knock it out, but that alerts the others and you decide to hide in a barrel.",
        yes: "stay in the barrel",
        no: "run out of town"
    },

    "run away": {
        title: "Run away",
        content: "You decided to run away, but you weren't fast enough to get away in one piece, while running the monster took a bite out of your arm and its gone do you want to stop the bleeding",
        yes: "stop the bleeding",
        no: "keep running"
    },

    "test it on a tree": {
        title: "Tested it on a tree",
        content: "You decided to test it on a tree, you watch the tree get melted, and you have enough for three more spashes, do you want to store the substance",
        yes: "store the substance",
        no: "throw it away"
    },

    "test it on an animal": {
        title: "Tested it on an animal, Game over",
        content: "You decided to test it on an animal, you tested it on a pig, as you watch it mutate into one of the villigers from the town, it kills you on sight",
    },

    "store the substance": {
        title: "Stored the substance",
        content: "You decided to store the substance, you put it in your bag and keep walking, you see a villiger in the distance, do you want to throw the substance at him?",
        yes: "throw the substance",
        no: "sneek around him"
    },

    "throw the substance": {
        title: "Threw the substance, Game over",
        content: "You decided to throw the substance at the villiger, you hit him and you both stand their for a good minute while it does nothing, then he drowns you in a near by river.",
        
    },
    "sneek around him": {
        title: "Snuk around him",
        content: "You decided to sneek around him, you make it past him and find a house, do you want to enter the house?",
        yes: "go inside the house",
        no: "keep walking"
    },
    "go inside the house": {
        title: "House",
        content: "You enter the house and look around you can check the run or the drawers and cabinets, do you want to check the rug.",
        yes: "check the rug",
        no: "check the drawers and cabinets"
    },

    "check the rug": {
        title: "Checked the rug",
        content: "You decided to check the rug, you lift it up and find a trap door, do you want to open the trap door?",
        yes: "open the trap door",
        no: "leave it alone"
    },

    "check the drawers and cabinets": {
        title: "Checked the drawers and cabinets",
        content: "you check the drawers and cabinets, you find nothing but a bell that you can ring, do you want to ring the bell?",
        yes: "ring the bell",
        no: "leave the bell alone"

    },
    "open the trap door": {
        title: "Trap door",
        content: "You decided to open the trap door, you open it and find a basement, you go down and find a weird object, its beyond your understanding but you see a sign that says destroy it with the substance or turn it off with the lever in the corner.",
        yes: "destroy it with the substance",
        no: "turn it off with the lever in the corner"
    },

    "leave it alone": {
        title: "Left it alone",
        content: "You decided to leave the trap door alone, you keep looking around and find a bell that you can ring, do you want to ring the bell?",
        yes: "ring the bell",
        no: "leave the bell alone"
    },

    "ring the bell": {
        title: "Rang the bell, Game over",
    content: "You decided to ring the bell, after you rung the bell the villigers start to rush towards you and they all start beating you to death.",
    },
    
    "destroy it with the substance": {
        title: "ending 1, substance ending",
        content: "You decided to destroy it with the substance, you pour the substance on the object and it melts, after you come outside the trap door you notice that all the villigers are gone and you see a boat at the shore, you get on and escape this strange place."
    },

    "turn it off with the lever in the corner": {
        title: "ending 2, lever ending",
        content: "You decided to turn it off with the lever, the machine shuts down and with causion you walk out of the house to see that the villigers have calmed down and are no longer hostile, now you live with them for the rest of your life."
    },

    "stay in the barrel": {
        title: "Stayed in the barrel",
        content: "You decided to stay in the barrel, you stay there for the next couple of hours but you see a compartment underneath the barrel, do you want to enter?",
        yes: "enter the compartment",
        no: "stay in the barrel"
    },

    "enter the compartment": {
        title: "Compartment",
        content: "You decided to enter the compartment, you open it and find a secret passage, you go through it and find a way out of the town, you escape and find a new life in a different city.",
        yes: " go to the new city",
        no: "go back to the barrel"
    },

    "go back to the barrel": {
        title: "Go back to the barrel, Game over",
        content: "You decided to go back to the barrel, you go back and stay there for the rest of your life, you never get out and eventually die and rot inside."
    },

    "stop the bleeding": {
        title: "Stopped the bleeding, game over",
        content: "You decided to stop the bleeding, you try to stop the bleeding but in the process you are noticed and are killed by a pitchfork to the head thrown like a javlin."
    },

    "keep running": {
        title: "Kept running, game over",
        content: "You decided to keep running, when you do you slowly start to lose blood and eventually you pass out and die of blood loss."
    },

    "fight the object": {
        title: "Fight the object, game over",
        content: "You decided to fight the object, you try to fight it but, as you hit it, it does nothing, but then you hear a count down as you turn around, the next secod you are blown to smitherins and a puddle of blood in spatered across the feild.",
    },

    "Run": { 
        title: "Run",
        content: "You decided to run, you run out of the cave with the crowbar in hand and you make it to the village, you have a feeling that you can finally fight back, do you want to kill all who have wronged you.",
        yes: "kill",
        no: "spare"
    },

    "kill": {
        title: "Kill all the villigers, ending 3",
        content: "You decided to kill, and after a few hours you win but are all alone and witht his sensation you start hunting anything insight just like what the villigers were doing.",
    },
    
    "spare": {
        title: "Spare the villigers, ending 4",
        content: "You decided to spare the villigers, you spare them as nothing changes and they still kill you, Your dumb."
    },

    "keep going forward": {
        title: "Keep going forward, game over",
        content: "You decided to keep going forward, you walk for hours and eventually run into a villiger, with no weapon to protect your self you cant fight back and win, in the end you are killed."
    },

    "leave the bell alone": {
        title: "Leave the bell alone, game over",
        content: "You decided to leave the bell alone, you leave the bell and think, do you want to check under the rug.",
        yes: "check the rug",
        no: "ring the bell"

    },

    "throw it away": {
        title: "Throw it away, game over",
        content: "You decided to throw it away, you throw the substance away into the river, turning the river black, while walking away you become slower and slower and eventually you get pulled into the river like a black hole and never escape."
    },

    "go to the new city": {
        title: "Go to the new city, ending 5",
        content: "You decided to go to the new city, you travel for days and as soon as you make it there, you collapse from exhaustion, adn when you wake up you are back at the beginning of this dream."
    },

    "run out of town": {
        title: "Run out of town, game over",
        content: "You decided to run out of the town, you run as fast as you can but you aren't fast enough and you are caught and killed by the villigers."
    },

    "run out of the town": {
        title: "Run out of the town, game over",
        content: "You decided to run out of the town, you run as fast as you can but you aren't fast enough and you are caught and killed by the villigers."
    },
};


let currentNode = "start";

// ----- CACHE DOM ELEMENTS (IMPORTANT) -----
const titleEl = document.getElementById("title");
const contentEl = document.getElementById("content");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const restartBtn = document.getElementById("restartBtn");
// ----- LOAD NODE -----


function loadNode(nodeKey) {
    const node = nodes[nodeKey];
    currentNode = nodeKey;

    titleEl.textContent = node.title;
    contentEl.textContent = node.content;

// ✅ IMAGE HANDLING
    if (node.image) {
        imageEl.src = node.image;
        imageEl.style.display = "block";
    } else {
        imageEl.style.display = "none";
    }

    

yesBtn.style.display = node.yes ? "inline-block" : "none";
noBtn.style.display = node.no ? "inline-block" : "none";


let imageEl = document.getElementById("sceneImage");

// Set image from a URL


// ✅ change button labels to match choice text
if (node.yes) {
    yesBtn.textContent = node.yes;
}

if (node.no) {
    noBtn.textContent = node.no;
}
}

// ----- BUTTON HANDLERS -----

yesBtn.addEventListener("click", () => {
    const next = nodes[currentNode].yes;
    if (next && nodes[next]) {
        loadNode(next);
    }
});

noBtn.addEventListener("click", () => {
    const next = nodes[currentNode].no;
    if (next && nodes[next]) {
        loadNode(next);
    }
});

// ✅ RESTART BUTTON
restartBtn.addEventListener("click", () => {
    loadNode("start"); // go back to beginning
});


// ✅ START GAME
loadNode(currentNode);
