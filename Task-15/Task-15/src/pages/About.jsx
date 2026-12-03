const skills = [
  { name: "Java", detail: "Core programming and DSA practice" },
  { name: "Data Structures & Algorithms", detail: "Problem solving and LeetCode practice" },
  { name: "HTML & CSS", detail: "Building responsive interfaces" },
  { name: "React", detail: "Components, props, state and routing" },
  { name: "Git & GitHub", detail: "Version control and project collaboration" },
];

const interests = [
  "Full-stack development",
  "Artificial Intelligence",
  "Cloud computing and DevOps",
  "Building practical projects",
];

function About() {
  return (
    <section className="inner-page">
      <div className="page-heading">
        <p className="eyebrow">A LITTLE INTRODUCTION</p>
        <h1>About <span>me</span></h1>
        <p>Student mindset. Developer skills. Always learning.</p>
      </div>

      <div className="about-grid">
        <article className="surface about-intro">
          <div className="initial-avatar">AA</div>
          <div>
            <p className="card-kicker">WHO I AM</p>
            <h2>Abhishek Agarwal</h2>
            <p>
              I'm pursuing B.Tech in Computer Science. I am strengthening my
              programming fundamentals with Java and DSA while exploring
              frontend and full-stack development. I like understanding how
              things work, writing cleaner code, and learning through projects.
            </p>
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
