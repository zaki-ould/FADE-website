import React from 'react';
import './LogoCarousel.css';

const LogoCarousel = ({ leagues }) => {
  // Use the leagues data if provided, otherwise use sample data
  const displayLeagues = leagues || [
    { id: 1, libelle: 'Ministry of Sports', logo: '/media/leagues/logo1.png' },
    { id: 2, libelle: 'Algerian Olympic Committee', logo: '/media/leagues/logo2.png' },
    { id: 3, libelle: 'Chess Federation Africa', logo: '/media/leagues/logo3.png' },
    { id: 4, libelle: 'Algiers Sports Council', logo: '/media/leagues/logo4.png' },
    { id: 5, libelle: 'National Youth Foundation', logo: '/media/leagues/logo5.png' },
    { id: 6, libelle: 'Algerian Chess Clubs', logo: '/media/leagues/logo6.png' },
  ];

  return (
    <section className="logo-carousel-container text-gray-800 py-12 px-4">
      <h2 className="text-3xl font-bold mb-8 text-center">Nos Ligues & Partenaires</h2>
      
      <div className="logo-carousel">
        <div className="logo-carousel-track">
          {/* Original logos from API */}
          {displayLeagues.map((league) => (
            <div key={league.id} className="logo-item">
              <img 
                src={league.logo ? `http://127.0.0.1:8000${league.logo}` : '/default-logo.png'} 
                alt={league.libelle || league.name} 
                className="h-20 object-contain"
                title={league.libelle || league.name}
              />
            </div>
          ))}
          
          {/* Duplicated logos for seamless looping effect */}
          {displayLeagues.map((league) => (
            <div key={`duplicate-${league.id}`} className="logo-item">
              <img 
                src={league.logo ? `http://127.0.0.1:8000${league.logo}` : '/default-logo.png'} 
                alt={league.libelle || league.name} 
                className="h-20 object-contain"
                title={league.libelle || league.name}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCarousel;