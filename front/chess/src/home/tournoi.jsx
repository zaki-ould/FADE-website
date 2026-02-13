import React from 'react';

const TournamentsSection = ({ tournaments }) => {
  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('fr-FR', options);
  };

  // Format date range
  const formatDateRange = (start, end) => {
    if (!start || !end) return '';
    
    const startDate = new Date(start);
    const endDate = new Date(end);
    
    // If same month
    if (startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear()) {
      return `${startDate.getDate()}-${endDate.getDate()} ${startDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}`;
    }
    
    // Different months
    return `${formatDate(start)} - ${formatDate(end)}`;
  };

  // If no tournaments data is provided, show nothing
  if (!tournaments || tournaments.length === 0) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Prochains Tournois
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez les prochains tournois d'échecs en Algérie et participez aux compétitions nationales et internationales
            </p>
          </div>
          <p className="text-center text-gray-500">Aucun tournoi à venir pour le moment.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Prochains Tournois
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les prochains tournois d'échecs en Algérie et participez aux compétitions nationales et internationales
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tournaments.map((tournament) => (
            <div 
              key={tournament.id} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded-full mb-2">
                      {tournament.category || 'Tournoi'}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {tournament.nom}
                    </h3>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {/* Date and Place on same line */}
                  <div className="flex items-center text-gray-600">
                    <div className="flex items-center mr-6">
                      <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm">{formatDateRange(tournament.date_debut, tournament.date_fin)}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-sm">{tournament.location}</span>
                    </div>
                  </div>
                  
                  {/* PDF Download Button */}
                  {tournament.pdf_file && (
                    <div className="pt-3">
                      <a 
                        href={`http://127.0.0.1:8000${tournament.pdf_file}`}
                        download
                        className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-300 group/download"
                      >
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                          className="w-5 h-5"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                          <polyline points="10 9 9 9 8 9" />
                        </svg>
                        <span className="text-sm font-medium">Télécharger la fiche</span>
                        <svg 
                          className="w-4 h-4 opacity-0 group-hover/download:opacity-100 transition-opacity" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
       <div className="text-center mt-12">
  <a
    href="/tournaments"
    className="inline-flex items-center gap-2 px-8 py-3.5 bg-white border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 hover:border-blue-700 transition-all duration-300 font-medium shadow-sm hover:shadow"
  >
    <span>Voir tous les tournois</span>
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  </a>
</div>

      </div>
    </section>
  );
};

export default TournamentsSection;