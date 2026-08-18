const clubs = [
  ['Real Madrid', 'Spain'], ['Barcelona', 'Spain'], ['Manchester United', 'England'], ['Liverpool', 'England'], ['Arsenal', 'England'],
  ['Chelsea', 'England'], ['Manchester City', 'England'], ['Bayern Munich', 'Germany'], ['Borussia Dortmund', 'Germany'], ['Juventus', 'Italy'],
  ['AC Milan', 'Italy'], ['Inter Milan', 'Italy'], ['Paris Saint-Germain', 'France'], ['Ajax', 'Netherlands'], ['Benfica', 'Portugal'],
  ['Porto', 'Portugal'], ['Celtic', 'Scotland'], ['Rangers', 'Scotland'], ['Galatasaray', 'Turkey'], ['Fenerbahçe', 'Turkey'],
  ['Boca Juniors', 'Argentina'], ['River Plate', 'Argentina'], ['Santos', 'Brazil'], ['Flamengo', 'Brazil'], ['Corinthians', 'Brazil'],
  ['Palmeiras', 'Brazil'], ['Club América', 'Mexico'], ['Chivas Guadalajara', 'Mexico'], ['LA Galaxy', 'USA'], ['Seattle Sounders', 'USA'],
  ['Al Ahly', 'Egypt'], ['Zamalek', 'Egypt'], ['Wydad Casablanca', 'Morocco'], ['Kaizer Chiefs', 'South Africa'], ['Orlando Pirates', 'South Africa'],
  ['Urawa Red Diamonds', 'Japan'], ['Kashima Antlers', 'Japan'], ['Jeonbuk Hyundai Motors', 'South Korea'], ['Al Hilal', 'Saudi Arabia'], ['Persepolis', 'Iran'],
  ['Olympiacos', 'Greece'], ['Red Star Belgrade', 'Serbia'], ['Dinamo Zagreb', 'Croatia'], ['Shakhtar Donetsk', 'Ukraine'], ['Spartak Moscow', 'Russia'],
  ['Anderlecht', 'Belgium'], ['FC Copenhagen', 'Denmark'], ['Malmö FF', 'Sweden'], ['Rosenborg', 'Norway'], ['Legia Warsaw', 'Poland']
].map(([name, country], index) => ({
  id: index + 1,
  name,
  country,
  founded: 1880 + (index % 120),
  titles: 5 + (index % 18),
  history: `${name} built its reputation through relentless domestic dominance, unforgettable European nights, and generations of iconic footballers. Supporters across ${country} transformed the club into a cultural institution that still shapes modern football identity.`
}));

const highlights = [
  {
    title: '50 Legendary Clubs',
    description: 'A curated archive celebrating football institutions from every continent.'
  },
  {
    title: 'Historic Eras',
    description: 'Stories covering tactical revolutions, iconic captains, and unforgettable stadium atmospheres.'
  },
  {
    title: 'Modern Editorial Design',
    description: 'A monochrome visual system inspired by premium sports magazines.'
  }
];

export default function App() {
  return (
    <div className="app-shell">
      <header className="hero">
        <nav>
          <span className="brand">Football Legacy Archive</span>
          <span className="tag">React Experience</span>
        </nav>

        <div className="hero-content">
          <div>
            <p className="eyebrow">The global story of football</p>
            <h1>Black & white storytelling for the clubs that shaped the game.</h1>
            <p className="hero-copy">
              Explore the rise of football dynasties, legendary rivalries, iconic stadiums, and supporter cultures through an immersive React-powered experience.
            </p>
          </div>

          <div className="hero-panel">
            {highlights.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="section-heading">
          <p>Historic clubs archive</p>
          <h2>Fifty football institutions with enduring legacies.</h2>
        </section>

        <section className="club-grid">
          {clubs.map((club) => (
            <article className="club-card" key={club.id}>
              <div className="club-meta">
                <span>{club.country}</span>
                <span>Founded {club.founded}</span>
              </div>

              <h3>{club.name}</h3>
              <p>{club.history}</p>

              <div className="club-footer">
                <strong>{club.titles} major honours</strong>
                <button>Explore Era</button>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
