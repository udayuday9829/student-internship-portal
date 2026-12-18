
const internships = [
    {
        id: 1,
        role: "Frontend Developer Intern",
        company: "PixelCraft Studio",
        category: "Development",
        type: "Remote",
        duration: "3 Months",
        stipend: "₹8,000/month",
        description: "Build responsive websites and interactive user interfaces.",
        skills: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: 2,
        role: "Python Developer Intern",
        company: "CodeNest Labs",
        category: "Development",
        type: "Hybrid",
        duration: "4 Months",
        stipend: "₹10,000/month",
        description: "Work on Python programming and basic backend projects.",
        skills: ["Python", "Git", "Programming"]
    },
    {
        id: 3,
        role: "UI/UX Design Intern",
        company: "Mosaic Design",
        category: "Design",
        type: "Remote",
        duration: "2 Months",
        stipend: "₹6,000/month",
        description: "Design modern layouts and user-friendly interfaces.",
        skills: ["Figma", "UI Design", "Creativity"]
    },
    {
        id: 4,
        role: "Data Analyst Intern",
        company: "InsightBridge",
        category: "Data",
        type: "On-site",
        duration: "3 Months",
        stipend: "₹9,000/month",
        description: "Analyze datasets and create useful reports.",
        skills: ["Excel", "Python", "Data"]
    },
    {
        id: 5,
        role: "Digital Marketing Intern",
        company: "BrightWave Media",
        category: "Marketing",
        type: "Hybrid",
        duration: "3 Months",
        stipend: "₹5,000/month",
        description: "Help manage social media and marketing campaigns.",
        skills: ["SEO", "Marketing", "Communication"]
    },
    {
        id: 6,
        role: "JavaScript Developer Intern",
        company: "Nexora Technologies",
        category: "Development",
        type: "Remote",
        duration: "6 Months",
        stipend: "₹12,000/month",
        description: "Develop frontend features and test web applications.",
        skills: ["JavaScript", "DOM", "CSS"]
    }
];

// Load saved applications
let applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
);

const jobContainer = document.getElementById("jobContainer");

function displayJobs() {

    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    const type = document.getElementById("workType").value;

    const filtered = internships.filter(job => {

        const matchesSearch =
            job.role.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search) ||
            job.skills.join(" ").toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || job.category === category;

        const matchesType =
            type === "all" || job.type === type;

        return matchesSearch && matchesCategory && matchesType;
    });

    jobContainer.innerHTML = "";

    document.getElementById("noResults").hidden =
        filtered.length !== 0;

    filtered.forEach(job => {

        const alreadyApplied = applications.some(
            app => app.jobId === job.id
        );

        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <div class="company">✦ ${job.company}</div>
            <h3>${job.role}</h3>
            <p>${job.description}</p>

            <div class="skills">
                ${job.skills.map(skill => `<span>${skill}</span>`).join("")}
            </div>

            <p>📍 ${job.type} | ${job.duration}</p>
            <p>💰 ${job.stipend}</p>

            <button
                onclick="openModal(${job.id})"
                ${alreadyApplied ? "disabled" : ""}>
                ${alreadyApplied ? "Applied ✓" : "View & Apply ↗"}
            </button>
        `;

        jobContainer.appendChild(card);
    });

    document.getElementById("totalJobs").textContent =
        internships.length;
}

// Open application popup
function openModal(id) {

    const job = internships.find(item => item.id === id);

    document.getElementById("jobId").value = id;

    document.getElementById("selectedJob").textContent =
        job.role + " at " + job.company;

    document.getElementById("applicationModal").style.display =
        "flex";
}

// Close application popup
function closeModal() {

    document.getElementById("applicationModal").style.display =
        "none";
}

// Submit application
document.getElementById("applicationForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const id = Number(document.getElementById("jobId").value);

        if (applications.some(app => app.jobId === id)) {
            alert("You have already applied!");
            return;
        }

        const job = internships.find(item => item.id === id);

        const application = {
            jobId: id,
            role: job.role,
            company: job.company,
            name: document.getElementById("studentName").value,
            email: document.getElementById("studentEmail").value,
            course: document.getElementById("studentCourse").value,
            note: document.getElementById("studentNote").value,
            date: new Date().toLocaleDateString("en-IN")
        };

        applications.push(application);

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

        alert("Application submitted successfully!");

        this.reset();
        closeModal();
        displayJobs();
        displayApplications();
    }
);

// Display submitted applications
function displayApplications() {

    const list = document.getElementById("applicationList");

    document.getElementById("totalApplied").textContent =
        applications.length;

    if (applications.length === 0) {

        list.innerHTML = `
            <p class="empty">
                You haven't applied for any internships yet.
            </p>
        `;

        return;
    }

    list.innerHTML = "";

    applications.forEach(app => {

        const item = document.createElement("div");

        item.className = "application-item";

        item.innerHTML = `
            <div>
                <h3>${app.role}</h3>
                <p>${app.company} | Applied: ${app.date}</p>
            </div>

            <span class="status">● Submitted</span>
        `;

        list.appendChild(item);
    });
}

// Search and filter events
document.getElementById("search").addEventListener(
    "input", displayJobs
);

document.getElementById("category").addEventListener(
    "change", displayJobs
);

document.getElementById("workType").addEventListener(
    "change", displayJobs
);

// Initial display
displayJobs();
displayApplications();
