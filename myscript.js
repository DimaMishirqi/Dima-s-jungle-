// Animal IDs, keyboard letters and sound filenames
const animals = [
    { id: "lioness", key: "l", sound: "Lioness Roar.mp3" },
    { id: "monkey", key: "m", sound: "Monkey.mp3" },
    { id: "elephant", key: "e", sound: "Elephant trumpeting.mp3" },
    { id: "parrot", key: "p", sound: "Parrots Squawking.mp3" },
    { id: "koala", key: "k", sound: "Koala grunt.mp3" },
    { id: "frog", key: "f", sound: "Frog croaking.mp3" },
    { id: "deer", key: "d", sound: "deer roar.mp3" },
    { id: "giraffe", key: "g", sound: "giraffe-growl.mp3" }
];

// Store the currently active sound and animal
let activeSound;
let activeAnimal;
let animalTimer;

// Stop the current animal sound and restore its static image
function stopAnimal() {
    if (activeSound !== undefined) {

        // New material: clearTimeout() cancels this animal's cutoff.
        clearTimeout(animalTimer);
        animalTimer = undefined;

        // New material: pause() pauses audio playback.
        activeSound.pause();

        document.getElementById(activeAnimal.id + "-img").src =
            "images/" + activeAnimal.id + ".png";

        activeSound = undefined;
        activeAnimal = undefined;
    }
}

// Play the selected animal sound and display its animated image
function playAnimal(animal) {
    stopAnimal();

    // New element: Audio() creates an audio object
    // using the specified sound file.
    const sound = new Audio("sounds/" + animal.sound);

    // New element: volume controls audio volume between 0 and 1.
    // The elephant's trumpet is louder than the other recordings.   
    if (animal.id === "elephant") {
        sound.volume = 0.025;
    }

    activeSound = sound;
    activeAnimal = animal;

    // New element: closures allow this function to access
    // the local sound variable after playAnimal() finishes.
    function restoreCard() {
        if (activeSound === sound) {
            stopAnimal();
        }
    }

    // New element: the playing event occurs when audio
    // playback starts.
    sound.addEventListener("playing", function () {
        if (activeSound === sound) {
            document.getElementById(animal.id + "-img").src =
                "images/" + animal.id + ".gif";

            if (animalTimer === undefined) {
                // New material: setTimeout() runs the cutoff after five seconds.
                animalTimer = setTimeout(restoreCard, 5000);
            }
        }
    });

    // New element: the ended event occurs when audio finishes.
    sound.addEventListener("ended", restoreCard);


    // New element: play() starts audio playback.
    // catch() handles playback failures.
    sound.play().catch(restoreCard);
}

// Add click events to all animal cards
for (const animal of animals) {

    // New element: the callback remembers the animal
    // from its own loop iteration.
    document.getElementById(animal.id).addEventListener("click", function () {
        playAnimal(animal);
    });
}

// Play animal sounds using keyboard letters
document.addEventListener("keydown", function (event) {

    // New element: event.key returns the pressed key.
    // toLowerCase() converts it to lowercase.
    const key = event.key.toLowerCase();

    for (const animal of animals) {
        if (key === animal.key) {
            playAnimal(animal);
            return;
        }
    }
});

// Play background music when the page loads
window.addEventListener("load", function () {
    const music = new Audio("sounds/backgroundMusic.mp3");
    music.volume = 0.025;

    // New element: play() starts audio playback.
    music.play();
});