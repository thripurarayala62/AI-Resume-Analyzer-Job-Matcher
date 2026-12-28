
function analyzeResume() {

    const file = document.getElementById("resume").files[0];
    const jobRole = document.getElementById("jobRole").value.trim();
    const description = document.getElementById("jobDescription").value.trim();
    const result = document.getElementById("result");

    if (!file || !jobRole || !description) {
        alert("Please fill all fields and upload your resume!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const resumeText = event.target.result.toLowerCase();

        const skills = [
            "html", "css", "javascript", "python",
            "java", "sql", "react", "communication",
            "problem solving", "git"
        ];

        const matched = skills.filter(skill =>
            resumeText.includes(skill) &&
            description.toLowerCase().includes(skill)
        );

        const missing = skills.filter(skill =>
            !resumeText.includes(skill) &&
            description.toLowerCase().includes(skill)
        );

        const total = matched.length + missing.length;

        const score = total === 0 ? 0 :
            Math.round((matched.length / total) * 100);

        result.style.display = "block";

        result.innerHTML = `
            <h2>Analysis Results</h2>
            <h3>Job Role: ${jobRole}</h3>
            <h1>${score}% Match</h1>
            <p><b>Matched Skills:</b>
            ${matched.join(", ") || "No matching skills found"}</p>
            <p><b>Missing Skills:</b>
            ${missing.join(", ") || "None"}</p>
            <p><b>Suggestion:</b>
            Improve your missing skills to increase your job match.</p>
            <p><small>Basic keyword-based analysis, not an AI assessment.</small></p>
        `;

        result.scrollIntoView({ behavior: "smooth" });
    };

    if (file.name.toLowerCase().endsWith(".txt")) {
        reader.readAsText(file);
    } else {
        alert("PDF analysis will be enabled after adding the Python backend.");
    }
}
