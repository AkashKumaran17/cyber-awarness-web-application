import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Chatbot } from './components/Chatbot';
import { Footer } from './components/Footer';
import { SignUp } from './pages/SignUp';
import { SignIn } from './pages/SignIn';
import { Home } from './pages/Home';
import { CyberThreats } from './pages/CyberThreats';
import { CyberLaws } from './pages/CyberLaws';
import { PasswordTools } from './pages/PasswordTools';
import { Malware } from './pages/Malware';
import { Incidents } from './pages/Incidents';
import { Learning } from './pages/Learning';
import { Emergency } from './pages/Emergency';
import { authService } from './lib/auth';
import { User } from './lib/types';

type Page =
  | 'signin'
  | 'signup'
  | 'home'
  | 'threats'
  | 'laws'
  | 'password-tools'
  | 'malware'
  | 'incidents'
  | 'learning'
  | 'emergency';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('signin');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setCurrentPage('home');
    }
  }, []);

  const handleSignIn = (user: User) => {
    setUser(user);
  };

  const handleSignOut = () => {
    authService.signOut();
    setUser(null);
    setCurrentPage('signin');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const renderPage = () => {
    if (!user && currentPage !== 'signin' && currentPage !== 'signup') {
      return <SignIn onNavigate={handleNavigate} onSignIn={handleSignIn} />;
    }

    switch (currentPage) {
      case 'signin':
        return <SignIn onNavigate={handleNavigate} onSignIn={handleSignIn} />;
      case 'signup':
        return <SignUp onNavigate={handleNavigate} />;
      case 'home':
        return user ? <Home user={user} onNavigate={handleNavigate} /> : null;
      case 'threats':
        return <CyberThreats />;
      case 'laws':
        return <CyberLaws />;
      case 'password-tools':
        return <PasswordTools />;
      case 'malware':
        return <Malware />;
      case 'incidents':
        return <Incidents />;
      case 'learning':
        return <Learning />;
      case 'emergency':
        return <Emergency />;
      default:
        return <SignIn onNavigate={handleNavigate} onSignIn={handleSignIn} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {user && (
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          user={user}
          onSignOut={handleSignOut}
        />
      )}
      <main className="flex-1">
        {renderPage()}
      </main>
      <Chatbot />
      <Footer />
    </div>
  );
}

export default App;
