


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h2>🍽️ FoodZone</h2>
          <p>
            Bringing delicious food and great restaurant experiences
            together.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#menu">Our Menu</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: support@foodzone.com</p>
          <p>Location: Hyderabad, India</p>
        </div>
      </div>

      <div className="copyright">
        <p>
          © {new Date().getFullYear()} FoodZone. All Rights Reserved.
        </p>
        <p>Designed with ❤️ for food lovers.</p>
      </div>
    </footer>
  );
}

export default Footer;
