import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="noise-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          2024 Collection
        </div>
        
        <h1>
          <span className="headline-main">Step Into</span>
          <span className="headline-accent">Greatness</span>
          <span className="headline-icon">⚽</span>
        </h1>
        
        <p className="hero-subtitle">
          Premium football boots engineered for champions. 
          <br />
          Elevate your game with cutting-edge performance.
        </p>
        
        <div className="hero-cta">
          <button className="btn-primary">
            <span>Shop Now</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <button className="btn-secondary">View Lookbook</button>
        </div>
        
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">50+</span>
            <span className="stat-label">Pro Models</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">10k+</span>
            <span className="stat-label">Happy Players</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">4.9</span>
            <span className="stat-label">Rating</span>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}

export default Hero;