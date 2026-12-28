// Render Dashboard
export function renderDashboard() {

    const pageContent = document.getElementById("page-content");

    // Get saved tasks
    const tasks = JSON.parse(
        localStorage.getItem("devhub_tasks")
    ) || [];

    // Calculate task statistics
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const remaining = total - completed;

    // Display dashboard
    pageContent.innerHTML = `

        <div class="welcome-card">

            <h2>Welcome to DevHub 👋</h2>

            <p>
                Manage your tasks, monitor your progress
                and check the weather.
            </p>

        </div>

        <div class="stats-container">

            <div class="stat-card">
                <h3>Total Tasks</h3>
                <p>${total}</p>
            </div>

            <div class="stat-card">
                <h3>Completed</h3>
                <p>${completed}</p>
            </div>

            <div class="stat-card">
                <h3>Remaining</h3>
                <p>${remaining}</p>
            </div>

        </div>

    `;
}