import { Link } from "react-router-dom";

function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow">Chicago</p>
          <h1 id="hero-title">Fresh Mediterranean food for every occasion</h1>
          <p>
            Little Lemon is a family owned restaurant focused on simple dishes,
            warm service, and a smooth table booking experience.
          </p>
          <Link className="primary-button" to="/booking">Reserve a table</Link>
        </div>
        <div className="hero-card" aria-hidden="true">
          <span>🍋</span>
          <strong>Open today</strong>
          <p>17:00 - 23:30</p>
        </div>
      </section>

      <section className="content-section" id="menu" aria-labelledby="specials-title">
        <div className="section-heading">
          <h2 id="specials-title">This week specials</h2>
          <Link to="/booking">Book now</Link>
        </div>
        <div className="cards-grid">
          <article className="menu-card">
            <h3>Greek Salad</h3>
            <p>Crisp vegetables, olives, and feta cheese.</p>
            <strong>$12.99</strong>
          </article>
          <article className="menu-card">
            <h3>Bruschetta</h3>
            <p>Grilled bread with tomato and basil.</p>
            <strong>$7.99</strong>
          </article>
          <article className="menu-card">
            <h3>Lemon Dessert</h3>
            <p>A light dessert with fresh lemon flavor.</p>
            <strong>$5.99</strong>
          </article>
        </div>
      </section>

      <section className="content-section split" id="about" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">About us</p>
          <h2 id="about-title">A small restaurant with a simple booking flow</h2>
        </div>
        <p>
          The booking page was designed to be clear, accessible, and easy to use.
          Users can choose a date, time, number of guests, and occasion in one form.
        </p>
      </section>
    </>
  );
}

export default HomePage;
