import { Footer } from './Footer';
import { Header } from './Header';
import { WhatsAppFloat } from './WhatsAppFloat';
import './Layout.css';

export const Layout = ({ children }) => {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="app-shell__main">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};
