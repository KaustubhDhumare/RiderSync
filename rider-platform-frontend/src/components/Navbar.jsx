// src/components/Navbar.jsx
import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  return (
    <nav className="fixed w-full z-50 bg-background/75 backdrop-blur-xl border-b border-white/[0.08] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-3 group">
            <img
              src="/ridersync-logo.png"
              alt="RiderSync Logo"
              className="h-10 w-10 rounded-xl object-cover border border-white/10 shadow-md group-hover:scale-105 transition-transform duration-200"
            />
            <span className="text-2xl font-extrabold tracking-tight text-textMain">
              Rider<span className="text-primary">Sync</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="/#features"
              className="text-sm font-medium text-textMuted hover:text-textMain transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all after:duration-300"
            >
              Features
            </a>
            <a
              href="/#how-it-works"
              className="text-sm font-medium text-textMuted hover:text-textMain transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all after:duration-300"
            >
              How it Works
            </a>
            <div className="flex items-center space-x-3 ml-4 border-l border-white/[0.08] pl-8">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="text-sm font-semibold text-textMain hover:text-primary px-4 py-2.5 rounded-xl hover:bg-white/[0.04] transition-all"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="bg-surface hover:bg-surfaceElevated border border-white/[0.08] text-textMain text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-semibold text-textMain hover:text-primary px-4 py-2.5 rounded-xl hover:bg-white/[0.04] transition-all"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="bg-primary hover:bg-secondary text-background text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20 hover:-translate-y-0.5"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="p-2 rounded-xl bg-surface/80 border border-white/[0.08] text-textMuted hover:text-textMain transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-white/[0.08] px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-fade-in">
          <a
            href="/#features"
            onClick={() => setIsOpen(false)}
            className="block text-textMuted hover:text-textMain hover:bg-white/[0.04] px-3 py-2.5 rounded-xl transition-colors font-medium"
          >
            Features
          </a>
          <a
            href="/#how-it-works"
            onClick={() => setIsOpen(false)}
            className="block text-textMuted hover:text-textMain hover:bg-white/[0.04] px-3 py-2.5 rounded-xl transition-colors font-medium"
          >
            How it Works
          </a>
          <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-3">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="block text-center text-textMain bg-background py-3 rounded-xl border border-white/[0.08] font-semibold"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-center bg-primary text-background font-bold py-3 rounded-xl"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block text-center text-textMain bg-background py-3 rounded-xl border border-white/[0.08] font-semibold"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block text-center bg-primary text-background font-bold py-3 rounded-xl shadow-lg shadow-primary/20"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
