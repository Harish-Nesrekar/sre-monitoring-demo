const statusElement = document.getElementById("status");
const checkButton = document.getElementById("checkButton");

function getApplicationHealth() {
    return "Healthy";
}

function checkApplication() {
    const result = getApplicationHealth();

    statusElement.textContent = result;
}

if (checkButton) {
    checkButton.addEventListener("click", checkApplication);
}

// Automatically check when the page loads.
checkApplication();