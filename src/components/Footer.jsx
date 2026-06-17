/**
 * Footer with author details and Digital Heroes link
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__details">
          <h2 className="footer__heading">Developer Details</h2>
          <dl className="footer__list">
            <div className="footer__item">
              <dt>Full Name:</dt>
              <dd>Rajesh Ananta Patil</dd>
            </div>
            <div className="footer__item">
              <dt>Email:</dt>
              <dd>
                <a href="mailto:rajeshpatil222001@gmail.com">rajeshpatil222001@gmail.com</a>
              </dd>
            </div>
            <div className="footer__item">
              <dt>GitHub:</dt>
              <dd>
                <a
                  href="https://github.com/Tejraj0319"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/Tejraj0319
                </a>
              </dd>
            </div>
            <div className="footer__item">
              <dt>Portfolio:</dt>
              <dd>
                <a
                  href="https://courageous-tartufo-48976b.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  courageous-tartufo-48976b.netlify.app
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="footer__actions">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--digital-heroes"
          >
            Built for Digital Heroes
          </a>
        </div>

        <p className="footer__copyright">
          © {new Date().getFullYear()} Secure Password Generator. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
