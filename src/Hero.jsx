

function Hero({ search, setSearch }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-tag">FRESH FOOD • GREAT TASTE</span>

        <h1>
          Delicious Food,
          <br />
          <span>Delivered With Love.</span>
        </h1>

        <p>
          Discover delicious meals from your favourite restaurants.
          Fresh ingredients, amazing flavours, and great experiences.
        </p>

        <div className="hero-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search your favourite food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <a href="#menu">Find Food</a>
        </div>

        <div className="hero-features">
          <span>✓ Freshly Prepared</span>
          <span>✓ Quality Food</span>
          <span>✓ Great Taste</span>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900"
          alt="Fresh and delicious food"
        />
      </div>
    </section>
  );
}

export default Hero;
