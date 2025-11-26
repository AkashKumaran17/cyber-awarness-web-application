import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { User } from '../lib/types';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  user: User | null;
  onSignOut: () => void;
}

export function Navbar({ currentPage, onNavigate, user, onSignOut }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = user
    ? [
        { id: 'home', label: 'Home' },
        { id: 'threats', label: 'Cyber Threats' },
        { id: 'laws', label: 'Cyber Laws' },
        { id: 'password-tools', label: 'Password Tools' },
        { id: 'malware', label: 'Malware' },
  { id: 'incidents', label: 'Incidents' },
  { id: 'learning', label: 'Learning' },
  { id: 'emergency', label: 'Emergency' },
      ]
    : [
        { id: 'signin', label: 'Sign In' },
        { id: 'signup', label: 'Sign Up' },
      ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-cyan-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick(user ? 'home' : 'signin')}>
            <Shield className="h-8 w-8 text-cyan-400 mr-2" />
            <span className="text-xl font-bold glow">CyberAware</span>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? 'bg-cyan-500/20 text-cyan-400 border-glow'
                    : 'text-gray-300 hover:bg-cyan-500/10 hover:text-cyan-400'
                }`}
              >
                {item.label}
              </button>
            ))}
            {user && (
              <div className="flex items-center ml-4 space-x-3">
                <span className="text-green-400 text-sm">{user.name}</span>
                <button
                  onClick={onSignOut}
                  className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all duration-300"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          <button
            className="md:hidden text-cyan-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-cyan-500/30 bg-black/95">
          <div className="px-4 py-2 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'text-gray-300 hover:bg-cyan-500/10 hover:text-cyan-400'
                }`}
              >
                {item.label}
              </button>
            ))}
            {user && (
              <div className="pt-3 border-t border-cyan-500/30 mt-2">
                <div className="text-green-400 text-sm px-4 py-2">{user.name}</div>
                <button
                  onClick={onSignOut}
                  className="w-full text-left px-4 py-3 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all duration-300"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
