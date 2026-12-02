import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Machines from './components/Machines';
import About from './components/About';
import Owner from './components/Owner';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import Gallery from './components/Gallery';
import Offer from './components/Offer';
import Reviews from './components/Reviews';
import MobileBookBar from './components/MobileBookBar';
import Packages from './components/Packages';

// After "Sign in with Google", Supabase sends the browser back with the sign-in
// result in the URL (#access_token=... or error=...) instead of #AdminPanel.
// Treat that as an admin-page visit so the result is not lost on the home page.
const readAuthReturn = () => {
  const hash = window.location.hash.replace(/^#/, '');
  const hashParams = new URLSearchParams(hash.includes('=') ? hash.replace(/^AdminPanel[#&?]?/, '') : '');
  const queryParams = new URLSearchParams(window.location.search);
  const error =
    hashParams.get('error_description') ||
    queryParams.get('error_description') ||
    hashParams.get('error') ||
    queryParams.get('error');
  const isReturn = hashParams.has('access_token') || queryParams.has('code') || !!error;
  return { isReturn, error: error ? error.replace(/\+/g, ' ') : null };
};

const isAdminHash = () => window.location.hash.startsWith('#AdminPanel');
const isGalleryHash = () => window.location.hash === '#gallery';

const App: React.FC = () => {
  const [authReturn] = React.useState(readAuthReturn);
  const [isAdminPage, setIsAdminPage] = React.useState(isAdminHash() || authReturn.isReturn);
  const [isGalleryPage, setIsGalleryPage] = React.useState(isGalleryHash());

  React.useEffect(() => {
    const handleHashChange = () => {
      // Supabase clears the sign-in tokens from the URL once it has read them.
      // Stay on the admin page when that happens instead of dropping to the home page.
      if (authReturn.isReturn && (window.location.hash === '' || window.location.hash === '#')) {
        window.history.replaceState(null, '', `${window.location.pathname}#AdminPanel`);
        setIsAdminPage(true);
        return;
      }
      setIsAdminPage(isAdminHash());
      const nowGallery = isGalleryHash();
      setIsGalleryPage((wasGallery) => {
        if (wasGallery !== nowGallery) window.scrollTo(0, 0);
        return nowGallery;
      });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [authReturn.isReturn]);

  if (isAdminPage) {
    return (
      <div className="min-h-screen bg-cream-50 selection:bg-sage-200 selection:text-sage-900">
        <AdminPanel initialAuthError={authReturn.error} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden selection:bg-sage-200 selection:text-sage-900">
      <Navbar />
      {isGalleryPage ? (
        <main>
          <Gallery />
          <Contact />
        </main>
      ) : (
        <main>
          <Hero />
          <Offer />
          <Services />
          <Packages />
          <Machines />
          <About />
          <Owner />
          <Reviews />
          <Contact />
        </main>
      )}
      <MobileBookBar />
    </div>
  );
};

export default App;
