// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import {
  FaChevronDown,
  FaBars,
  FaTimes,
  FaChevronRight,
} from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';


const logo = '/thinksoft.jpg';

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
};

const MegaDropdown = ({ items, visible, onEnter, onLeave, closeMobileMenu }) => {
  const navigate = useNavigate();
  
  const handleItemClick = (item, e) => {
    if (item.to?.startsWith('#')) {
      e.preventDefault();
      scrollToSection(item.to.substring(1));
      closeMobileMenu();
    } else if (item.to) {
      navigate(item.to);
      closeMobileMenu();
    }
  };

  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`absolute left-1/2 -translate-x-1/2 z-10 w-screen max-w-2xl p-6 bg-white shadow-xl rounded-xl transition-all duration-300 ease-in-out ${
        visible ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
      }`}
      style={{ top: '72px' }}
    >
      <div className="grid grid-cols-1 gap-2">
        {items.map((item, i) => (
          <button
            key={i}
            onClick={(e) => handleItemClick(item, e)}
            className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 border-l-2 border-transparent hover:border-blue-600"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

const MobileDropdown = ({ label, items, isOpen, onClick, closeMobileMenu }) => {
  const navigate = useNavigate();

  const handleItemClick = (to) => {
    navigate(to);
    closeMobileMenu();
  };

  return (
    <div className="border-b border-gray-100 pb-4">
      <button
        onClick={onClick}
        className="flex items-center justify-between w-full text-left px-4 py-3 text-base font-semibold text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
      >
        {label}
        <FaChevronDown 
          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      {isOpen && (
        <div className="mt-2 space-y-1">
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => handleItemClick(item.to)}
              className="block w-full text-left py-2 px-6 text-base text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors duration-200 border-l-2 border-transparent hover:border-blue-600"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const hoverTimeout = useRef(null);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileOpenDropdown(null);
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      setTimeout(() => scrollToSection(id), 100);
    }
  }, [location]);

  // Fixed menu items with correct paths
  const menuItems = [
    {
      label: 'Who we are',
      items: [
        { label: 'About', to: '/about' },
        { label: 'Life at ThinkSoft', to: '/life' },
        { label: 'Careers', to: '/careers' },
      ],
    },
    {
      label: 'What we do',
      items: [
        { label: 'Data Platform', to: '/services/data-platform' },
        { label: 'Enterprise AI', to: '/services/enterprise-ai' },
        { label: 'Cloud Consulting', to: '/services/cloud-consulting' },
        { label: 'Power Apps', to: '/services/power-apps' },
      ],
    },
    {
      label: 'How we work',
      items: [
        { label: 'Retail', to: '/industries/retail' },
        { label: 'Fintech', to: '/industries/fintech' },
        { label: 'News', to: '/news' },
        { label: 'Case Studies', to: '/case-studies' },
      ],
    },
 
    {
      label: 'Resources',
      items: [
        { label: 'Blogs', to: '/resources/blogs' },
        { label: 'Whitepapers', to: '/resources/whitepapers' },
        { label: 'News', to: '/resources/news' },
        { label: 'Events', to: '/resources/events' },
      ],
    },
    {
      label: 'Solutions',
      items: [
        { label: 'Finsol', to: '/solutions/finsol' },
        { label: 'E-Health', to: '/solutions/e-health' },
        { label: 'POS', to: '/solutions/pos' },
        { label: 'Task Manager', to: '/solutions/task-manager' },
      ],
    },
  ];

  // Desktop hover functions
  const openDropdown = (index) => {
    if (window.innerWidth >= 1024) {
      clearTimeout(hoverTimeout.current);
      setActiveDropdown(index);
    }
  };

  const closeDropdown = () => {
    if (window.innerWidth >= 1024) {
      clearTimeout(hoverTimeout.current);
      hoverTimeout.current = setTimeout(() => setActiveDropdown(null), 200);
    }
  };

  // Mobile click functions
  const toggleMobileDropdown = (index) => {
    setMobileOpenDropdown(mobileOpenDropdown === index ? null : index);
  };

  // Handle direct navigation
  const handleNavigation = (path) => {
    navigate(path);
    closeMobileMenu();
  };

  // Handle logo click - navigate to home
  const handleLogoClick = () => {
    navigate('/');
    closeMobileMenu();
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
        setMobileOpenDropdown(null);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white text-gray-900 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-15">
          {/* Logo - Now using Link component for better accessibility */}
          <Link 
            to="/"
            onClick={handleLogoClick}
            className="flex items-center focus:outline-none"
          >
            <img src={logo} alt="ThinkSoft" className="h-15 w-auto" />
            <span className="ml-3 text-xl font-bold text-gray-900">ThinkSoft</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-10">
            {menuItems.map((menu, idx) => (
              <div
                key={idx}
                className="relative"
                onMouseEnter={() => openDropdown(idx)}
                onMouseLeave={closeDropdown}
              >
                <div className="flex items-center cursor-pointer text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-200 py-2">
                  {menu.label} 
                  <FaChevronDown className="ml-1 h-3 w-3 transition-transform duration-200" />
                </div>
                <MegaDropdown
                  items={menu.items}
                  visible={activeDropdown === idx}
                  onEnter={() => openDropdown(idx)}
                  onLeave={closeDropdown}
                  closeMobileMenu={closeMobileMenu}
                />
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
            <button 
              onClick={() => handleNavigation('/contact')}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-semibold flex items-center hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Let's talk 
              <FaChevronRight className="ml-2 h-4 w-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 max-h-screen overflow-y-auto">
          <div className="px-4 py-6">
            {menuItems.map((menu, i) => (
              <MobileDropdown
                key={i}
                label={menu.label}
                items={menu.items}
                isOpen={mobileOpenDropdown === i}
                onClick={() => toggleMobileDropdown(i)}
                closeMobileMenu={closeMobileMenu}
              />
            ))}
            
            {/* Contact CTA */}
            <div className="pt-4 border-t border-gray-200 mt-4">
              <button 
                onClick={() => handleNavigation('/contact')}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold flex items-center justify-center hover:bg-blue-700 transition-all duration-200"
              >
                Let's talk
                <FaChevronRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;