let selectedRole = "";
let currentUser = "";

let applications = [];

const internships = [
    {
        id: 1,
        title: "Frontend Development Intern",
        company: "Tech Studio",
        duration: "3 Months",
        location: "Remote",
        description: "Learn HTML, CSS and JavaScript while building real projects."
    },
    {
        id: 2,
        title: "Web Development Intern",
        company: "Creative Labs",
        duration: "2 Months",
        location: "Hybrid",
        description: "Work with a team to create responsive websites."
    },
    {
        id: 3,
        title: "UI/UX Design Intern",
        company: "Design House",
        duration: "3 Months",
        location: "Remote",
        description: "Create user-friendly designs and explore digital products."
    }
];

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function selectRole(role) {

    selectedRole = role;

    document.getElementById("roleText").textContent =
        "Login as " + role;

    showPage("login");
}

function loginUser(event) {

    event.preventDefault();

    currentUser = document.getElementById("username").value.trim();

    if (currentUser === "") {
        alert("Please enter your name.");
        return;
    }

    if (selectedRole === "student") {

        document.getElementById("studentName").textContent =
            currentUser.toUpperCase();

        showPage("studentDashboard");

        displayInternships();
        displayMyApplications();

    } else if (selectedRole === "teacher") {

        showPage("teacherDashboard");

        displayTeacherApplications();
    }
}

function displayInternships() {

    const internshipList =
        document.getElementById("internshipList");

    internshipList.innerHTML = "";

    internships.forEach(function(internship) {

        const card = document.createElement("div");

        card.className = "internship-card";

        card.innerHTML = `
            <span class="section-label">
                ${internship.company}
            </span>

            <h3>${internship.title}</h3>

            <p>
                ${internship.description}
            </p>

            <p>
                ${internship.duration} · ${internship.location}
            </p>

            <button onclick="applyForInternship(${internship.id})">
                APPLY NOW ↗
            </button>
        `;

        internshipList.appendChild(card);
    });
}

function applyForInternship(internshipId) {

    const alreadyApplied = applications.some(function(application) {
        return application.student === currentUser &&
               application.internshipId === internshipId;
    });

    if (alreadyApplied) {
        alert("You have already applied for this internship.");
        return;
    }

    const internship = internships.find(function(item) {
        return item.id === internshipId;
    });

    const application = {
        id: Date.now(),
        internshipId: internshipId,
        student: currentUser,
        title: internship.title,
        company: internship.company,
        status: "Pending"
    };

    applications.push(application);

    alert("Your application has been submitted!");

    displayMyApplications();
    displayTeacherApplications();
}

function displayMyApplications() {

    const applicationList =
        document.getElementById("myApplications");

    applicationList.innerHTML = "";

    const myApplications = applications.filter(function(application) {
        return application.student === currentUser;
    });

    document.getElementById("applicationCount").textContent =
        String(myApplications.length).padStart(2, "0");

    if (myApplications.length === 0) {

        applicationList.innerHTML =
            "<p>You haven't applied for any internships yet.</p>";

        return;
    }

    myApplications.forEach(function(application) {

        const card = document.createElement("div");

        card.className = "application-card";

        card.innerHTML = `
            <h3>${application.title}</h3>

            <p>${application.company}</p>

            <span class="status">
                ${application.status}
            </span>
        `;

        applicationList.appendChild(card);
    });
}

function displayTeacherApplications() {

    const teacherList =
        document.getElementById("teacherApplications");

    teacherList.innerHTML = "";

    if (applications.length === 0) {

        teacherList.innerHTML =
            "<p>No applications have been submitted yet.</p>";

        return;
    }

    applications.forEach(function(application) {

        const card = document.createElement("div");

        card.className = "application-card";

        card.innerHTML = `
            <h3>${application.student}</h3>

            <p>
                Applied for: ${application.title}
            </p>

            <p>
                Company: ${application.company}
            </p>

            <span class="status">
                ${application.status}
            </span>

            ${
                application.status === "Pending"
                ? `<br>
                   <button class="approve-btn"
                   onclick="approveApplication(${application.id})">
                   APPROVE APPLICATION
                   </button>`
                : ""
            }
        `;

        teacherList.appendChild(card);
    });
}

function approveApplication(applicationId) {

    const application = applications.find(function(item) {
        return item.id === applicationId;
    });

    if (application) {

        application.status = "Approved";

        alert("Application approved!");

        displayTeacherApplications();
    }
}

function logout() {

    currentUser = "";
    selectedRole = "";

    document.getElementById("username").value = "";
    document.getElementById("email").value = "";

    showPage("landing");
}