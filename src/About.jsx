

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900"
          alt="Restaurant food preparation"
          loading="lazy"
        />
      </div>

      <div className="about-content">
        <span className="section-tag">ABOUT FOODZONE</span>
        <h2>Good Food Brings People Together.</h2>

        <p>
          We believe every meal should be a memorable experience.
          Our platform brings restaurants and delicious food options
          together in one place.
        </p>

        <p>
          Explore our menu, discover your favourite dishes, and enjoy
          the taste of great food.
        </p>

        <a href="#menu" className="about-button">
          Explore Our Menu
        </a>
      </div>
    </section>
  );
}

export default About;
