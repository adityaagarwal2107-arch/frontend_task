import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home-page">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE STUDENT</p>
        <h1>Hi, I'm <span>Aditya</span>.<br />I build things with code.</h1>
        <p className="hero-description">
          I'm a second-year B.Tech Computer Science student at GLA University, Mathura.
          I’m focused on Java, Data Structures and Algorithms, and Full Stack Development.
          I enjoy building practical web projects and improving through consistent practice.
        </p>

        <div className="hero-actions">
          <Link to="/about" className="primary-button">More about me <span>↗</span></Link>
          <Link to="/blog" className="secondary-button">Read my blog</Link>
        </div>

        <div className="quick-facts">
          <div><strong>Java</strong><span>Core programming</span></div>
          <div><strong>DSA</strong><span>Problem solving</span></div>
          <div><strong>React</strong><span>Frontend development</span></div>
        </div>
      </div>

      <aside className="hero-panel">
        <div className="panel-top"><span>01 / CURRENT FOCUS</span><span className="panel-icon">⌘</span></div>
        <div className="code-window">
          <div className="window-dots"><i /><i /><i /></div>
          <pre><code><span className="code-purple">class</span> Developer {"{"}
{"\n"}  <span className="code-blue">String</span> name = <span className="code-green">"Aditya"</span>;
{"\n"}  <span className="code-blue">String</span> focus = <span className="code-green">"Java Full Stack"</span>;
{"\n"}
{"\n"}  <span className="code-purple">void</span> build() {"{"}
{"\n"}    practice();
{"\n"}    createProjects();
{"\n"}  {"}"}
{"\n"}{"}"}</code></pre>
        </div>
        <p className="panel-note">Curiosity in. Code out.</p>
      </aside>
    </section>
  );
}

export default Home;
