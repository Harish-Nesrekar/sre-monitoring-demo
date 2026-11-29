const statusElement = document.getElementById("status");
const checkButton = document.getElementById("checkButton");

function checkApplication() {
    // INTENTIONAL BUG:
    // The application calls an undefined function.
    const result = getApplicationHealth();

    statusElement.textContent = result;
}

checkButton.addEventListener("click", checkApplication);

// Automatically check when the page loads.
checkApplication();