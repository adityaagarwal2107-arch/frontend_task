import ContactForm from "./components/ContactForm.jsx";

function App() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">TASK 14 · REACT STATE MANAGEMENT</p>
        <h1>Get in touch</h1>
        <p className="subtitle">
          Fill out the form below. Your submitted details will appear on the page.
        </p>
      </header>

      <ContactForm />

      <footer className="page-footer">
        Built with React useState and controlled form inputs
      </footer>
    </main>
  );
}

export default App;
