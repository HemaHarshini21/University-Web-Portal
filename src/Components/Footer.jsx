function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* University Info */}
        <div className="footer-section">
          <h3>University Portal</h3>
          <p>
            Empowering students with quality education, innovation, and
            industry-ready skills.
          </p>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📍 123 Knowledge Park, Chennai, India</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 info@universityportal.edu</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>About</p>
          <p>Courses</p>
          <p>Login</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 University Portal | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;
