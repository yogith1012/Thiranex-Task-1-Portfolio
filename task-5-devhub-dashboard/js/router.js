// Get navigation buttons
const navButtons = document.querySelectorAll(".nav-btn");

const pageTitle = document.getElementById("page-title");
const pageContent = document.getElementById("page-content");

// Navigate between pages
async function navigateTo(page) {

    navButtons.forEach(button => {
        button.classList.remove("active");
    });

    const activeButton = document.querySelector(
        `[data-page="${page}"]`
    );

    if (activeButton) {
        activeButton.classList.add("active");
    }

    try {

        if (page === "dashboard") {
            const module = await import("./dashboard.js");
            module.renderDashboard();
            pageTitle.textContent = "Dashboard";
        }

        else if (page === "tasks") {
            const module = await import("./tasks.js");
            module.renderTasks();
            pageTitle.textContent = "Task Manager";
        }

        else if (page === "weather") {
            const module = await import("./weather.js");
            module.renderWeather();
            pageTitle.textContent = "Weather";
        }

    } catch (error) {
        pageContent.textContent = "Unable to load this page.";
        console.error(error);
    }
}

// Add click events
navButtons.forEach(button => {

    button.addEventListener("click", function() {

        const page = this.dataset.page;

        navigateTo(page);

    });

});

// Load dashboard initially
navigateTo("dashboard");