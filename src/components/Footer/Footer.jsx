import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">

        <div>
          <h4>Company</h4>
          <p>Home</p>
          <p>Studio</p>
          <p>Service</p>
          <p>Blog</p>
        </div>

        <div>
          <h4>Terms & Policies</h4>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Explore</p>
        </div>

        <div>
          <h4>Follow Us</h4>
          <p>Instagram</p>
          <p>LinkedIn</p>
          <p>Youtube</p>
          <p>Twitter</p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>1458 W Fulton St.</p>
          <p>Chicago, IL</p>
          <p>+123456789</p>
          <p>info@elementum.com</p>
        </div>

      </div>

      <p className="copyright">
        ©2023 Elementum. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;