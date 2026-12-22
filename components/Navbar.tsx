import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Handle scroll and route-based state
  useEffect(() => {
    // Inner pages: ALWAYS Solid Nav State immediately
    if (!isHomePage) {
      setIsScrolled(true);
      return;
    }

    // Home page: Scroll detection
    const handleScroll = () => {
      // Transition to solid slightly before leaving hero to prevent white-on-white text issues
      setIsScrolled(window.scrollY > 80);
    };

    // Initial check for Home
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  // Styles Definition
  // Solid: Brand colour, pill shape, soft shadow
  const solidStateClass = 'bg-[#134443] shadow-lg border border-white/10 py-3';
  
  // Transparent: No background, larger padding for hero
  const transparentStateClass = 'bg-transparent py-5 border-transparent shadow-none';
  
  // Determine active class based on logic
  const activeNavClass = (!isHomePage || isScrolled) ? solidStateClass : transparentStateClass;

  // Helper to get active link class
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) => 
    `text-[13px] 2xl:text-sm font-medium tracking-wide px-3 2xl:px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap shrink-0 ${
      isActive 
        ? 'text-[#C8F16B] bg-white/5' 
        : `text-[#F6F5EF] hover:bg-white/10 hover:text-white ${isHomePage && !isScrolled ? 'drop-shadow-sm' : ''}`
    }`;

  return (
    <nav 
      className={`
        fixed top-6 left-0 right-0 mx-auto w-[92%] lg:w-[96%] max-w-[1450px] z-50 flex justify-center transition-all duration-300 ease-in-out rounded-full
        ${activeNavClass}
      `}
    >
      <div className="w-full px-6 md:px-8 flex items-center justify-between">
        
        {/* LEFT NAV GROUP */}
        <div className="hidden xl:flex flex-1 min-w-0 items-center gap-0.5 justify-start">
          <NavLink to="/" end className={getNavLinkClass}>Home</NavLink>
          <NavLink to="/about" className={getNavLinkClass}>About</NavLink>
          <NavLink to="/board-advisory" className={getNavLinkClass}>Board Advisory</NavLink>
          <NavLink to="/services" className={getNavLinkClass}>Services</NavLink>
          <NavLink to="/keynotes" className={getNavLinkClass}>Keynotes</NavLink>
          <NavLink to="/awards" className={getNavLinkClass}>Awards</NavLink>
        </div>

        {/* CENTER LOGO */}
 <NavLink to="/" aria-label="Dr. Usman Zafar – home" className="flex justify-center w-full xl:w-auto shrink-0 xl:px-6 group">
           <img 
             src="/logo-new.webp"
             alt="usmanzafar.com"
             width="120" height="64"
             className={`h-12 md:h-16 w-auto object-contain transition-all duration-300 ${isHomePage && !isScrolled ? 'drop-shadow-lg' : ''}`}
           />
        </NavLink>

        {/* RIGHT NAV GROUP */}
        <div className="hidden xl:flex flex-1 min-w-0 items-center gap-0.5 justify-end">
          <NavLink to="/books" className={getNavLinkClass}>Books</NavLink>
          <NavLink to="/aria" className={getNavLinkClass}>Aria</NavLink>
          <NavLink to="/blogs" className={getNavLinkClass}>Insights</NavLink>
          <NavLink to="/execution-brief" className={getNavLinkClass}>Newsletter</NavLink>
          <NavLink to="/media" className={getNavLinkClass}>Media</NavLink>
          
          <NavLink 
            to="/contact" 
            className="ml-2 2xl:ml-4 px-5 2xl:px-6 py-2.5 text-[13px] 2xl:text-sm font-semibold bg-[#C8F16B] text-[#134443] rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(200,241,107,0.2)] whitespace-nowrap shrink-0"
          >
            Book a Call
          </NavLink>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="xl:hidden absolute right-6">
          <button onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen} className="text-[#F6F5EF] p-2 hover:text-[#C8F16B] transition-colors drop-shadow-md">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-3 bg-[#134443] border border-white/10 xl:hidden flex flex-col p-6 space-y-1 max-h-[75vh] overflow-y-auto shadow-2xl animate-fade-in z-40 rounded-[24px]">
          {NAV_ITEMS.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `text-base font-medium py-2 ${isActive ? 'text-[#C8F16B]' : 'text-[#F6F5EF]'}`}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-center w-full py-3 bg-[#C8F16B] text-[#134443] font-bold rounded-xl mt-2">
            Book a Call
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;