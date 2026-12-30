const education = [
  {
    degree: "Master of Information and Communication",
    institution: "Meiji University",
    location: "Tokyo, Japan",
    period: "2016 — 2018",
    level: "Graduate Degree"
  },
  {
    degree: "Bachelor of Information and Communication",
    institution: "Meiji University",
    location: "Tokyo, Japan",
    period: "2012 — 2016",
    level: "Undergraduate Degree"
  }
];

function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="education-intro">
        <div>
          <p className="eyebrow">04 / Education</p>
          <h2>Built on a strong academic foundation.</h2>
        </div>

        <p className="education-description">
          My academic background in information and communication shaped my
          approach to technology, research, problem-solving, and intelligent
          systems.
        </p>
      </div>

      <div className="education-timeline">
        {education.map((item, index) => (
          <article className="education-item" key={item.degree}>
            <div className="education-marker">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>

            <div className="education-content">
              <div className="education-topline">
                <span className="education-level">{item.level}</span>
                <span className="education-period">{item.period}</span>
              </div>

              <h3>{item.degree}</h3>

              <div className="education-meta">
                <strong>{item.institution}</strong>
                <span>{item.location}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;