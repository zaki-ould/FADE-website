import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../home/navbar"
import { 
  Users, 
  Trophy, 
  Flag, 
  Award, 
  Target, 
  Star, 
  ChevronRight,
  ChevronLeft,
  Crown,
  Calendar,
  MapPin,
  Filter,
  Search,
  Shield,
  User,
  Venus,
  Mars
} from 'lucide-react'

function NationalTeamPage() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTeam, setActiveTeam] = useState("all"); // all, team id, or team type
  const [genderFilter, setGenderFilter] = useState("all"); // all, male, female
  const [currentPage, setCurrentPage] = useState(0);
  const playersPerPage = 3;

  // Fetch national teams data from Django API
  useEffect(() => {
    const fetchNationalTeams = async () => {
      try {
        setLoading(true);
        
        // Fetch national teams with players included
        const teamsResponse = await fetch('http://127.0.0.1:8000/api/national-teams/');
        if (!teamsResponse.ok) {
          throw new Error(`HTTP error! status: ${teamsResponse.status}`);
        }
        const teamsData = await teamsResponse.json();
        setTeams(teamsData);
        
      } catch (error) {
        console.error('Error fetching national teams:', error);
        setError('Erreur lors du chargement des équipes nationales. Veuillez réessayer.');
      } finally {
        setLoading(false);
      }
    };

    fetchNationalTeams();
  }, []);

  // Get all players from all teams
  const getAllPlayers = () => {
    return teams.flatMap(team => 
      team.players.map(player => ({
        ...player,
        teamId: team.id,
        teamName: team.name,
        teamType: team.team_type
      }))
    );
  };

  // Get players for the selected team
  const getPlayersForTeam = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    if (!team) return [];
    
    return team.players.map(player => ({
      ...player,
      teamId: team.id,
      teamName: team.name,
      teamType: team.team_type
    }));
  };

  // Filter players based on selected team and gender
  const getFilteredPlayers = () => {
    let players = [];
    
    if (activeTeam === "all") {
      players = getAllPlayers();
    } else if (activeTeam === "senior") {
      // Get all senior teams players
      teams.forEach(team => {
        if (team.team_type === "SENIOR") {
          players.push(...team.players.map(p => ({
            ...p,
            teamId: team.id,
            teamName: team.name,
            teamType: team.team_type
          })));
        }
      });
    } else if (activeTeam === "junior") {
      // Get all junior teams players
      teams.forEach(team => {
        if (team.team_type === "JUNIOR") {
          players.push(...team.players.map(p => ({
            ...p,
            teamId: team.id,
            teamName: team.name,
            teamType: team.team_type
          })));
        }
      });
    } else {
      // Get players for specific team
      players = getPlayersForTeam(parseInt(activeTeam));
    }

    // Apply gender filter
    if (genderFilter !== "all") {
      players = players.filter(player => 
        genderFilter === "male" ? player.sex === "M" : player.sex === "F"
      );
    }

    return players;
  };

  const filteredPlayers = getFilteredPlayers();
  
  // Calculate total pages
  const totalPages = Math.max(1, Math.ceil(filteredPlayers.length / playersPerPage));

  // Navigation functions
  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Reset current page when filters change
  useEffect(() => {
    setCurrentPage(0);
  }, [activeTeam, genderFilter]);

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Non spécifiée';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (error) {
      return dateString;
    }
  };

  // Calculate age from birth date
  const calculateAge = (dateString) => {
    if (!dateString) return null;
    
    try {
      const birthDate = new Date(dateString);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      
      return age;
    } catch (error) {
      return null;
    }
  };

  // Get title display name
  const getTitleDisplay = (title) => {
    switch (title) {
      case 'GM':
        return 'Grand Maître';
      case 'IM':
        return 'Maître International';
      case 'FM':
        return 'Maître FIDE';
      case 'CM':
        return 'Maître Candidat';
      case 'WGM':
        return 'Grand Maître Femme';
      case 'WIM':
        return 'Maître International Femme';
      case 'WFM':
        return 'Maître FIDE Femme';
      case 'WCM':
        return 'Maître Candidat Femme';
      default:
        return 'Joueur';
    }
  };

  // Get title badge color
  const getTitleBadgeColor = (title) => {
    switch (title) {
      case 'GM':
      case 'WGM':
        return 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white';
      case 'IM':
      case 'WIM':
        return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white';
      case 'FM':
      case 'WFM':
        return 'bg-gradient-to-r from-green-500 to-green-600 text-white';
      case 'CM':
      case 'WCM':
        return 'bg-gradient-to-r from-purple-500 to-purple-600 text-white';
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white';
    }
  };

  // Get team display name
  const getTeamDisplay = (teamType) => {
    switch (teamType) {
      case 'SENIOR':
        return 'Équipe Senior';
      case 'JUNIOR':
        return 'Équipe Junior';
      default:
        return 'Équipe Nationale';
    }
  };

  // Get team color
  const getTeamColor = (teamType) => {
    switch (teamType) {
      case 'SENIOR':
        return 'bg-blue-600';
      case 'JUNIOR':
        return 'bg-green-600';
      default:
        return 'bg-indigo-600';
    }
  };

  // Count players by gender
  const countPlayersByGender = () => {
    const allPlayers = getAllPlayers();
    return {
      total: allPlayers.length,
      male: allPlayers.filter(p => p.sex === "M").length,
      female: allPlayers.filter(p => p.sex === "F").length,
      senior: allPlayers.filter(p => p.teamType === "SENIOR").length,
      junior: allPlayers.filter(p => p.teamType === "JUNIOR").length
    };
  };

  const genderStats = countPlayersByGender();

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-6">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Chargement des équipes nationales...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-6">
          <div className="text-center py-20">
            <div className="text-red-600 mb-4">❌</div>
            <p className="text-gray-800 font-medium mb-2">Erreur de chargement</p>
            <p className="text-gray-600 mb-6">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Réessayer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      
      <div className="container mx-auto py-8 px-4 md:px-6">
        

        

        {/* Filters Section */}
        <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-blue-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Team Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Sélectionner une équipe
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveTeam("all")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTeam === "all"
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Toutes les équipes
                </button>
                <button
                  onClick={() => setActiveTeam("senior")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTeam === "senior"
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Senior
                </button>
                <button
                  onClick={() => setActiveTeam("junior")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTeam === "junior"
                      ? "bg-green-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Junior
                </button>
                
                {/* Individual teams */}
                {teams.map(team => (
                  <button
                    key={team.id}
                    onClick={() => setActiveTeam(team.id.toString())}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTeam === team.id.toString()
                        ? `${getTeamColor(team.team_type)} text-white shadow-md`
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {team.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Gender Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <User className="w-4 h-4 mr-2" />
                Filtre par genre
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setGenderFilter("all")}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    genderFilter === "all"
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Tous
                </button>
                <button
                  onClick={() => setGenderFilter("male")}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                    genderFilter === "male"
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                  }`}
                >
                  <Mars className="w-3 h-3" />
                  Hommes
                </button>
                <button
                  onClick={() => setGenderFilter("female")}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                    genderFilter === "female"
                      ? "bg-pink-600 text-white shadow-md"
                      : "bg-pink-50 text-pink-700 hover:bg-pink-100"
                  }`}
                >
                  <Venus className="w-3 h-3" />
                  Femmes
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters Display */}
          {(activeTeam !== "all" || genderFilter !== "all") && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="text-sm text-gray-600 mb-2">Filtres actifs :</div>
              <div className="flex flex-wrap gap-2">
                {activeTeam !== "all" && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    {activeTeam === "senior" && "Équipe Senior"}
                    {activeTeam === "junior" && "Équipe Junior"}
                    {teams.find(t => t.id.toString() === activeTeam)?.name}
                    <button 
                      onClick={() => setActiveTeam("all")}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {genderFilter !== "all" && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Genre: {genderFilter === "male" ? "Hommes" : "Femmes"}
                    <button 
                      onClick={() => setGenderFilter("all")}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {activeTeam === "all" ? "Tous les Joueurs" : 
               activeTeam === "senior" ? "Équipe Senior" :
               activeTeam === "junior" ? "Équipe Junior" : 
               teams.find(t => t.id.toString() === activeTeam)?.name}
            </h2>
            <p className="text-gray-600">
              {filteredPlayers.length} joueur{filteredPlayers.length !== 1 ? 's' : ''} trouvé{filteredPlayers.length !== 1 ? 's' : ''}
              {genderFilter !== "all" && ` • ${genderFilter === "male" ? "Hommes" : "Femmes"}`}
            </p>
          </div>
          {filteredPlayers.length > 0 && (
            <div className="text-sm text-gray-500">
              Page {currentPage + 1} sur {totalPages}
            </div>
          )}
        </div>

        {/* Players Cards Section */}
        {filteredPlayers.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-12 text-center mb-12">
            <div className="text-gray-400 mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucun joueur trouvé</h3>
            <p className="text-gray-600 mb-6">
              Aucun joueur ne correspond à vos critères de sélection.
            </p>
            <button 
              onClick={() => { setActiveTeam("all"); setGenderFilter("all"); }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="relative mb-12">
            {/* Navigation buttons */}
            {filteredPlayers.length > playersPerPage && (
              <>
                <button 
                  onClick={prevPage}
                  disabled={currentPage === 0}
                  className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-3 shadow-lg border border-blue-100 ${
                    currentPage === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-50'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5 text-blue-600" />
                </button>
                
                <button 
                  onClick={nextPage}
                  disabled={currentPage === totalPages - 1}
                  className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-3 shadow-lg border border-blue-100 ${
                    currentPage === totalPages - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-50'
                  }`}
                >
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </button>
              </>
            )}

            {/* Players Grid */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentPage * 100}%)` }}
              >
                {/* Group players into pages */}
                {Array.from({ length: totalPages }).map((_, pageIndex) => (
                  <div key={pageIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredPlayers
                        .slice(pageIndex * playersPerPage, (pageIndex + 1) * playersPerPage)
                        .map((player) => {
                          const age = calculateAge(player.date_naissance);
                          const fullName = `${player.prenom} ${player.nom}`;
                          const team = teams.find(t => t.id === player.teamId);
                          
                          return (
                            <div
                              key={player.id}
                              className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
                            >
                              {/* Player image */}
                              <div className="relative h-60">
                                <img
                                  src={player.photo || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop"}
                                  alt={fullName}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                  onError={(e) => {
                                    e.target.src = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop"
                                  }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
                                
                                {/* Title badge */}
                                {player.title && (
                                  <div className="absolute top-4 left-4">
                                    <div className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-lg ${getTitleBadgeColor(player.title)}`}>
                                      {player.title}
                                    </div>
                                  </div>
                                )}
                                
                                {/* Age and Gender badge */}
                                <div className="absolute top-4 right-4 flex gap-2">
                                  {age && (
                                    <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white">
                                      {age} ans
                                    </div>
                                  )}
                                  <div className={`rounded-full px-3 py-1 text-sm font-medium ${
                                    player.sex === "M" 
                                      ? "bg-blue-600/80 text-white" 
                                      : "bg-pink-600/80 text-white"
                                  }`}>
                                    {player.sex === "M" ? "H" : "F"}
                                  </div>
                                </div>
                                
                                {/* Team badge */}
                                <div className="absolute bottom-4 left-4">
                                  <div className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getTeamColor(player.teamType)}`}>
                                    {getTeamDisplay(player.teamType)}
                                  </div>
                                </div>
                              </div>

                              {/* Player info */}
                              <div className="p-5">
                                <div className="space-y-3 mb-4">
                                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                                    {fullName}
                                  </h3>
                                  
                                  {player.title && (
                                    <div className="flex items-center text-gray-600">
                                      <Award className="w-4 h-4 mr-2 text-blue-500" />
                                      <span className="text-sm">{getTitleDisplay(player.title)}</span>
                                    </div>
                                  )}
                                  
                                  {team && (
                                    <div className="flex items-center text-gray-600">
                                      <Trophy className="w-4 h-4 mr-2 text-blue-500" />
                                      <span className="text-sm truncate">{team.name}</span>
                                    </div>
                                  )}
                                  
                                  {player.club && (
                                    <div className="flex items-center text-gray-600">
                                      <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                                      <span className="text-sm truncate">{player.club.libelle}</span>
                                    </div>
                                  )}
                                  
                                  {player.date_naissance && (
                                    <div className="flex items-center text-gray-600">
                                      <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                                      <span className="text-sm">Né le: {formatDate(player.date_naissance)}</span>
                                    </div>
                                  )}
                                </div>

                                {/* View profile button */}
                                <Link
                                  to={`/players/${player.id}`}
                                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-center py-3 rounded-xl font-medium transition-all group/btn"
                                >
                                  Voir le Profil
                                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                </Link>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination indicators */}
            {filteredPlayers.length > playersPerPage && (
              <div className="flex justify-center mt-8 space-x-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setCurrentPage(i)}
                    className={`h-2 rounded-full transition-all ${
                      currentPage === i ? 'w-6 bg-blue-600' : 'w-2 bg-gray-300'
                    }`}
                    aria-label={`Go to page ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default NationalTeamPage;