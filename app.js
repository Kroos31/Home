const { useMemo, useState } = React;

const continentStyles = {
  Europe: 'continent europe',
  SouthAmerica: 'continent south-america',
  Africa: 'continent africa',
  NorthAmerica: 'continent north-america',
  Asia: 'continent asia'
};

const clubsWithContinents = clubs.map((club, index) => {
  const europe = ['Spain','England','Germany','Italy','France','Netherlands','Portugal','Scotland','Turkey','Serbia','Croatia','Ukraine'];
  const southAmerica = ['Argentina','Brazil'];
  const africa = ['Egypt','South Africa'];
  const northAmerica = ['Mexico','United States'];

  let continent = 'Asia';

  if (europe.includes(club.country)) continent = 'Europe';
  if (southAmerica.includes(club.country)) continent = 'SouthAmerica';
  if (africa.includes(club.country)) continent = 'Africa';
  if (northAmerica.includes(club.country)) continent = 'NorthAmerica';

  return {
    ...club,
    continent,
    image: `https://picsum.photos/seed/club-${index + 1}/600/420`
  };
});

function App() {
  const [search, setSearch] = useState('');

  const filteredClubs = useMemo(() => {
    return clubsWithContinents.filter((club) => {
      return `${club.name} ${club.country} ${club.era}`
        .toLowerCase()
        .includes(search.toLowerCase());
    });
  }, [search]);

  return (
    <div>
      <header className="hero-section">
        <nav>
          <div className="brand">Football Heritage Atlas</div>
          <div className="nav-links">
            <a href="#timeline">Timeline</a>
            <a href="#clubs">Club Archive</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div>
            <div className="eyebrow">Modern React Experience</div>
            <h1>Explore the history, identity, and influence of football’s most iconic clubs.</h1>
            <p>
              This redesigned experience celebrates more than 50 legendary clubs from every major football region with elegant visuals, quick facts, and historical context.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#clubs">Browse Clubs</a>
              <a className="secondary-btn" href="#timeline">Historic Eras</a>
            </div>
          </div>

          <div className="hero-panel">
            <div className="stat-card">
              <strong>50+</strong>
              <span>Historic clubs featured</span>
            </div>
            <div className="stat-card">
              <strong>5 Continents</strong>
              <span>Global football culture</span>
            </div>
            <div className="stat-card">
              <strong>120+ Years</strong>
              <span>Of football heritage covered</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="timeline-section" id="timeline">
          <div className="section-heading">
            <span>Historic Eras</span>
            <h2>Football evolved through tactical revolutions, unforgettable rivalries, and iconic stadium atmospheres.</h2>
          </div>

          <div className="timeline-grid">
            <article>
              <h3>1900s–1950s</h3>
              <p>The foundations of professional football were shaped through local rivalries, packed terraces, and the first international competitions.</p>
            </article>
            <article>
              <h3>1960s–1980s</h3>
              <p>European nights, South American flair, and tactical innovation transformed football into a global spectacle.</p>
            </article>
            <article>
              <h3>1990s–Today</h3>
              <p>Modern football introduced elite academies, worldwide fanbases, analytics, and superstar-driven eras.</p>
            </article>
          </div>
        </section>

        <section className="clubs-section" id="clubs">
          <div className="clubs-header">
            <div>
              <span>Club Archive</span>
              <h2>Discover clubs that shaped football history.</h2>
            </div>

            <input
              type="text"
              placeholder="Search by club, country, or era"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="club-grid">
            {filteredClubs.map((club) => (
              <article className="club-card" key={club.name}>
                <img src={club.image} alt={club.name} />

                <div className="club-content">
                  <div className={continentStyles[club.continent]}>{club.country}</div>
                  <h3>{club.name}</h3>

                  <div className="club-meta">
                    <span>Founded {club.founded}</span>
                    <span>{club.era}</span>
                  </div>

                  <p>{club.history}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
