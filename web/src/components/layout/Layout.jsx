import { Outlet } from 'react-router-dom';
import { Header } from './Header.jsx';
import { Footer } from './Footer.jsx';
import { WhatsAppButton } from './WhatsAppButton.jsx';
import { ChatbotWidget } from './ChatbotWidget.jsx';
import { ScrollToTopButton } from './ScrollToTopButton.jsx';
import { ScrollToTopOnNavigate } from './ScrollToTopOnNavigate.jsx';
import { DynamicFavicon } from './DynamicFavicon.jsx';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTopOnNavigate />
      <DynamicFavicon />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <ChatbotWidget />
      <ScrollToTopButton />
    </div>
  );
}
