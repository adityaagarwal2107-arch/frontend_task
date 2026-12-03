const posts = [
  {
    number: "01",
    category: "DSA JOURNEY",
    title: "Learning Data Structures and Algorithms with Java",
    date: "Learning notes",
    description:
      "My approach to DSA is to understand the logic first, dry-run examples, and then write the solution in Java. Consistent practice matters more than rushing through problems.",
    takeaway: "Understand → Dry run → Code → Improve",
  },
  {
    number: "02",
    category: "WEB DEVELOPMENT",
    title: "What I'm learning while building with React",
    date: "Frontend notes",
    description:
      "React makes it easier to split an interface into reusable components. I'm currently practising props, state, controlled forms, and routing by building small projects.",
    takeaway: "Build small components and reuse them",
  },
  {
    number: "03",
    category: "PROJECTS",
    title: "Learning by building real projects",
    date: "Project notes",
    description:
      "Projects help connect concepts that otherwise feel separate. From frontend assignments to hackathon ideas, each build teaches me about problem solving, debugging, and teamwork.",
    takeaway: "Turn concepts into working applications",
  },
];

function Blog() {
  return (
    <section className="inner-page">
      <div className="page-heading">
        <p className="eyebrow">NOTES FROM MY LEARNING JOURNEY</p>
        <h1>My <span>blog</span></h1>
        <p>Short thoughts on coding, projects, and things I'm learning along the way.</p>
      </div>

      <div className="blog-list">
        {posts.map((post) => (
          <article className="surface blog-card" key={post.number}>
            <div className="blog-number">{post.number}</div>
            <div className="blog-content">
              <div className="blog-meta"><span>{post.category}</span><span>{post.date}</span></div>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <div className="takeaway"><span>KEY TAKEAWAY</span>{post.takeaway}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;
