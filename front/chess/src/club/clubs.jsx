import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../home/navbar"
import { 
  Users, 
  Trophy, 
  MapPin, 
  Award, 
  Star, 
  ChevronRight,
  Search,
  Filter,
  Calendar,
  Home,
  Shield,
  Target,
  Crown,
  User,
  Hash,
  Mail,
  Phone,
  Globe,
  Building,
  CheckCircle
} from 'lucide-react'

function ClubsPage() {
  const [clubs, setClubs] = useState([]);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [leagueFilter, setLeagueFilter] = useState("all");
  const [divisionFilter, setDivisionFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [expandedClub, setExpandedClub] = useState(null);

  // Fetch data from Django API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch clubs with related data
        const clubsResponse = await fetch('http://127.0.0.1:8000/api/clubs/');
        if (!clubsResponse.ok) {
          throw new Error(`HTTP error! status: ${clubsResponse.status}`);
        }
        const clubsData = await clubsResponse.json();
        setClubs(clubsData);
        
        // Fetch players for club statistics
        const playersResponse = await fetch('http://127.0.0.1:8000/api/players/');
        if (playersResponse.ok) {
          const playersData = await playersResponse.json();
          setPlayers(playersData);
        }
        
      } catch (error) {
        console.error('Error fetching clubs:', error);
        setError('Erreur lors du chargement des clubs. Veuillez réessayer.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calculate club statistics
  const calculateClubStats = () => {
    const totalClubs = clubs.length;
    const totalPlayers = players.length;
    
    // Get unique leagues and divisions
    const leagues = [...new Set(clubs.map(c => c.league?.libelle).filter(Boolean))];
    const divisions = [...new Set(clubs.map(c => c.division?.name).filter(Boolean))];
    const locations = [...new Set(clubs.map(c => c.location).filter(Boolean))];
    
    // Calculate players per club
    const averagePlayersPerClub = totalClubs > 0 ? Math.round(totalPlayers / totalClubs) : 0;
    
    // Count clubs with logos
    const clubsWithLogos = clubs.filter(c => c.logo).length;
    
    return {
      totalClubs,
      totalPlayers,
      leagues: leagues.length,
      divisions: divisions.length,
      locations: locations.length,
      averagePlayersPerClub,
      clubsWithLogos,
      leaguesList: leagues,
      divisionsList: divisions,
      locationsList: locations
    };
  };

  const stats = calculateClubStats();

  // Filter clubs based on search and filters
  const filteredClubs = clubs.filter(club => {
    const matchesSearch = club.libelle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (club.libelle_ar || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (club.location || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (club.abbreviation || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLeague = leagueFilter === "all" || club.league?.libelle === leagueFilter;
    const matchesDivision = divisionFilter === "all" || club.division?.name === divisionFilter;
    const matchesLocation = locationFilter === "all" || club.location === locationFilter;
    
    return matchesSearch && matchesLeague && matchesDivision && matchesLocation;
  });

  // Count players per club
  const getPlayersCount = (clubId) => {
    return players.filter(player => player.club?.id === clubId).length;
  };

  // Count titles per club
  const getTitlesCount = (clubId) => {
    const clubPlayers = players.filter(player => player.club?.id === clubId);
    return clubPlayers.filter(player => player.title).length;
  };

  // Get top players for a club
  const getTopPlayers = (clubId, limit = 3) => {
    const clubPlayers = players.filter(player => player.club?.id === clubId);
    // Sort by title priority (GM > IM > FM > CM)
    const titlePriority = {
      'GM': 4, 'WGM': 4,
      'IM': 3, 'WIM': 3,
      'FM': 2, 'WFM': 2,
      'CM': 1, 'WCM': 1
    };
    
    return clubPlayers
      .sort((a, b) => (titlePriority[b.title] || 0) - (titlePriority[a.title] || 0))
      .slice(0, limit);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Date non spécifiée';
    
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

  // Calculate years since creation
  const calculateClubAge = (dateString) => {
    if (!dateString) return null;
    
    try {
      const creationDate = new Date(dateString);
      const today = new Date();
      let years = today.getFullYear() - creationDate.getFullYear();
      const monthDiff = today.getMonth() - creationDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < creationDate.getDate())) {
        years--;
      }
      
      return years;
    } catch (error) {
      return null;
    }
  };

  // Get title display name
  const getTitleDisplay = (title) => {
    switch (title) {
      case 'GM': return 'Grand Maître';
      case 'IM': return 'Maître International';
      case 'FM': return 'Maître FIDE';
      case 'CM': return 'Maître Candidat';
      case 'WGM': return 'Grand Maître Femme';
      case 'WIM': return 'Maître International Femme';
      case 'WFM': return 'Maître FIDE Femme';
      case 'WCM': return 'Maître Candidat Femme';
      default: return 'Joueur';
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

  // Reset all filters
  const resetFilters = () => {
    setSearchTerm("");
    setLeagueFilter("all");
    setDivisionFilter("all");
    setLocationFilter("all");
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-6">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Chargement des clubs...</p>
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
        {/* Header Section */}
        <header className="mb-10 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16 px-8 text-center rounded-2xl shadow-xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Building className="w-4 h-4" />
              Fédération Algérienne des Échecs
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Clubs d'Échecs en Algérie
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10">
              Découvrez tous les clubs affiliés, des structures historiques aux nouvelles pépinières de talents
            </p>
            
            {/* Statistics Cards */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-6">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.totalClubs}</span>
                <span className="text-sm text-blue-200">Clubs Affiliés</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.totalPlayers}</span>
                <span className="text-sm text-blue-200">Joueurs Licenciés</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.leagues}</span>
                <span className="text-sm text-blue-200">Ligues Régionales</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.averagePlayersPerClub}</span>
                <span className="text-sm text-blue-200">Moyenne par Club</span>
              </div>
            </div>
          </div>
        </header>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <Home className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.locations}</div>
              <div className="text-sm text-gray-500">Villes Représentées</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.divisions}</div>
              <div className="text-sm text-gray-500">Divisions Actives</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
              <Crown className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">
                {players.filter(p => ['GM', 'WGM'].includes(p.title)).length}
              </div>
              <div className="text-sm text-gray-500">Grands Maîtres</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">
                {players.filter(p => p.title).length}
              </div>
              <div className="text-sm text-gray-500">Joueurs Titrés</div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-blue-100 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher un club par nom, localisation ou abréviation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-gray-50 focus:bg-white"
                />
                <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <button 
              onClick={resetFilters}
              className="px-4 py-3 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Réinitialiser
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                Ligue
              </label>
              <select 
                value={leagueFilter}
                onChange={(e) => setLeagueFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="all">Toutes les ligues</option>
                {stats.leaguesList.map(league => (
                  <option key={league} value={league}>{league}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Trophy className="w-4 h-4 mr-2" />
                Division
              </label>
              <select 
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="all">Toutes les divisions</option>
                {stats.divisionsList.map(division => (
                  <option key={division} value={division}>{division}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Localisation
              </label>
              <select 
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="all">Toutes les localisations</option>
                {stats.locationsList.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Active Filters Display */}
          {(searchTerm || leagueFilter !== "all" || divisionFilter !== "all" || locationFilter !== "all") && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="text-sm text-gray-600 mb-2">Filtres actifs :</div>
              <div className="flex flex-wrap gap-2">
                {searchTerm && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Recherche: {searchTerm}
                    <button 
                      onClick={() => setSearchTerm("")}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {leagueFilter !== "all" && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Ligue: {leagueFilter}
                    <button 
                      onClick={() => setLeagueFilter("all")}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {divisionFilter !== "all" && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Division: {divisionFilter}
                    <button 
                      onClick={() => setDivisionFilter("all")}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {locationFilter !== "all" && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Localisation: {locationFilter}
                    <button 
                      onClick={() => setLocationFilter("all")}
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

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-700">
            <span className="font-semibold">{filteredClubs.length}</span> clubs trouvés
          </div>
          <div className="text-sm text-gray-500">
            Trié par nombre de joueurs
          </div>
        </div>

        {/* Clubs Grid */}
        {filteredClubs.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-12 text-center mb-12">
            <div className="text-gray-400 mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucun club trouvé</h3>
            <p className="text-gray-600 mb-6">Aucun club ne correspond à votre recherche.</p>
            <button 
              onClick={resetFilters}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="space-y-6 mb-12">
            {filteredClubs.map((club) => {
              const playersCount = getPlayersCount(club.id);
              const titlesCount = getTitlesCount(club.id);
              const topPlayers = getTopPlayers(club.id, 3);
              const clubAge = calculateClubAge(club.date_creation);
              
              return (
                <div
                  key={club.id}
                  className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
                >
                  <div className="p-5 md:p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Club Logo and Basic Info */}
                      <div className="lg:w-1/4">
                        <div className="flex flex-col items-center lg:items-start">
                          <div className="w-32 h-32 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 mb-4 flex items-center justify-center border border-blue-200">
                            {club.logo ? (
                              <img
                                src={club.logo}
                                alt={club.libelle}
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='none' stroke='%233b82f6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'/%3E%3Ccircle cx='12' cy='7' r='4'/%3E%3C/svg%3E";
                                }}
                              />
                            ) : (
                              <div className="text-blue-600">
                                <Building className="w-16 h-16" />
                              </div>
                            )}
                          </div>
                          
                          <div className="text-center lg:text-left">
                            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                              {club.libelle}
                            </h3>
                            <div className="text-sm text-gray-600 mb-1">{club.abbreviation}</div>
                            {club.libelle_ar && (
                              <div className="text-sm text-gray-500 mb-3">{club.libelle_ar}</div>
                            )}
                            
                            {/* Quick Stats */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              <div className="bg-blue-50 px-3 py-1 rounded-lg">
                                <div className="text-lg font-bold text-blue-700">{playersCount}</div>
                                <div className="text-xs text-gray-600">Joueurs</div>
                              </div>
                              <div className="bg-green-50 px-3 py-1 rounded-lg">
                                <div className="text-lg font-bold text-green-700">{titlesCount}</div>
                                <div className="text-xs text-gray-600">Titres</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Club Details */}
                      <div className="lg:w-3/4">
                        <div className="space-y-4">
                          {/* Club Information */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center text-gray-700">
                                <MapPin className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                                <div>
                                  <div className="text-sm text-gray-500">Localisation</div>
                                  <div className="font-medium">{club.location}</div>
                                </div>
                              </div>
                              
                              <div className="flex items-center text-gray-700">
                                <Calendar className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                                <div>
                                  <div className="text-sm text-gray-500">Date de création</div>
                                  <div className="font-medium">
                                    {formatDate(club.date_creation)}
                                    {clubAge && (
                                      <span className="text-blue-600 ml-2">• {clubAge} ans</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="space-y-3">
                              {club.league && (
                                <div className="flex items-center text-gray-700">
                                  <Globe className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                                  <div>
                                    <div className="text-sm text-gray-500">Ligue affiliée</div>
                                    <div className="font-medium">{club.league.libelle}</div>
                                  </div>
                                </div>
                              )}
                              
                              {club.division && (
                                <div className="flex items-center text-gray-700">
                                  <Trophy className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                                  <div>
                                    <div className="text-sm text-gray-500">Division</div>
                                    <div className="font-medium">
                                      {club.division.name} • Niveau {club.division.level}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {/* Top Players */}
                          {topPlayers.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium text-gray-700 mb-2">Joueurs émérites</h4>
                              <div className="flex flex-wrap gap-2">
                                {topPlayers.map((player) => (
                                  <div
                                    key={player.id}
                                    className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg"
                                  >
                                    <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                                      <User className="w-4 h-4 text-blue-600" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-medium text-gray-800">
                                        {player.prenom} {player.nom}
                                      </div>
                                      {player.title && (
                                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${getTitleBadgeColor(player.title)}`}>
                                          {player.title}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ))}
                                {playersCount > 3 && (
                                  <div className="text-gray-500 text-sm flex items-center">
                                    + {playersCount - 3} autres joueurs
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                          
                          {/* Expand/Collapse Button */}
                          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                            <div className="text-sm text-gray-600">
                              {playersCount} joueur{playersCount !== 1 ? 's' : ''} • {titlesCount} titre{titlesCount !== 1 ? 's' : ''} FIDE
                            </div>
                            <button
                              onClick={() => setExpandedClub(expandedClub === club.id ? null : club.id)}
                              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
                            >
                              {expandedClub === club.id ? "Voir moins" : "Voir plus de détails"}
                              <ChevronRight className={`w-4 h-4 transition-transform ${expandedClub === club.id ? 'rotate-90' : ''}`} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Expanded Details */}
                    {expandedClub === club.id && (
                      <div className="mt-6 pt-6 border-t border-gray-100 animate-fadeIn">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          {/* Players List */}
                          <div>
                            <h4 className="font-bold text-gray-800 mb-4">Joueurs du Club ({playersCount})</h4>
                            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                              {players
                                .filter(player => player.club?.id === club.id)
                                .map((player) => (
                                  <div
                                    key={player.id}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors"
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className="w-10 h-10 rounded-full overflow-hidden">
                                        <img
                                          src={player.photo || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop"}
                                          alt={player.prenom}
                                          className="w-full h-full object-cover"
                                          onError={(e) => {
                                            e.target.src = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop"
                                          }}
                                        />
                                      </div>
                                      <div>
                                        <div className="font-medium text-gray-800">
                                          {player.prenom} {player.nom}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                          {player.title ? getTitleDisplay(player.title) : 'Joueur'}
                                        </div>
                                      </div>
                                    </div>
                                    <Link
                                      to={`/players/${player.id}`}
                                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                    >
                                      Profil
                                    </Link>
                                  </div>
                                ))}
                            </div>
                          </div>
                          
                          {/* Club Statistics */}
                          <div>
                            <h4 className="font-bold text-gray-800 mb-4">Statistiques du Club</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-blue-50 p-4 rounded-xl">
                                <div className="text-2xl font-bold text-blue-700 mb-1">{playersCount}</div>
                                <div className="text-sm text-gray-600">Joueurs actifs</div>
                              </div>
                              <div className="bg-green-50 p-4 rounded-xl">
                                <div className="text-2xl font-bold text-green-700 mb-1">{titlesCount}</div>
                                <div className="text-sm text-gray-600">Titres FIDE</div>
                              </div>
                              <div className="bg-amber-50 p-4 rounded-xl">
                                <div className="text-2xl font-bold text-amber-700 mb-1">
                                  {players.filter(p => p.club?.id === club.id && p.sex === "M").length}
                                </div>
                                <div className="text-sm text-gray-600">Joueurs hommes</div>
                              </div>
                              <div className="bg-pink-50 p-4 rounded-xl">
                                <div className="text-2xl font-bold text-pink-700 mb-1">
                                  {players.filter(p => p.club?.id === club.id && p.sex === "F").length}
                                </div>
                                <div className="text-sm text-gray-600">Joueuses femmes</div>
                              </div>
                            </div>
                            
                            {/* Contact Information */}
                            {(club.league?.location || club.league?.libelle) && (
                              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                                <div className="text-sm font-medium text-gray-700 mb-2">Coordonnées de la Ligue</div>
                                <div className="text-sm text-gray-600">
                                  {club.league.libelle} • {club.league.location}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* View Club Button */}
                        <div className="mt-6 text-center">
                          <Link
                            to={`/clubs/${club.id}`}
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-medium transition-all"
                          >
                            Voir la fiche complète du club
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Leagues Overview */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl shadow-lg p-8 md:p-12 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full -translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium text-blue-100 mb-6">
              <Globe className="w-4 h-4" />
              Répartition par Ligue
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.leaguesList.slice(0, 3).map(league => {
                const leagueClubs = clubs.filter(c => c.league?.libelle === league);
                const leaguePlayers = players.filter(p => leagueClubs.some(c => c.id === p.club?.id));
                
                return (
                  <div key={league} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                    <h3 className="text-xl font-bold mb-3">{league}</h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-2xl font-bold">{leagueClubs.length}</div>
                        <div className="text-sm text-blue-200">Clubs</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{leaguePlayers.length}</div>
                        <div className="text-sm text-blue-200">Joueurs</div>
                      </div>
                    </div>
                    <div className="text-sm text-blue-200">
                      {leagueClubs.filter(c => c.division).length} clubs en division
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Join a Club Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Vous souhaitez rejoindre un club ?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Trouvez un club près de chez vous</h4>
              <p className="text-gray-600 text-sm">
                Utilisez les filtres de localisation pour trouver les clubs dans votre région.
              </p>
            </div>
            
            <div className="p-6 bg-green-50 rounded-xl border border-green-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Niveau adapté à tous</h4>
              <p className="text-gray-600 text-sm">
                Que vous soyez débutant ou joueur confirmé, il y a une place pour vous.
              </p>
            </div>
            
            <div className="p-6 bg-amber-50 rounded-xl border border-amber-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6 text-amber-600" />
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Participez aux compétitions</h4>
              <p className="text-gray-600 text-sm">
                Les clubs organisent des tournois et forment des équipes pour les championnats.
              </p>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-100">
            <h4 className="font-bold text-gray-800 mb-4">Pourquoi rejoindre un club ?</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Environnement d'apprentissage structuré",
                "Accompagnement par des entraîneurs qualifiés",
                "Participation aux compétitions officielles",
                "Rencontre avec d'autres passionnés",
                "Accès à du matériel et des ressources",
                "Progression accélérée grâce à la pratique régulière"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3 h-3 text-blue-600" />
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-2xl shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Votre club n'apparaît pas dans la liste ?</h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Si vous représentez un club d'échecs qui n'est pas encore affilié à la Fédération Algérienne des Échecs,
            contactez-nous pour rejoindre notre réseau et bénéficier de tous les avantages de l'affiliation.
          </p>
          <button className="bg-white text-green-700 px-8 py-3 rounded-xl font-semibold hover:bg-green-50 transition-all">
            Devenir Club Affilié
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClubsPage;