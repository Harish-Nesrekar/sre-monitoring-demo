
const API_BASE_URL = window.SRE_API_BASE_URL || "";

const statusElement =
    typeof document !== "undefined"
        ? document.getElementById("status")
        : null;

const checkButton =
    typeof document !== "undefined"
        ? document.getElementById("checkButton")
        : null;

const lastCheckedElement =
    typeof document !== "undefined"
        ? document.getElementById("lastChecked")
        : null;

const messageElement =
    typeof document !== "undefined"
        ? document.getElementById("statusMessage")
        : null;

let isChecking = false;

async function getApplicationHealth() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
        const response = await fetch(`${API_BASE_URL}/health`, {
            method: "GET",
            headers: {
                Accept: "application/json"
            },
            cache: "no-store",
            signal: controller.signal
        });

        if (!response.ok) {
            return {
                status: "Unhealthy",
                message: `Health check failed with HTTP ${response.status}`,
                httpStatus: response.status
            };
        }

        const data = await response.json();

        if (data.status !== "healthy") {
            return {
                status: "Unhealthy",
                message: "Backend reported an unhealthy status",
                httpStatus: response.status
            };
        }

        return {
            status: "Healthy",
            message: "Application is operating normally",
            httpStatus: response.status
        };

    } catch (error) {
        return {
            status: "Unreachable",
            message:
                error.name === "AbortError"
                    ? "Health check timed out"
                    : "Unable to connect to the backend",
            httpStatus: null
        };

    } finally {
        clearTimeout(timeout);
    }
}

function updateStatus(result) {
    if (statusElement) {
        statusElement.textContent = result.status;

        statusElement.classList.remove(
            "healthy",
            "unhealthy",
            "unreachable"
        );

        statusElement.classList.add(
            result.status.toLowerCase()
        );
    }

    if (messageElement) {
        messageElement.textContent = result.message;
    }

    if (lastCheckedElement) {
        lastCheckedElement.textContent =
            new Date().toLocaleString();
    }
}

async function checkApplication() {
    if (isChecking) return;

    isChecking = true;

    if (checkButton) {
        checkButton.disabled = true;
        checkButton.textContent = "Checking...";
    }

    try {
        const result = await getApplicationHealth();
        updateStatus(result);

        console.info("[SRE Monitoring]", {
            ...result,
            checkedAt: new Date().toISOString()
        });

    } finally {
        isChecking = false;

        if (checkButton) {
            checkButton.disabled = false;
            checkButton.textContent = "Check Status";
        }
    }
}

if (checkButton) {
    checkButton.addEventListener("click", checkApplication);
}

// Initial health check.
if (typeof document !== "undefined") {
    checkApplication();
}

// Export for automated tests.
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        getApplicationHealth,
        updateStatus,
        checkApplication
    };
}
