const skills = [
  { name: "Java", detail: "Core Java and programming fundamentals" },
  { name: "Data Structures & Algorithms", detail: "Learning problem solving through practice" },
  { name: "HTML, CSS & JavaScript", detail: "Building interactive frontend interfaces" },
  { name: "React", detail: "Components, props, state and routing" },
  { name: "Git & GitHub", detail: "Version control and project collaboration" },
];

const interests = [
  "Java Full Stack Development",
  "Frontend Development",
  "Artificial Intelligence",
  "Building practical projects",
];

function About() {
  return (
    <section className="inner-page">
      <div className="page-heading">
        <p className="eyebrow">A LITTLE INTRODUCTION</p>
        <h1>About <span>me</span></h1>
        <p>B.Tech CSE student focused on learning, building, and improving.</p>
      </div>

      <div className="about-grid">
        <article className="surface about-intro">
          <div className="initial-avatar">AA</div>
          <div>
            <p className="card-kicker">WHO I AM</p>
            <h2>Aditya Agarwal</h2>
            <p>
              I'm a second-year B.Tech Computer Science student at GLA University,
              Mathura. I have chosen the Full Stack Development specialization and
              am building my foundation in Java, DSA, and web development. I learn
              best by practising concepts, solving coding problems, and creating
              projects that solve practical problems.
            </p>
          </div>
        </article>

        <article className="surface">
          <p className="card-kicker">EDUCATION</p>
          <h2>My academic background</h2>
          <div className="skill-list">
            <div className="skill-row"><div><strong>B.Tech – Computer Science & Engineering</strong><span>GLA University, Mathura · 2nd Year</span></div></div>
            <div className="skill-row"><div><strong>Specialization</strong><span>Full Stack Development</span></div></div>
          </div>
        </article>

        <article className="surface">
          <p className="card-kicker">TECHNICAL SKILLS</p>
          <h2>What I'm learning</h2>
          <div className="skill-list">
            {skills.map((skill) => (
              <div className="skill-row" key={skill.name}>
                <div><strong>{skill.name}</strong><span>{skill.detail}</span></div>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </article>

        <article className="surface interests-card">
          <p className="card-kicker">AREAS OF INTEREST</p>
          <h2>Where I want to grow</h2>
          <div className="tag-list">
            {interests.map((interest) => <span className="tag" key={interest}>{interest}</span>)}
          </div>
        </article>
      </div>
    </section>
  );
}

export default About;
