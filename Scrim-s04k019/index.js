// Initialize the score counters
let homeScore = 0;
let guestScore = 0;

// Get elements from the DOM
const homeScoreDisplay = document.getElementById('homeScoreDisplay');
const guestScoreDisplay = document.getElementById('guestScoreDisplay');

// Functions to add scores
function addHome(points) {
    homeScore += points;
    homeScoreDisplay.textContent = homeScore; // Reflects changes automatically
}

function addGuest(points) {
    guestScore += points;
    guestScoreDisplay.textContent = guestScore; // Reflects changes automatically
}
