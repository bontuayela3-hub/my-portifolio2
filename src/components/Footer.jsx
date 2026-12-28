import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { brand } = portfolioData;

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__identity">
            <a href="#home" className="footer__name" onClick={scrollToTop}>
              {brand.name}
            </a>
            <p className="footer__subtitle">{brand.footerSubtitle}</p>
          </div>

          <div className="footer__links">
            <a href={`mailto:${brand.email}`} className="footer__link">
              EMAIL
            </a>
            <a
              href={brand.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              GITHUB
            </a>
            <a href="#home" className="footer__link" onClick={scrollToTop}>
              BACK TO TOP
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">{brand.copyright}</p>
          <p className="footer__built">{brand.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
