import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-logo">
              <span className="footer-name">Muhammad Kashaf Ul Haq</span>
            </div>
          </div>

          <div className="footer-right">
            <p className="footer-text">
              © {currentYear} · Full Stack · Mobile · AI
            </p>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-credit">
            Designed & Built with <span className="gold-text">precision</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
