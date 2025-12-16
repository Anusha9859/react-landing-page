import "./Navbar.css";

export default function Navbar() {
  const scrollTo = (id) =>
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <h2>NovaLaunch</h2>
        <div className="nav-actions">
          <button onClick={() => scrollTo("features")}>Features</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("cta")}>Get Started</button>
        </div>
      </div>
    </nav>
  );
}
