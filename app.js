const statusElement = typeof document !== "undefined" ? document.getElementById("status") : null;
const checkButton = typeof document !== "undefined" ? document.getElementById("checkButton") : null;

function getApplicationHealth() {
    return "Healthy";
}

function checkApplication() {
    const result = getApplicationHealth();

    if (statusElement) {
        statusElement.textContent = result;
    }
}

if (checkButton) {
    checkButton.addEventListener("click", checkApplication);
}

// Automatically check when the page loads.
if (typeof document !== "undefined") {
    checkApplication();
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { getApplicationHealth, checkApplication };
}