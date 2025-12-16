export default function CTA() {
    return (
        <section id="cta" className="section-light">
        <div className="container">
          <h2>Start Your Journey</h2>
      
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "16px",
              maxWidth: "360px"
            }}
          >
            <input type="email" placeholder="Enter your email" />
            <button>Join</button>
          </div>
        </div>
      </section>
      
    );
  }
  