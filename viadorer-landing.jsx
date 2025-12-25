import React, { useState } from 'react';

const ViadororLanding = () => {
  const [tempo, setTempo] = useState(null);
  const [food, setFood] = useState(null);
  const [budget, setBudget] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#FAF7F2',
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      color: '#1A1A1A',
      overflowX: 'hidden'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Outfit:wght@300;400;500&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        ::selection {
          background: #7B2D3A;
          color: #FAF7F2;
        }
        
        .hero-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 2rem;
          position: relative;
          background: linear-gradient(180deg, #FAF7F2 0%, #F5EFE6 100%);
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.03;
          pointer-events: none;
        }
        
        .logo {
          font-size: 0.875rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #7B2D3A;
          margin-bottom: 4rem;
          font-family: 'Outfit', sans-serif;
          font-weight: 400;
          position: absolute;
          top: 2.5rem;
        }
        
        .hero-title {
          font-size: clamp(2.5rem, 8vw, 5.5rem);
          font-weight: 400;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: #1A1A1A;
          letter-spacing: -0.02em;
        }
        
        .hero-title em {
          font-style: italic;
          color: #7B2D3A;
        }
        
        .hero-subtitle {
          font-family: 'Outfit', sans-serif;
          font-size: clamp(1rem, 2vw, 1.25rem);
          font-weight: 300;
          color: #5A5A5A;
          max-width: 540px;
          line-height: 1.7;
          margin-bottom: 3rem;
        }
        
        .scroll-cta {
          font-family: 'Outfit', sans-serif;
          font-size: 0.875rem;
          color: #7B2D3A;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          transition: opacity 0.3s ease;
          cursor: pointer;
          background: none;
          border: none;
        }
        
        .scroll-cta:hover {
          opacity: 0.7;
        }
        
        .scroll-cta span {
          letter-spacing: 0.1em;
        }
        
        .scroll-cta svg {
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(6px); }
          60% { transform: translateY(3px); }
        }
        
        .section {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .section-label {
          font-family: 'Outfit', sans-serif;
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #7B2D3A;
          margin-bottom: 1rem;
        }
        
        .section-title {
          font-size: clamp(1.75rem, 4vw, 2.75rem);
          font-weight: 400;
          margin-bottom: 3rem;
          line-height: 1.2;
        }
        
        .taste-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        
        .taste-card {
          background: #FFFFFF;
          border-radius: 2px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,0.06);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          cursor: pointer;
        }
        
        .taste-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 48px rgba(0,0,0,0.1);
        }
        
        .taste-card-image {
          height: 220px;
          background-size: cover;
          background-position: center;
          position: relative;
        }
        
        .taste-card-image::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 60%;
          background: linear-gradient(to top, rgba(0,0,0,0.4), transparent);
        }
        
        .taste-card-location {
          position: absolute;
          bottom: 1rem;
          left: 1rem;
          color: #FFFFFF;
          font-family: 'Outfit', sans-serif;
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          z-index: 1;
        }
        
        .taste-card-content {
          padding: 1.5rem;
        }
        
        .taste-card-title {
          font-size: 1.375rem;
          margin-bottom: 0.75rem;
          color: #1A1A1A;
        }
        
        .taste-card-desc {
          font-family: 'Outfit', sans-serif;
          font-size: 0.9375rem;
          color: #5A5A5A;
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        
        .taste-card-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        
        .tag {
          font-family: 'Outfit', sans-serif;
          font-size: 0.6875rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.375rem 0.75rem;
          background: #FAF7F2;
          color: #7B2D3A;
          border-radius: 1px;
        }
        
        .how-section {
          background: #7B2D3A;
          color: #FAF7F2;
          padding: 6rem 2rem;
          position: relative;
          overflow: hidden;
        }
        
        .how-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.08;
          pointer-events: none;
        }
        
        .how-content {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        
        .how-section .section-label {
          color: #D4A84B;
        }
        
        .how-section .section-title {
          color: #FAF7F2;
        }
        
        .how-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 3rem;
          margin-top: 3rem;
        }
        
        .how-step {
          display: flex;
          gap: 1.25rem;
        }
        
        .how-step-number {
          font-size: 3rem;
          font-weight: 400;
          color: #D4A84B;
          line-height: 1;
          opacity: 0.6;
        }
        
        .how-step-content h3 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }
        
        .how-step-content p {
          font-family: 'Outfit', sans-serif;
          font-size: 0.9375rem;
          opacity: 0.8;
          line-height: 1.6;
        }
        
        .vibe-section {
          padding: 6rem 2rem;
          background: #F5EFE6;
        }
        
        .vibe-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        
        .vibe-question {
          margin-bottom: 2.5rem;
        }
        
        .vibe-question-label {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: #1A1A1A;
        }
        
        .vibe-options {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        
        .vibe-option {
          font-family: 'Outfit', sans-serif;
          font-size: 0.875rem;
          padding: 0.75rem 1.5rem;
          border: 1px solid #D4C5B5;
          background: #FFFFFF;
          color: #1A1A1A;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 2px;
        }
        
        .vibe-option:hover {
          border-color: #7B2D3A;
          color: #7B2D3A;
        }
        
        .vibe-option.selected {
          background: #7B2D3A;
          border-color: #7B2D3A;
          color: #FAF7F2;
        }
        
        .vibe-cta {
          margin-top: 3rem;
        }
        
        .vibe-cta-button {
          font-family: 'Outfit', sans-serif;
          font-size: 0.875rem;
          letter-spacing: 0.1em;
          padding: 1rem 2.5rem;
          background: #D4A84B;
          color: #1A1A1A;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 2px;
          text-transform: uppercase;
        }
        
        .vibe-cta-button:hover {
          background: #C49A3D;
          transform: translateY(-2px);
        }
        
        .vibe-cta-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }
        
        .proof-section {
          padding: 6rem 2rem;
          background: #FFFFFF;
        }
        
        .proof-content {
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .proof-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2.5rem;
          margin-top: 3rem;
        }
        
        .proof-item {
          text-align: center;
          padding: 2rem;
        }
        
        .proof-icon {
          width: 48px;
          height: 48px;
          margin: 0 auto 1.25rem;
          color: #7B2D3A;
        }
        
        .proof-item h3 {
          font-size: 1.125rem;
          margin-bottom: 0.75rem;
          font-weight: 500;
        }
        
        .proof-item p {
          font-family: 'Outfit', sans-serif;
          font-size: 0.9375rem;
          color: #5A5A5A;
          line-height: 1.6;
        }
        
        .cta-section {
          padding: 8rem 2rem;
          background: #1A1A1A;
          color: #FAF7F2;
          text-align: center;
          position: relative;
        }
        
        .cta-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.04;
          pointer-events: none;
        }
        
        .cta-content {
          max-width: 600px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        
        .cta-section .section-title {
          color: #FAF7F2;
          margin-bottom: 1rem;
        }
        
        .cta-subtitle {
          font-family: 'Outfit', sans-serif;
          font-size: 1.0625rem;
          color: #A0A0A0;
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }
        
        .cta-form {
          display: flex;
          gap: 0.75rem;
          max-width: 480px;
          margin: 0 auto;
          flex-wrap: wrap;
          justify-content: center;
        }
        
        .cta-input {
          flex: 1;
          min-width: 240px;
          padding: 1rem 1.25rem;
          font-family: 'Outfit', sans-serif;
          font-size: 1rem;
          background: #2A2A2A;
          border: 1px solid #3A3A3A;
          color: #FAF7F2;
          border-radius: 2px;
          outline: none;
          transition: border-color 0.3s ease;
        }
        
        .cta-input::placeholder {
          color: #6A6A6A;
        }
        
        .cta-input:focus {
          border-color: #D4A84B;
        }
        
        .cta-button {
          font-family: 'Outfit', sans-serif;
          font-size: 0.875rem;
          letter-spacing: 0.1em;
          padding: 1rem 2rem;
          background: #D4A84B;
          color: #1A1A1A;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 2px;
          text-transform: uppercase;
          font-weight: 500;
        }
        
        .cta-button:hover {
          background: #E5B95B;
        }
        
        .cta-note {
          font-family: 'Outfit', sans-serif;
          font-size: 0.8125rem;
          color: #6A6A6A;
          margin-top: 1.25rem;
        }
        
        .cta-success {
          padding: 2rem;
          background: rgba(212, 168, 75, 0.1);
          border-radius: 2px;
        }
        
        .cta-success h3 {
          font-size: 1.5rem;
          margin-bottom: 0.75rem;
          color: #D4A84B;
        }
        
        .cta-success p {
          font-family: 'Outfit', sans-serif;
          color: #A0A0A0;
        }
        
        .footer {
          padding: 3rem 2rem;
          background: #1A1A1A;
          border-top: 1px solid #2A2A2A;
        }
        
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
        
        .footer-logo {
          font-family: 'Outfit', sans-serif;
          font-size: 0.75rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #7B2D3A;
        }
        
        .footer-links {
          display: flex;
          gap: 2rem;
        }
        
        .footer-links a {
          font-family: 'Outfit', sans-serif;
          font-size: 0.8125rem;
          color: #6A6A6A;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-links a:hover {
          color: #FAF7F2;
        }
      `}</style>

      {/* Hero */}
      <section className="hero-section">
        <div className="logo">Viadorer</div>
        
        <h1 className="hero-title">
          Když už tam<br /><em>všichni byli</em>
        </h1>
        
        <p className="hero-subtitle">
          Osobní výběr míst, která stojí za to. 
          Ubytování, jídlo, zážitky — jen to nejlepší, 
          sestavené podle tvého vkusu.
        </p>
        
        <button className="scroll-cta" onClick={() => document.getElementById('taste').scrollIntoView({ behavior: 'smooth' })}>
          <span>Ukaž mi jak to funguje</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </button>
      </section>

      {/* Taste Section */}
      <section className="section" id="taste">
        <div className="section-label">Ochutnej výběr</div>
        <h2 className="section-title">Místa, která stojí za cestu</h2>
        
        <div className="taste-grid">
          <div className="taste-card">
            <div 
              className="taste-card-image" 
              style={{ backgroundImage: 'linear-gradient(135deg, #D4A84B 0%, #7B2D3A 100%)' }}
            >
              <span className="taste-card-location">Dijon, Francie</span>
            </div>
            <div className="taste-card-content">
              <h3 className="taste-card-title">Boulangerie Les Halles</h3>
              <p className="taste-card-desc">
                Ranní croissant, který křupe. Žádná fronta turistů, 
                jen místní s novinami a kávou.
              </p>
              <div className="taste-card-tags">
                <span className="tag">Snídaně</span>
                <span className="tag">Pekárna</span>
                <span className="tag">Slow morning</span>
              </div>
            </div>
          </div>
          
          <div className="taste-card">
            <div 
              className="taste-card-image" 
              style={{ backgroundImage: 'linear-gradient(135deg, #5A4A3A 0%, #2A2A2A 100%)' }}
            >
              <span className="taste-card-location">Praha, Česko</span>
            </div>
            <div className="taste-card-content">
              <h3 className="taste-card-title">Hotel Josef</h3>
              <p className="taste-card-desc">
                Design bez okázalosti. Ticho uprostřed města, 
                postel, ve které se fakt vyspíš.
              </p>
              <div className="taste-card-tags">
                <span className="tag">Boutique</span>
                <span className="tag">Ticho</span>
                <span className="tag">Design</span>
              </div>
            </div>
          </div>
          
          <div className="taste-card">
            <div 
              className="taste-card-image" 
              style={{ backgroundImage: 'linear-gradient(135deg, #7B2D3A 0%, #4A1A24 100%)' }}
            >
              <span className="taste-card-location">Morava, Česko</span>
            </div>
            <div className="taste-card-content">
              <h3 className="taste-card-title">Vinný sklep Sonberk</h3>
              <p className="taste-card-desc">
                Degustace bez show. Čtyři vína, příběh vinaře, 
                výhled na vinice. Nic víc nepotřebuješ.
              </p>
              <div className="taste-card-tags">
                <span className="tag">Víno</span>
                <span className="tag">Zážitek</span>
                <span className="tag">Výhled</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="how-section">
        <div className="how-content">
          <div className="section-label">Jak to funguje</div>
          <h2 className="section-title">Žádný endless scrolling.<br />Jen to, co sedí tobě.</h2>
          
          <div className="how-steps">
            <div className="how-step">
              <span className="how-step-number">1</span>
              <div className="how-step-content">
                <h3>Řekni nám svůj vkus</h3>
                <p>30 vteřin. Tempo, jídlo, rozpočet — a víme, co ti sedne.</p>
              </div>
            </div>
            
            <div className="how-step">
              <span className="how-step-number">2</span>
              <div className="how-step-content">
                <h3>Dostaneš svých 30</h3>
                <p>Osobní výběr pro každé město. Ubytování, gastro, zážitky — vybrané pro tebe.</p>
              </div>
            </div>
            
            <div className="how-step">
              <span className="how-step-number">3</span>
              <div className="how-step-content">
                <h3>Používej a objevuj</h3>
                <p>Mapy, itineráře, tipy. Cestuj s jistotou, že to bude stát za to.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vibe Pas */}
      <section className="vibe-section">
        <div className="vibe-content">
          <div className="section-label">Tvůj vkus</div>
          <h2 className="section-title">Jaký typ cestovatele jsi?</h2>
          
          <div className="vibe-question">
            <p className="vibe-question-label">Tempo?</p>
            <div className="vibe-options">
              <button 
                className={`vibe-option ${tempo === 'slow' ? 'selected' : ''}`}
                onClick={() => setTempo('slow')}
              >
                Slow
              </button>
              <button 
                className={`vibe-option ${tempo === 'normal' ? 'selected' : ''}`}
                onClick={() => setTempo('normal')}
              >
                Normální
              </button>
              <button 
                className={`vibe-option ${tempo === 'sprint' ? 'selected' : ''}`}
                onClick={() => setTempo('sprint')}
              >
                Sprint
              </button>
            </div>
          </div>
          
          <div className="vibe-question">
            <p className="vibe-question-label">Jídlo?</p>
            <div className="vibe-options">
              <button 
                className={`vibe-option ${food === 'bakery' ? 'selected' : ''}`}
                onClick={() => setFood('bakery')}
              >
                Pekárny
              </button>
              <button 
                className={`vibe-option ${food === 'bistro' ? 'selected' : ''}`}
                onClick={() => setFood('bistro')}
              >
                Bistra
              </button>
              <button 
                className={`vibe-option ${food === 'fine' ? 'selected' : ''}`}
                onClick={() => setFood('fine')}
              >
                Fine dining
              </button>
            </div>
          </div>
          
          <div className="vibe-question">
            <p className="vibe-question-label">Rozpočet?</p>
            <div className="vibe-options">
              <button 
                className={`vibe-option ${budget === 'smart' ? 'selected' : ''}`}
                onClick={() => setBudget('smart')}
              >
                Smart
              </button>
              <button 
                className={`vibe-option ${budget === 'comfort' ? 'selected' : ''}`}
                onClick={() => setBudget('comfort')}
              >
                Komfort
              </button>
              <button 
                className={`vibe-option ${budget === 'iconic' ? 'selected' : ''}`}
                onClick={() => setBudget('iconic')}
              >
                Iconic
              </button>
            </div>
          </div>
          
          <div className="vibe-cta">
            <button 
              className="vibe-cta-button"
              disabled={!tempo || !food || !budget}
            >
              Ukaž mi můj výběr →
            </button>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="proof-section">
        <div className="proof-content">
          <div className="section-label">Proč Viadorer</div>
          <h2 className="section-title">Každé místo prošlo výběrem</h2>
          
          <div className="proof-grid">
            <div className="proof-item">
              <svg className="proof-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="24" cy="24" r="20" />
                <path d="M16 24l6 6 12-12" />
              </svg>
              <h3>Kurátorsky ověřené</h3>
              <p>Žádný algoritmus. Každé místo vybral člověk, který tam byl.</p>
            </div>
            
            <div className="proof-item">
              <svg className="proof-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="8" y="12" width="32" height="24" rx="2" />
                <path d="M8 20h32M16 28h8" />
              </svg>
              <h3>Pravdivé popisy</h3>
              <p>Co čekat, co nečekat. Žádné marketingové lži.</p>
            </div>
            
            <div className="proof-item">
              <svg className="proof-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M24 4l6 12h14l-11 9 4 13-13-8-13 8 4-13L4 16h14z" />
              </svg>
              <h3>Bez placených zařazení</h3>
              <p>Místa jsou ve výběru proto, že jsou dobrá. Ne proto, že zaplatila.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="section-title">Chci svých 30</h2>
          <p className="cta-subtitle">
            Připrav se na cestování, které dává smysl. 
            Přidej se k prvním, kdo získají přístup.
          </p>
          
          {!submitted ? (
            <form className="cta-form" onSubmit={handleSubmit}>
              <input 
                type="email" 
                className="cta-input"
                placeholder="tvuj@email.cz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="cta-button">
                Přidat se
              </button>
            </form>
          ) : (
            <div className="cta-success">
              <h3>Díky!</h3>
              <p>Dáme ti vědět, až to spustíme.</p>
            </div>
          )}
          
          {!submitted && (
            <p className="cta-note">
              Spouštíme brzy. První členové dostanou přístup zdarma.
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">Viadorer</div>
          <div className="footer-links">
            <a href="#about">O projektu</a>
            <a href="#instagram">Instagram</a>
            <a href="#contact">Kontakt</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ViadororLanding;
