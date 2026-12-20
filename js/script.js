
async function loadPortfolio() {
    try {
        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error("Failed to load portfolio data.");
        }

        document.getElementById("hero-content").innerHTML = `
            <p>Loading your portfolio, please wait...</p>
        `;

        const data = await response.json();

        const hero = document.getElementById("hero-content");

        hero.innerHTML = `
            <img src="${data.personalInfo.profileImage}" alt="${data.personalInfo.name}">
            <h1>${data.personalInfo.name}</h1>
            <h3>${data.personalInfo.role}</h3>
            <p>${data.personalInfo.tagline}</p>
        `;

        const about = document.getElementById("about-content");

        about.innerHTML = `
            <p>${data.personalInfo.about}</p>
            <h3>My Goal</h3>
            <p>${data.personalInfo.goal}</p>
        `;

        const skills = document.getElementById("skills-content");

        skills.innerHTML = data.skills.map(skill => `
            <div>
                <h3>${skill.category}</h3>
                <p>${skill.items.join(", ")}</p>
            </div>
        `).join("");

        const projects = document.getElementById("projects-content");
        const projectFilter = document.getElementById("project-filter");

        function displayProjects(filter = "all") {
            const filteredProjects = filter === "all"
                ? data.projects
                : data.projects.filter(project =>
                    project.technologies.includes(filter)
                );

            projects.innerHTML = filteredProjects.map(project => `
                <div>
                    <img src="${project.image}" alt="${project.title}">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <p>Technologies: ${project.technologies.join(", ")}</p>
                    <a href="${project.link}">View Project</a>
                </div>
            `).join("");
        }

        displayProjects();

        projectFilter.addEventListener("change", function() {
            displayProjects(this.value);
        });

        const education = document.getElementById("education-content");

        education.innerHTML = data.education.map(item => `
            <div>
                <h3>${item.institution}</h3>
                <p>${item.program}</p>
                <p>${item.year}</p>
                <p>${item.description}</p>
            </div>
        `).join("");

        const contact = document.getElementById("contact-content");

        contact.innerHTML = `
            <p>Email: <a href="mailto:${data.personalInfo.email}">${data.personalInfo.email}</a></p>
            ${data.socialLinks.map(link => `
                <p><a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.name}</a></p>
            `).join("")}
        `;

        const footer = document.getElementById("footer-content");

        footer.innerHTML = `
            <p>&copy; ${new Date().getFullYear()} ${data.personalInfo.name}. All rights reserved.</p>
        `;

    } catch (error) {
        console.error("Error:", error);

        document.getElementById("hero-content").innerHTML = `
            <p>Sorry, something went wrong while loading the portfolio. Please try again later.</p>
        `;
    }
}

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});

const backToTop = document.getElementById("back-to-top");

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.textContent = "Close";
    } else {
        menuToggle.textContent = "Menu";
    }
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.textContent = "Menu";
    });
});

loadPortfolio();
