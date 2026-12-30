import './ResumeResult.css'

function ResumeResult({ resume }) {
  return (
    <div className="resume-result">
      <h2>Resume Analysis Results</h2>

      <section>
        <h3>Personal Information</h3>
        <p><strong>Name:</strong> {resume.name}</p>
        <p><strong>Email:</strong> {resume.email}</p>
        <p><strong>Phone:</strong> {resume.phone}</p>
      </section>

      <section>
        <h3>Education</h3>
        {resume.education.map((item, index) => (
          <div key={index}>
            <p><strong>{item.degree}</strong></p>
            <p>{item.institution}</p>
            <p>{item.field} | {item.graduationYear}</p>
          </div>
        ))}
      </section>

      <section>
        <h3>Technical Skills</h3>
        <ul>
          {resume.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Projects</h3>
        {resume.projects.map((project, index) => (
          <div key={index}>
            <h4>{project.name}</h4>
            <p>{project.description}</p>
            <p>
              <strong>Technologies:</strong>{' '}
              {project.technologies.join(', ')}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h3>Experience</h3>
        {resume.experience.length > 0 ? (
          resume.experience.map((item, index) => (
            <div key={index}>
              <p><strong>{item.role}</strong></p>
              <p>{item.company}</p>
              <p>{item.duration}</p>
            </div>
          ))
        ) : (
          <p>No experience information found.</p>
        )}
      </section>
    </div>
  )
}

export default ResumeResult