
function formatResumeText(resume) {
    const skills = (resume.skills || []).join(", ");

    const projects = (resume.projects || [])
        .map(project =>
            `${project.name}: ${project.description}. Technologies: ${(project.technologies || []).join(", ")}`
        )
        .join("\n");

    const experience = (resume.experience || [])
        .map(item =>
            `${item.role} at ${item.company}. Duration: ${item.duration}`
        )
        .join("\n");

    const education = (resume.education || [])
        .map(item =>
            `${item.degree} in ${item.field} from ${item.institution}`
        )
        .join("\n");

    return `
        Skills: ${skills}
        Projects: ${projects}
        Experience: ${experience}
        Education: ${education}
    `;
}

function formatJobText(job) {
    return `
        Job Title: ${job.title}
        Required Skills: ${(job.skills || []).join(", ")}
        Experience: ${job.experience}
        Description: ${job.description}
    `;
}

module.exports = {
    formatResumeText,
    formatJobText
};
