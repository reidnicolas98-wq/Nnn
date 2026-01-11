import { Link, useLocation } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useRegistrationStore } from '@/store/registrationStore';

export default function Header() {
  const location = useLocation();
  const { registeredUser, isRegistered, clearRegistration } = useRegistrationStore();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    clearRegistration();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm">
      <div className="max-w-[120rem] mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-primaryForeground font-heading text-2xl tracking-wider">
          TRIUNE DELTA +
        </Link>
        
        <nav className="bg-secondary/10 backdrop-blur-md rounded-full px-8 py-3">
          <ul className="flex items-center gap-8">
            <li>
              <Link 
                to="/" 
                className={`text-sm font-paragraph transition-colors ${
                  isActive('/') ? 'text-accentcyan' : 'text-primaryForeground hover:text-accentcyan'
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/ai-examples" 
                className={`text-sm font-paragraph transition-colors ${
                  isActive('/ai-examples') ? 'text-accentcyan' : 'text-primaryForeground hover:text-accentcyan'
                }`}
              >
                Examples
              </Link>
            </li>
            <li>
              <Link 
                to="/ai-tools" 
                className={`text-sm font-paragraph transition-colors ${
                  isActive('/ai-tools') ? 'text-accentcyan' : 'text-primaryForeground hover:text-accentcyan'
                }`}
              >
                Tools
              </Link>
            </li>
            <li>
              <Link 
                to="/ai-capabilities" 
                className={`text-sm font-paragraph transition-colors ${
                  isActive('/ai-capabilities') ? 'text-accentcyan' : 'text-primaryForeground hover:text-accentcyan'
                }`}
              >
                Capabilities
              </Link>
            </li>
            <li>
              <Link 
                to="/ai-agent-builder" 
                className={`text-sm font-paragraph transition-colors ${
                  isActive('/ai-agent-builder') ? 'text-accentcyan' : 'text-primaryForeground hover:text-accentcyan'
                }`}
              >
                Builder
              </Link>
            </li>
            <li>
              <Link 
                to="/machine-learning" 
                className={`text-sm font-paragraph transition-colors ${
                  isActive('/machine-learning') ? 'text-accentcyan' : 'text-primaryForeground hover:text-accentcyan'
                }`}
              >
                ML
              </Link>
            </li>
            
            {/* ... keep existing code (conditional Register link and user menu) ... */}
            {!isRegistered && (
              <li>
                <Link 
                  to="/register" 
                  className={`text-sm font-paragraph transition-colors ${
                    isActive('/register') ? 'text-accentcyan' : 'text-primaryForeground hover:text-accentcyan'
                  }`}
                >
                  Register
                </Link>
              </li>
            )}

            {isRegistered && registeredUser && (
              <li className="flex items-center gap-4 pl-4 border-l border-primaryForeground/20">
                <div className="text-right">
                  <p className="text-sm font-heading text-accentcyan">
                    {registeredUser.firstName} {registeredUser.lastName}
                  </p>
                  <p className="text-xs font-paragraph text-primaryForeground/70">
                    Trial Active
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-sm font-paragraph text-primaryForeground hover:text-accentcyan transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
