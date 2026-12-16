const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
];

// Write your code here

let currentImage = 0;
let timerId;

const image = document.querySelector("#carousel-img");

// Forward button
function moveForward() {
    currentImage++;
    if (currentImage >= images.length) {
        currentImage = 0;
    }
    image.src = images[currentImage];
}

const forwardButton = document.querySelector("#forward-btn");
forwardButton.addEventListener("click", moveForward);

// Backward button
function moveBackward() {
    currentImage--;
    if (currentImage < 0) {
        currentImage = images.length - 1;
    }
    image.src = images[currentImage];
}

const backwardButton = document.querySelector("#backward-btn");
backwardButton.addEventListener("click", moveBackward);

// Automatic forward button
const autoForwardButton = document.querySelector("#auto-forward");

autoForwardButton.addEventListener("click", () => {
    autoForwardButton.disabled = true;
    autoBackwardButton.disabled = true;

    timerId = setInterval(moveForward, 2000);
});

// Automatic backward button
const autoBackwardButton = document.querySelector("#auto-backward");

autoBackwardButton.addEventListener("click", () => {
    autoForwardButton.disabled = true;
    autoBackwardButton.disabled = true;

    timerId = setInterval(moveBackward, 2000);
});

// Stop button
const stopButton = document.querySelector("#stop");

stopButton.addEventListener("click", () => {
    clearInterval(timerId);

    autoForwardButton.disabled = false;
    autoBackwardButton.disabled = false;
});