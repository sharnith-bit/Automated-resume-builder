function changeTemplate() {
    const selectedTemplate = document.getElementById("template-select").value;
    document.getElementById("resume-content").className = selectedTemplate;
}

function generateResume() {
    // Retrieve form data
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const objective = document.getElementById("objective").value;
    const school = document.getElementById("school").value;
    const college = document.getElementById("college").value;
    const projects = document.getElementById("projects").value;
    const experience = document.getElementById("experience").value;
    const languages = document.getElementById("languages").value;
    const skills = document.getElementById("skills").value;
    const awards = document.getElementById("awards").value;
    const hobbies = document.getElementById("hobbies").value;

    // Initialize resume content
    let resumeContent = `
        <div class="resume-header">
            <h3>${name}</h3>
            <p>Email: ${email} | Phone: ${phone}</p>
        </div>
    `;

    if (objective) {
        resumeContent += `<h4>Objective</h4><p>${objective}</p>`;
    }

    // Education section with table format
    resumeContent += `
        <h4>Education</h4>
        <table>
            <tr><th>School</th><td>${school}</td></tr>
            <tr><th>College</th><td>${college}</td></tr>
        </table>
    `;

    resumeContent += `
        <h4>Projects</h4>
        <p>${projects}</p>
        
        <h4>Experience</h4>
        <p>${experience}</p>
        
        <h4>Known Languages</h4>
        <p>${languages}</p>
        
        <h4>Skills</h4>
        <p>${skills}</p>
    `;

    if (awards) {
        resumeContent += `<h4>Awards</h4><p>${awards}</p>`;
    }

    if (hobbies) {
        resumeContent += `<h4>Hobbies</h4><p>${hobbies}</p>`;
    }

    // Display the resume content
    document.getElementById("resume-content").innerHTML = resumeContent;
    document.getElementById("resume-output").style.display = "block";
}

function downloadResume() {
    const element = document.getElementById("resume-content");
    html2pdf().from(element).save();
}