import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Stethoscope, X, Menu, Sun, Moon, LogIn, User, LogOut, ChevronDown } from './icons';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const navLinkClasses = "text-on-surface-secondary hover:text-primary transition-colors duration-200";
  const activeNavLinkClasses = "text-primary font-semibold";

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses;
    
  const closeMenu = () => setIsMenuOpen(false);
  
  const handleLogout = () => {
    logout(() => {
        closeMenu();
        setIsProfileMenuOpen(false);
        navigate('/');
    });
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileMenuRef]);

  const AuthNavDesktop: React.FC = () => {
    if (isAuthenticated) {
        return (
            <div className="relative" ref={profileMenuRef}>
                <button onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} className="flex items-center gap-2 p-2 rounded-full text-on-surface-secondary hover:text-on-surface hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                    <User className="w-6 h-6" />
                    <span className="font-medium">{user?.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                        <NavLink to="/profile" className="block px-4 py-2 text-sm text-on-surface-secondary hover:bg-slate-100 dark:hover:bg-slate-700" onClick={() => setIsProfileMenuOpen(false)}>Profil</NavLink>
                        <NavLink to="/dashboard" className="block px-4 py-2 text-sm text-on-surface-secondary hover:bg-slate-100 dark:hover:bg-slate-700" onClick={() => setIsProfileMenuOpen(false)}>Dashboard</NavLink>
                        <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-700">Logout</button>
                    </div>
                )}
            </div>
        )
    }
    return (
        <>
            <NavLink to="/login" className="flex items-center gap-2 text-sm font-medium text-on-surface-secondary hover:text-primary transition-colors">
                <LogIn className="w-5 h-5"/>
                Login
            </NavLink>
            <NavLink 
              to="/register" 
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light transition-colors duration-200"
            >
              Înregistrează-te
            </NavLink>
        </>
    )
  }

  return (
    <header className="bg-surface shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <NavLink to="/" className="flex items-center gap-2 text-2xl font-bold text-primary" onClick={closeMenu}>
              <Stethoscope className="w-8 h-8" />
              <span>HealthBuddy</span>
            </NavLink>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <NavLink to="/" className={getNavLinkClass}>Acasă</NavLink>
            <NavLink to="/dashboard" className={getNavLinkClass}>Dashboard</NavLink>
            <NavLink to="/devices" className={getNavLinkClass}>Dispozitive</NavLink>
            <NavLink to="/blog" className={getNavLinkClass}>Blog</NavLink>
          </nav>
          <div className="hidden md:flex items-center space-x-4">
             <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-on-surface-secondary hover:text-on-surface hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
            </button>
            <AuthNavDesktop />
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-on-surface-secondary hover:text-on-surface hover:bg-gray-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-primary-light/50 text-primary-dark' : 'text-on-surface-secondary hover:bg-gray-50 dark:hover:bg-slate-700'}`} onClick={closeMenu}>Acasă</NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-primary-light/50 text-primary-dark' : 'text-on-surface-secondary hover:bg-gray-50 dark:hover:bg-slate-700'}`} onClick={closeMenu}>Dashboard</NavLink>
            <NavLink to="/devices" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-primary-light/50 text-primary-dark' : 'text-on-surface-secondary hover:bg-gray-50 dark:hover:bg-slate-700'}`} onClick={closeMenu}>Dispozitive</NavLink>
            <NavLink to="/blog" className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-primary-light/50 text-primary-dark' : 'text-on-surface-secondary hover:bg-gray-50 dark:hover:bg-slate-700'}`} onClick={closeMenu}>Blog</NavLink>
            
            <div className="border-t border-slate-200 dark:border-slate-700 my-2"></div>
            
            {isAuthenticated ? (
                <>
                    <NavLink to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-on-surface-secondary hover:bg-gray-50 dark:hover:bg-slate-700" onClick={closeMenu}>Profil</NavLink>
                    <button onClick={handleLogout} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-600 dark:text-red-400 hover:bg-gray-50 dark:hover:bg-slate-700">Logout</button>
                </>
            ) : (
                <>
                    <NavLink to="/login" className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-on-surface-secondary hover:bg-gray-50 dark:hover:bg-slate-700" onClick={closeMenu}>Login</NavLink>
                    <NavLink to="/register" className="block w-full text-center mt-2 px-3 py-2 rounded-md text-base font-medium text-white bg-primary hover:bg-primary-dark" onClick={closeMenu}>Înregistrează-te</NavLink>
                </>
            )}

            <div className="border-t border-slate-200 dark:border-slate-700 my-2"></div>
            <div className="flex justify-between items-center px-3 py-2">
                <span className="text-base font-medium text-on-surface-secondary">Schimbă tema</span>
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-on-surface-secondary hover:text-on-surface hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                    aria-label="Toggle theme"
                >
                    {theme === 'light' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
                </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;