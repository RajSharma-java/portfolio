import { PROFILE } from '../data/portfolioData';
import { Icon } from './Icon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {year} {PROFILE.name}. Built with React.</p>
        <a className="back-top" href="#top">
          Back to top <Icon name="arrow-up" />
        </a>
      </div>
    </footer>
  );
}
