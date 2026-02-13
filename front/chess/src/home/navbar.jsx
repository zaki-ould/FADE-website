import React, { useState } from 'react';
import logo from '../assets/images.jpeg';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo on the left */}
          <div className="flex-shrink-0 ">
            <a href="/" className="flex items-center">
              <img 
                src={logo}
                alt="Fédération Algérienne des Échecs" 
                className="h-12 w-auto ml-10"
              />
            </a>
          </div>

          {/* Navigation items in the center */}
          <nav className="hidden md:flex flex-1 justify-center ">
            <ul className="flex space-x-8 items-center">
              <li>
                <Link 
                  to="/tournaments" 
                  className="text-gray-800 hover:text-blue-600 px-3 py-2 text-lg font-medium transition-colors"
                >Tournois</Link>
              </li>
              
              {/* Équipe Nationale Dropdown */}
              <Link 
                  to="/team" 
                  className="text-gray-800 hover:text-blue-600 px-3 py-2 text-lg font-medium transition-colors"
                >
                  Equipe nationale
                </Link>
              
              
              <li>
                <Link 
                  to="/arbitres" 
                  className="text-gray-800 hover:text-blue-600 px-3 py-2 text-lg font-medium transition-colors"
                >
                  Arbitres
                </Link>
              </li>
              
              <li>
                <Link 
                  to="/leagues" 
                  className="text-gray-800 hover:text-blue-600 px-3 py-2 text-lg font-medium transition-colors"
                >
                  Leagues
                </Link>
              </li>

             <li>
                <Link 
                  to="/clubs" 
                  className="text-gray-800 hover:text-blue-600 px-3 py-2 text-lg font-medium transition-colors"
                >
                  Clubs
                </Link>
              </li>
              
              <li>
                <Link 
                  to="/joueurs" 
                  className="text-gray-800 hover:text-blue-600 px-3 py-2 text-lg font-medium transition-colors"
                >Joueurs</Link>
               
              </li>
               <li>
                <Link 
                  to="/about_us" 
                  className="text-gray-800 hover:text-blue-600 px-3 py-2 text-lg font-medium transition-colors"
                >À propos</Link>
               
              </li>
            </ul>
          </nav>

         
        </div>

        

        {/* Mobile menu */}
        {activeDropdown === 'mobile' && (
          <div className="md:hidden mt-4 pb-4">
            <a href="#" className="block px-3 py-2 text-gray-800 hover:bg-blue-50 rounded-md">Accueil</a>
            
            <div className="mt-1">
              <button 
                onClick={() => toggleDropdown('mobile-equipe')}
                className="w-full flex justify-between items-center px-3 py-2 text-gray-800 hover:bg-blue-50 rounded-md"
              >
                Équipe Nationale
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {activeDropdown === 'mobile-equipe' && (
                <div className="ml-4 mt-1">
                  <a href="#" className="block px-3 py-2 text-gray-800 hover:bg-blue-50 rounded-md">Équipe Senior</a>
                  <a href="#" className="block px-3 py-2 text-gray-800 hover:bg-blue-50 rounded-md">Équipe Junior</a>
                  <a href="#" className="block px-3 py-2 text-gray-800 hover:bg-blue-50 rounded-md">Équipe Féminine</a>
                  <a href="#" className="block px-3 py-2 text-gray-800 hover:bg-blue-50 rounded-md">Palmarès</a>
                </div>
              )}
            </div>
            
            
            
            <a href="#" className="block px-3 py-2 text-gray-800 hover:bg-blue-50 rounded-md">Contact</a>
            <a href="#" className="block px-3 py-2 mt-2 text-center text-white bg-blue-600 rounded-md hover:bg-blue-700">Connexion</a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;