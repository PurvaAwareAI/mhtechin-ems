
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // CHECK LOGIN SESSION
    // =====================================

    if (sessionStorage.getItem("emsLoggedIn") !== "true") {
        window.location.replace("login.html");
        return;
    }

    // =====================================
    // ELEMENTS
    // =====================================

    const pageContent = document.getElementById("pageContent");
    const pageTitle = document.getElementById("pageTitle");
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");
    const logoutBtn = document.getElementById("logoutBtn");
    const navLinks = document.querySelectorAll(".nav-link");
    const topbarDate = document.getElementById("topbarDate");

    let currentPage = "dashboard";
    let calendarDate = new Date();

    // =====================================
    // LOGOUT FUNCTIONALITY
    // =====================================

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {

            sessionStorage.removeItem("emsLoggedIn");

            window.location.replace("login.html");

        });
    }

    // =====================================
    // GENERAL HELPER FUNCTIONS
    // =====================================

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function formatDate(dateString) {
        if (!dateString) return "Not set";

        return new Date(dateString + "T00:00:00").toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );
    }

    function statusClass(status) {
        return status.toLowerCase().replace(/\s+/g, "-");
    }

    function statusBadge(status) {
        return `<span class="status-badge status-${statusClass(status)}">${escapeHTML(status)}</span>`;
    }

    function priorityBadge(priority) {
        return `<span class="priority-badge priority-${priority.toLowerCase()}">${escapeHTML(priority)}</span>`;
    }

    function getTaskStats(taskList) {
        return {
            total: taskList.length,
            completed: taskList.filter(t => t.status === "Completed").length,
            inProgress: taskList.filter(t => t.status === "In Progress").length,
            pending: taskList.filter(t => t.status === "Pending").length
        };
    }

    function updateTopbarDate() {
        if (topbarDate) {
            topbarDate.textContent = new Date().toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric"
            });
        }
    }

    // =====================================
    // DASHBOARD
    // =====================================

    function renderDashboard() {

        const stats = getTaskStats(tasks);
        const remaining = stats.pending + stats.inProgress;

        pageContent.innerHTML = `
            <div class="page-heading">
                <h2>Welcome back, ${escapeHTML(currentEmployee.name)}! 👋</h2>
                <p>Here's an overview of your work and projects at ${escapeHTML(currentEmployee.company)}.</p>
            </div>

            <div class="stats-grid">

                <div class="stat-card">
                    <div class="stat-top">
                        <div class="stat-label">My Projects</div>
                        <div class="stat-icon">▤</div>
                    </div>
                    <div class="stat-number">${projects.length}</div>
                    <div class="stat-description">Projects assigned to me</div>
                </div>

                <div class="stat-card purple">
                    <div class="stat-top">
                        <div class="stat-label">My Tasks</div>
                        <div class="stat-icon">☷</div>
                    </div>
                    <div class="stat-number">${stats.total}</div>
                    <div class="stat-description">Total assigned tasks</div>
                </div>

                <div class="stat-card green">
                    <div class="stat-top">
                        <div class="stat-label">Completed Tasks</div>
                        <div class="stat-icon">✓</div>
                    </div>
                    <div class="stat-number">${stats.completed}</div>
                    <div class="stat-description">Successfully completed</div>
                </div>

                <div class="stat-card orange">
                    <div class="stat-top">
                        <div class="stat-label">Pending Tasks</div>
                        <div class="stat-icon">◷</div>
                    </div>
                    <div class="stat-number">${remaining}</div>
                    <div class="stat-description">Tasks remaining</div>
                </div>

            </div>
        `;
    }

    // =====================================
    // MY PROJECTS
    // =====================================

    function renderProjects() {

        pageContent.innerHTML = `
            <div class="page-heading">
                <h2>My Projects</h2>
                <p>View your assigned projects and monitor their progress.</p>
            </div>

            <div class="project-grid">

                ${projects.map(project => `
                    <div class="project-card">

                        <div class="project-card-top">
                            <h3>${escapeHTML(project.name)}</h3>
                            ${statusBadge(project.status)}
                        </div>

                        <p>${escapeHTML(project.description)}</p>

                        <div class="progress-info">
                            <span>Project Progress</span>
                            <strong>${project.progress}%</strong>
                        </div>

                        <div class="progress-track">
                            <div class="progress-fill"
                                 style="width:${project.progress}%"></div>
                        </div>

                        <div class="project-meta">
                            <span>Manager: ${escapeHTML(project.manager)}</span>
                            <span>Due: ${formatDate(project.deadline)}</span>
                        </div>

                    </div>
                `).join("")}

            </div>
        `;
    }

    // =====================================
    // TASK TABLE
    // =====================================

    function renderTaskTable(taskList, showAssignee = true) {

        if (taskList.length === 0) {
            return `<div class="empty-message">No tasks found for this filter.</div>`;
        }

        return `
            <div class="table-container">

                <table class="data-table">

                    <thead>
                        <tr>
                            <th>Task</th>
                            <th>Project</th>
                            ${showAssignee ? "<th>Assigned To</th>" : ""}
                            <th>Priority</th>
                            <th>Deadline</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${taskList.map(task => `
                            <tr>
                                <td class="task-title">${escapeHTML(task.title)}</td>

                                <td>${escapeHTML(task.project)}</td>

                                ${showAssignee
                                    ? `<td>${escapeHTML(task.assignedTo)}</td>`
                                    : ""
                                }

                                <td>${priorityBadge(task.priority)}</td>

                                <td>${formatDate(task.deadline)}</td>

                                <td>
                                    <select class="task-status-select"
                                            data-task-id="${task.id}">

                                        <option value="Pending"
                                            ${task.status === "Pending" ? "selected" : ""}>
                                            Pending
                                        </option>

                                        <option value="In Progress"
                                            ${task.status === "In Progress" ? "selected" : ""}>
                                            In Progress
                                        </option>

                                        <option value="Completed"
                                            ${task.status === "Completed" ? "selected" : ""}>
                                            Completed
                                        </option>

                                    </select>
                                </td>
                            </tr>
                        `).join("")}

                    </tbody>

                </table>

            </div>
        `;
    }

    // =====================================
    // ALL TASKS
    // =====================================

    function renderAllTasks(filter = "All") {

        const filteredTasks = filter === "All"
            ? tasks
            : tasks.filter(task => task.status === filter);

        pageContent.innerHTML = `
            <div class="page-heading">
                <h2>All Tasks</h2>
                <p>View and monitor tasks assigned across the team.</p>
            </div>

            <div class="filter-section">

                <select id="taskFilter">
                    <option value="All" ${filter === "All" ? "selected" : ""}>All Statuses</option>
                    <option value="Pending" ${filter === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="In Progress" ${filter === "In Progress" ? "selected" : ""}>In Progress</option>
                    <option value="Completed" ${filter === "Completed" ? "selected" : ""}>Completed</option>
                </select>

            </div>

            ${renderTaskTable(filteredTasks, true)}
        `;
    }

    // =====================================
    // MY TASKS
    // =====================================

    function renderMyTasks(filter = "All") {

        const myTasks = tasks.filter(
            task => task.assignedTo === currentEmployee.name
        );

        const filteredTasks = filter === "All"
            ? myTasks
            : myTasks.filter(task => task.status === filter);

        pageContent.innerHTML = `
            <div class="page-heading">
                <h2>My Tasks</h2>
                <p>Track your assigned work and update your task progress.</p>
            </div>

            <div class="filter-section">

                <select id="taskFilter">
                    <option value="All" ${filter === "All" ? "selected" : ""}>All Statuses</option>
                    <option value="Pending" ${filter === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="In Progress" ${filter === "In Progress" ? "selected" : ""}>In Progress</option>
                    <option value="Completed" ${filter === "Completed" ? "selected" : ""}>Completed</option>
                </select>

            </div>

            ${renderTaskTable(filteredTasks, false)}
        `;
    }

    // =====================================
    // TEAM MEMBERS
    // =====================================

    function renderTeam() {

        pageContent.innerHTML = `
            <div class="page-heading">
                <h2>Team Members</h2>
                <p>View employee details and team roles.</p>
            </div>

            <div class="team-grid">

                ${teamMembers.map(member => {

                    const initials = member.name
                        .split(" ")
                        .map(part => part[0])
                        .join("");

                    return `
                        <div class="team-card">

                            <div class="team-avatar">
                                ${escapeHTML(initials)}
                            </div>

                            <h3>${escapeHTML(member.name)}</h3>
                            <p>${escapeHTML(member.designation)}</p>
                            <p>${escapeHTML(member.department)}</p>
                            <p>${escapeHTML(member.email)}</p>

                        </div>
                    `;

                }).join("")}

            </div>
        `;
    }

    // =====================================
    // CALENDAR
    // =====================================

    function dateKey(year, month, day) {
        return [
            year,
            String(month + 1).padStart(2, "0"),
            String(day).padStart(2, "0")
        ].join("-");
    }

    function renderCalendar() {

        const year = calendarDate.getFullYear();
        const month = calendarDate.getMonth();

        const monthName = calendarDate.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        });

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const startingDay = (firstDay + 6) % 7;

        const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

        let html = `
            <div class="page-heading">
                <h2>Calendar</h2>
                <p>View task deadlines in a monthly calendar.</p>
            </div>

            <div class="calendar-container">

                <div class="calendar-header">

                    <h3>${monthName}</h3>

                    <div class="calendar-controls">
                        <button id="prevMonth" aria-label="Previous month">‹</button>
                        <button id="nextMonth" aria-label="Next month">›</button>
                    </div>

                </div>

                <div class="calendar-grid">
        `;

        weekdays.forEach(day => {
            html += `<div class="calendar-weekday">${day}</div>`;
        });

        for (let i = 0; i < startingDay; i++) {
            html += `<div class="calendar-day"></div>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {

            const key = dateKey(year, month, day);
            const now = new Date();

            const isToday =
                now.getFullYear() === year &&
                now.getMonth() === month &&
                now.getDate() === day;

            const dayTasks = tasks.filter(
                task => task.deadline === key
            );

            html += `
                <div class="calendar-day ${isToday ? "today" : ""}">

                    <div class="day-number">${day}</div>

                    ${dayTasks.map(task => `
                        <div class="calendar-event">
                            ${escapeHTML(task.title)}
                        </div>
                    `).join("")}

                </div>
            `;
        }

        html += `
                </div>
            </div>
        `;

        pageContent.innerHTML = html;
    }

    // =====================================
    // REPORTS
    // =====================================

    function renderReports() {

        const stats = getTaskStats(tasks);

        const completionRate = stats.total
            ? Math.round((stats.completed / stats.total) * 100)
            : 0;

        const completedProjects = projects.filter(
            project => project.status === "Completed"
        ).length;

        const projectProgress = projects.length
            ? Math.round(
                projects.reduce((sum, project) => sum + project.progress, 0)
                / projects.length
            )
            : 0;

        function reportBar(label, value, total) {

            const percentage = total
                ? Math.round((value / total) * 100)
                : 0;

            return `
                <div class="report-row">

                    <div class="report-row-info">
                        <span>${label}</span>
                        <strong>${value} (${percentage}%)</strong>
                    </div>

                    <div class="progress-track">
                        <div class="progress-fill"
                             style="width:${percentage}%"></div>
                    </div>

                </div>
            `;
        }

        pageContent.innerHTML = `
            <div class="page-heading">
                <h2>Reports</h2>
                <p>Review task completion and project progress.</p>
            </div>

            <div class="stats-grid">

                <div class="stat-card">
                    <div class="stat-top">
                        <div class="stat-label">Task Completion</div>
                        <div class="stat-icon">✓</div>
                    </div>
                    <div class="stat-number">${completionRate}%</div>
                    <div class="stat-description">Tasks completed</div>
                </div>

                <div class="stat-card green">
                    <div class="stat-top">
                        <div class="stat-label">Completed Tasks</div>
                        <div class="stat-icon">✓</div>
                    </div>
                    <div class="stat-number">${stats.completed}</div>
                    <div class="stat-description">Out of ${stats.total} tasks</div>
                </div>

                <div class="stat-card orange">
                    <div class="stat-top">
                        <div class="stat-label">Pending Tasks</div>
                        <div class="stat-icon">◷</div>
                    </div>
                    <div class="stat-number">${stats.pending + stats.inProgress}</div>
                    <div class="stat-description">Tasks remaining</div>
                </div>

                <div class="stat-card purple">
                    <div class="stat-top">
                        <div class="stat-label">Completed Projects</div>
                        <div class="stat-icon">▤</div>
                    </div>
                    <div class="stat-number">${completedProjects}</div>
                    <div class="stat-description">Out of ${projects.length} projects</div>
                </div>

            </div>

            <div class="report-grid">

                <div class="report-card">
                    <h3>Task Distribution by Status</h3>

                    ${reportBar("Completed", stats.completed, stats.total)}
                    ${reportBar("In Progress", stats.inProgress, stats.total)}
                    ${reportBar("Pending", stats.pending, stats.total)}
                </div>

                <div class="report-card">
                    <h3>Project Progress Overview</h3>

                    <div class="report-row">

                        <div class="report-row-info">
                            <span>Average project progress</span>
                            <strong>${projectProgress}%</strong>
                        </div>

                        <div class="progress-track">
                            <div class="progress-fill"
                                 style="width:${projectProgress}%"></div>
                        </div>

                    </div>

                    <div class="report-row-info">
                        <span>Total projects</span>
                        <strong>${projects.length}</strong>
                    </div>

                    <div class="report-row-info">
                        <span>Completed projects</span>
                        <strong>${completedProjects}</strong>
                    </div>

                </div>

            </div>
        `;
    }

    // =====================================
    // NAVIGATION
    // =====================================

    function navigateTo(page) {

        const validPages = [
            "dashboard",
            "projects",
            "all-tasks",
            "my-tasks",
            "team",
            "calendar",
            "reports"
        ];

        if (!validPages.includes(page)) {
            page = "dashboard";
        }

        currentPage = page;

        const pageNames = {
            dashboard: "Dashboard",
            projects: "My Projects",
            "all-tasks": "All Tasks",
            "my-tasks": "My Tasks",
            team: "Team Members",
            calendar: "Calendar",
            reports: "Reports"
        };

        pageTitle.textContent = pageNames[page];

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.dataset.page === page
            );
        });

        switch (page) {

            case "dashboard":
                renderDashboard();
                break;

            case "projects":
                renderProjects();
                break;

            case "all-tasks":
                renderAllTasks();
                break;

            case "my-tasks":
                renderMyTasks();
                break;

            case "team":
                renderTeam();
                break;

            case "calendar":
                renderCalendar();
                break;

            case "reports":
                renderReports();
                break;
        }

        sidebar.classList.remove("open");

        if (window.location.hash !== "#" + page) {
            history.replaceState(null, "", "#" + page);
        }
    }

    // =====================================
    // SIDEBAR NAVIGATION EVENTS
    // =====================================

    navLinks.forEach(link => {

        link.addEventListener("click", function (event) {
            event.preventDefault();
            navigateTo(this.dataset.page);
        });

    });

    // =====================================
    // TASK FILTER AND STATUS UPDATES
    // =====================================

    pageContent.addEventListener("change", function (event) {

        if (event.target.id === "taskFilter") {

            const filter = event.target.value;

            if (currentPage === "all-tasks") {
                renderAllTasks(filter);
            }

            if (currentPage === "my-tasks") {
                renderMyTasks(filter);
            }
        }

        if (event.target.classList.contains("task-status-select")) {

            const taskId = Number(event.target.dataset.taskId);
            const newStatus = event.target.value;

            const selectedTask = tasks.find(
                task => task.id === taskId
            );

            if (selectedTask) {

                selectedTask.status = newStatus;

                if (currentPage === "all-tasks") {
                    renderAllTasks();
                }

                if (currentPage === "my-tasks") {
                    renderMyTasks();
                }
            }
        }

    });

    // =====================================
    // CALENDAR NAVIGATION
    // =====================================

    pageContent.addEventListener("click", function (event) {

        if (event.target.closest("#prevMonth")) {
            calendarDate.setMonth(calendarDate.getMonth() - 1);
            renderCalendar();
        }

        if (event.target.closest("#nextMonth")) {
            calendarDate.setMonth(calendarDate.getMonth() + 1);
            renderCalendar();
        }

    });

    // =====================================
    // MOBILE SIDEBAR
    // =====================================

    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });

    // =====================================
    // INITIAL PAGE
    // =====================================

    updateTopbarDate();

    const initialPage = window.location.hash.replace("#", "");

    navigateTo(initialPage || "dashboard");

});
