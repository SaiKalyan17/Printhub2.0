import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section brand">
          <h2>The Print Hub</h2>
          <p>
            Premium printing solutions for businesses & individuals.
            Quality you can see. Trust you can feel.
          </p>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Services</h3>
          <ul>
            <li>Business Cards</li>
            <li>Flyers & Brochures</li>
            <li>Posters & Banners</li>
            <li>Certificates</li>
            <li>Custom Printing</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Categories</li>
            <li>Pricing</li>
            <li>Contact</li>
            <li>About Us</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <ul className="contact">
            <li>📍 Hyderabad, India</li>
            <li>📞 +91 7396832456</li>
            <li>✉️ support@theprinthub.in</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} The Print Hub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
