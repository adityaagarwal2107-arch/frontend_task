const posts = [
  {
    number: "01",
    category: "JAVA & DSA",
    title: "Building strong programming fundamentals with Java",
    date: "Learning notes",
    description:
      "I am learning DSA by understanding the logic, dry-running examples, and then implementing solutions in Java. I focus on arrays, strings, linked lists, stacks, and queues before moving to more advanced topics.",
    takeaway: "Understand → Dry run → Code → Analyse",
  },
  {
    number: "02",
    category: "WEB DEVELOPMENT",
    title: "My journey into Full Stack Development",
    date: "Learning notes",
    description:
      "I am strengthening my frontend skills with HTML, CSS, JavaScript, and React while working towards my goal of becoming a Java Full Stack Developer. Building small interfaces helps me connect concepts with practical use.",
    takeaway: "Learn the basics and build consistently",
  },
  {
    number: "03",
    category: "PROJECTS",
    title: "Learning beyond tutorials through projects",
    date: "Project notes",
    description:
      "Working on mini-projects has helped me practise UI development, form handling, displaying data, and debugging. My aim is to keep turning classroom concepts and ideas into useful applications.",
    takeaway: "Build, test, debug, and improve",
  },
];

function Blog() {
  return (
    <section className="inner-page">
      <div className="page-heading">
        <p className="eyebrow">NOTES FROM MY LEARNING JOURNEY</p>
        <h1>My <span>blog</span></h1>
        <p>Short notes on Java, DSA, web development, and project learning.</p>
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
