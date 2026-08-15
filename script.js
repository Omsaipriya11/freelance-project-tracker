// Get projects from LocalStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];


// Get HTML elements
const projectForm = document.getElementById("projectForm");

const projectList = document.getElementById("projectList");

const searchInput = document.getElementById("searchInput");

const filterStatus = document.getElementById("filterStatus");


// Dashboard elements
const totalProjects = document.getElementById("totalProjects");

const activeProjects = document.getElementById("activeProjects");

const completedProjects = document.getElementById("completedProjects");

const totalBudget = document.getElementById("totalBudget");


// Add Project
projectForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const projectName =
        document.getElementById("projectName").value;

    const clientName =
        document.getElementById("clientName").value;

    const deadline =
        document.getElementById("deadline").value;

    const budget =
        Number(document.getElementById("budget").value);

    const status =
        document.getElementById("status").value;


    // Create project object
    const project = {

        id: Date.now(),

        projectName: projectName,

        clientName: clientName,

        deadline: deadline,

        budget: budget,

        status: status

    };


    // Add project to array
    projects.push(project);


    // Save projects
    saveProjects();


    // Clear form
    projectForm.reset();


    // Display projects
    displayProjects();

});


// Save projects to LocalStorage
function saveProjects() {

    localStorage.setItem(
        "projects",
        JSON.stringify(projects)
    );

}


// Display Projects
function displayProjects() {

    const searchText =
        searchInput.value.toLowerCase();

    const selectedStatus =
        filterStatus.value;


    // Filter projects
    const filteredProjects = projects.filter(function(project) {

        const matchesSearch =
            project.projectName
                .toLowerCase()
                .includes(searchText) ||

            project.clientName
                .toLowerCase()
                .includes(searchText);


        const matchesStatus =
            selectedStatus === "All" ||
            project.status === selectedStatus;


        return matchesSearch && matchesStatus;

    });


    // Clear project list
    projectList.innerHTML = "";


    // No projects
    if (filteredProjects.length === 0) {

        projectList.innerHTML = `
            <p class="empty-message">
                No projects found.
            </p>
        `;

        updateDashboard();

        return;

    }


    // Display every project
    filteredProjects.forEach(function(project) {

        const card =
            document.createElement("div");

        card.className = "project-card";


        // Status class
        let statusClass = "";

        if (project.status === "Active") {

            statusClass = "status-active";

        }
        else if (project.status === "Pending") {

            statusClass = "status-pending";

        }
        else {

            statusClass = "status-completed";

        }


        card.innerHTML = `

            <div>
                <h3>${project.projectName}</h3>
                <p>Client: ${project.clientName}</p>
            </div>

            <div>
                <strong>Deadline</strong>
                <p>${project.deadline}</p>
            </div>

            <div>
                <strong>Budget</strong>
                <p>₹${project.budget}</p>
            </div>

            <div>
                <strong>Status</strong>
                <p class="status ${statusClass}">
                    ${project.status}
                </p>
            </div>

            <div>
                <button
                    class="delete-btn"
                    onclick="deleteProject(${project.id})"
                >
                    Delete
                </button>
            </div>

        `;


        projectList.appendChild(card);

    });


    // Update dashboard
    updateDashboard();

}


// Delete Project
function deleteProject(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this project?");


    if (!confirmDelete) {

        return;

    }


    projects = projects.filter(function(project) {

        return project.id !== id;

    });


    saveProjects();

    displayProjects();

}


// Update Dashboard
function updateDashboard() {

    // Total projects
    totalProjects.textContent =
        projects.length;


    // Active projects
    const activeCount =
        projects.filter(function(project) {

            return project.status === "Active";

        }).length;


    activeProjects.textContent =
        activeCount;


    // Completed projects
    const completedCount =
        projects.filter(function(project) {

            return project.status === "Completed";

        }).length;


    completedProjects.textContent =
        completedCount;


    // Total budget
    const budget =
        projects.reduce(function(total, project) {

            return total + project.budget;

        }, 0);


    totalBudget.textContent =
        "₹" + budget;

}


// Search
searchInput.addEventListener(
    "input",
    displayProjects
);


// Filter
filterStatus.addEventListener(
    "change",
    displayProjects
);


// Display projects when page loads
displayProjects();