import { useState } from 'react';
import './App.css';

function App() {
  const [tempo, setTempo] = useState(null);
  const [food, setFood] = useState(null);
  const [budget, setBudget] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  const scrollToTaste = () => {
    document.getElementById('taste')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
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
        
        <button className="scroll-cta" onClick={scrollToTaste}>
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
            <div className="taste-card-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80)' }}>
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
            <div className="taste-card-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80)' }}>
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
            <div className="taste-card-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&q=80)' }}>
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
          <div className="section-label light">Jak to funguje</div>
          <h2 className="section-title light">Žádný endless scrolling.<br />Jen to, co sedí tobě.</h2>
          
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
              <div className="proof-icon">
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="24" cy="24" r="20" />
                  <path d="M16 24l6 6 12-12" />
                </svg>
              </div>
              <h3>Kurátorsky ověřené</h3>
              <p>Žádný algoritmus. Každé místo vybral člověk, který tam byl.</p>
            </div>
            
            <div className="proof-item">
              <div className="proof-icon">
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="8" y="12" width="32" height="24" rx="2" />
                  <path d="M8 20h32M16 28h8" />
                </svg>
              </div>
              <h3>Pravdivé popisy</h3>
              <p>Co čekat, co nečekat. Žádné marketingové lži.</p>
            </div>
            
            <div className="proof-item">
              <div className="proof-icon">
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M24 4l6 12h14l-11 9 4 13-13-8-13 8 4-13L4 16h14z" />
                </svg>
              </div>
              <h3>Bez placených zařazení</h3>
              <p>Místa jsou ve výběru proto, že jsou dobrá. Ne proto, že zaplatila.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="section-title light">Chci svých 30</h2>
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
            <a href="https://instagram.com/viadorer" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#contact">Kontakt</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App
