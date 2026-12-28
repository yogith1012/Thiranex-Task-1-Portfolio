// Import navigation module
import "./router.js";

// Dark mode functionality
const themeButton = document.getElementById("theme-toggle");

// Restore saved theme
const savedTheme = localStorage.getItem("devhub_theme");

if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeButton(savedTheme);
}

// Toggle theme
themeButton.addEventListener("click", function() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("devhub_theme", newTheme);

    updateThemeButton(newTheme);

});

// Update button text
function updateThemeButton(theme) {

    themeButton.textContent =
        theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

}