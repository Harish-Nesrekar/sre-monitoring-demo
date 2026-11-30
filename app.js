const statusElement = document.getElementById("status");
const checkButton = document.getElementById("checkButton");

function checkApplication() {
    // Controlled AI SRE test defect:
    // loadServiceHealth is intentionally undefined.
    const result = loadServiceHealth();

    statusElement.textContent = result;
}

checkButton.addEventListener("click", checkApplication);

// Automatically check when the page loads.
checkApplication();
