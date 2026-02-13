import { useState, useEffect } from 'react'
import { Link } from "react-router-dom"
import Navbar from "../home/navbar"
import { 
  Search, 
  MapPin, 
  Calendar, 
  Trophy, 
  Filter, 
  Users, 
  Award,
  Clock,
  FileText,
  ExternalLink,
  ChevronRight,
  Star,
  Download,
  Globe
} from 'lucide-react'

function TournamentsPage() {
  const [tournaments, setTournaments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [yearFilter, setYearFilter] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    ongoing: 0,
    completed: 0,
    refereesCount: 0,
    locations: []
  })

  // Fetch tournaments data from Django API
  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        setLoading(true)
        const response = await fetch('http://127.0.0.1:8000/api/tournaments/')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        setTournaments(data)
        calculateStats(data)
        
      } catch (error) {
        console.error('Error fetching tournaments:', error)
        setError('Erreur lors du chargement des tournois. Veuillez réessayer.')
      } finally {
        setLoading(false)
      }
    }

    fetchTournaments()
  }, [])

  // Calculate statistics from fetched data
  const calculateStats = (tournamentsData) => {
    const now = new Date()
    const upcoming = tournamentsData.filter(t => {
      const startDate = new Date(t.date_debut)
      return startDate > now
    }).length
    
    const ongoing = tournamentsData.filter(t => {
      const startDate = new Date(t.date_debut)
      const endDate = t.date_fin ? new Date(t.date_fin) : startDate
      return startDate <= now && endDate >= now
    }).length
    
    const completed = tournamentsData.filter(t => {
      const endDate = t.date_fin ? new Date(t.date_fin) : new Date(t.date_debut)
      return endDate < now
    }).length
    
    // Get unique locations
    const locations = [...new Set(tournamentsData.map(t => t.location).filter(Boolean))]
    
    // Count total referees across all tournaments
    const refereesCount = tournamentsData.reduce((total, t) => {
      return total + (t.referees ? t.referees.length : 0)
    }, 0)
    
    setStats({
      total: tournamentsData.length,
      upcoming,
      ongoing,
      completed,
      refereesCount,
      locations
    })
  }

  // Filter tournaments based on search and filters
  const filteredTournaments = tournaments.filter(tournament => {
    const matchesSearch = tournament.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (tournament.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (tournament.location || '').toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesYear = !yearFilter || 
                       new Date(tournament.date_debut).getFullYear().toString() === yearFilter
    
    const matchesLocation = !locationFilter || 
                           tournament.location === locationFilter
    
    // Determine tournament status
    const now = new Date()
    const startDate = new Date(tournament.date_debut)
    const endDate = tournament.date_fin ? new Date(tournament.date_fin) : startDate
    let status = ''
    if (startDate > now) status = 'upcoming'
    else if (startDate <= now && endDate >= now) status = 'ongoing'
    else status = 'completed'
    
    const matchesStatus = !statusFilter || status === statusFilter
    
    return matchesSearch && matchesYear && matchesLocation && matchesStatus
  })

  // Get unique years for filter
  const tournamentYears = [...new Set(tournaments.map(t => 
    new Date(t.date_debut).getFullYear()
  ))].sort((a, b) => b - a)

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Dates non spécifiées'
    
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    } catch (error) {
      return dateString
    }
  }

  // Format date range
  const formatDateRange = (startDate, endDate) => {
    if (!startDate) return 'Dates non spécifiées'
    
    try {
      const start = new Date(startDate)
      const end = endDate ? new Date(endDate) : null
      
      const startFormatted = start.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'short'
      })
      
      if (end && start.toDateString() !== end.toDateString()) {
        const endFormatted = end.toLocaleDateString('fr-FR', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        })
        return `${startFormatted} - ${endFormatted}`
      }
      
      return `${startFormatted} ${start.getFullYear()}`
    } catch (error) {
      return startDate
    }
  }

  // Get tournament status
  const getTournamentStatus = (tournament) => {
    const now = new Date()
    const startDate = new Date(tournament.date_debut)
    const endDate = tournament.date_fin ? new Date(tournament.date_fin) : startDate
    
    if (startDate > now) {
      return {
        label: 'À venir',
        color: 'bg-blue-100 text-blue-800',
        icon: Clock
      }
    } else if (startDate <= now && endDate >= now) {
      return {
        label: 'En cours',
        color: 'bg-green-100 text-green-800',
        icon: Users
      }
    } else {
      return {
        label: 'Terminé',
        color: 'bg-gray-100 text-gray-800',
        icon: Trophy
      }
    }
  }

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'ongoing':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'completed':
        return 'text-gray-600 bg-gray-50 border-gray-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'upcoming':
        return Clock
      case 'ongoing':
        return Users
      case 'completed':
        return Trophy
      default:
        return Trophy
    }
  }

  // Get month name from date
  const getMonthName = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', { month: 'long' })
  }

  // Reset all filters
  const resetFilters = () => {
    setSearchTerm('')
    setYearFilter('')
    setLocationFilter('')
    setStatusFilter('')
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-6">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Chargement des tournois...</p>
          </div>
        </div>
      </div>
    )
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
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      
      <div className="container mx-auto py-8 px-4 md:px-6">
        {/* Page Header */}
        <header className="mb-10 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16 px-8 text-center rounded-2xl shadow-xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Trophy className="w-4 h-4" />
              Fédération Algérienne des Échecs
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Tournois d'Échecs
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10">
              Découvrez tous les tournois officiels d'échecs en Algérie, des compétitions locales aux championnats internationaux
            </p>
            
            {/* Statistics Cards */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-6">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.total}</span>
                <span className="text-sm text-blue-200">Tournois Totaux</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.upcoming}</span>
                <span className="text-sm text-blue-200">À Venir</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.ongoing}</span>
                <span className="text-sm text-blue-200">En Cours</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.completed}</span>
                <span className="text-sm text-blue-200">Terminés</span>
              </div>
            </div>
          </div>
        </header>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
              <div className="text-sm text-gray-500">Tournois</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.upcoming}</div>
              <div className="text-sm text-gray-500">À Venir</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.ongoing}</div>
              <div className="text-sm text-gray-500">En Cours</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.refereesCount}</div>
              <div className="text-sm text-gray-500">Arbitres Engagés</div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-blue-100 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher un tournoi par nom, lieu ou description..."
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
                <Filter className="w-4 h-4 mr-2" />
                Année
              </label>
              <select 
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="">Toutes les années</option>
                {tournamentYears.map(year => (
                  <option key={year} value={year}>{year}</option>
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
                <option value="">Tous les lieux</option>
                {stats.locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Statut
              </label>
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="">Tous les statuts</option>
                <option value="upcoming">À venir</option>
                <option value="ongoing">En cours</option>
                <option value="completed">Terminé</option>
              </select>
            </div>
          </div>
          
          {/* Active Filters */}
          {(searchTerm || yearFilter || locationFilter || statusFilter) && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="text-sm text-gray-600 mb-2">Filtres actifs :</div>
              <div className="flex flex-wrap gap-2">
                {searchTerm && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Recherche: {searchTerm}
                    <button 
                      onClick={() => setSearchTerm('')}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {yearFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Année: {yearFilter}
                    <button 
                      onClick={() => setYearFilter('')}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {locationFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Lieu: {locationFilter}
                    <button 
                      onClick={() => setLocationFilter('')}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {statusFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Statut: {statusFilter === 'upcoming' ? 'À venir' : statusFilter === 'ongoing' ? 'En cours' : 'Terminé'}
                    <button 
                      onClick={() => setStatusFilter('')}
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

        {/* Tournaments Grid/List */}
        {filteredTournaments.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-12 text-center mb-12">
            <div className="text-gray-400 mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucun tournoi trouvé</h3>
            <p className="text-gray-600 mb-6">Aucun tournoi ne correspond à votre recherche.</p>
            <button 
              onClick={resetFilters}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <>
            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-gray-700">
                <span className="font-semibold">{filteredTournaments.length}</span> tournois trouvés
              </div>
              <div className="text-sm text-gray-500">
                Trié par date (plus récent en premier)
              </div>
            </div>

            {/* Tournaments List */}
            <div className="space-y-6 mb-12">
              {filteredTournaments.map((tournament) => {
                const status = getTournamentStatus(tournament)
                const StatusIcon = status.icon
                const monthName = getMonthName(tournament.date_debut)
                const year = new Date(tournament.date_debut).getFullYear()
                
                return (
                  <div
                    key={tournament.id}
                    className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Date Badge */}
                      <div className="md:w-32 bg-gradient-to-b from-blue-600 to-blue-700 text-white p-6 flex flex-col items-center justify-center">
                        <div className="text-3xl font-bold mb-1">
                          {new Date(tournament.date_debut).getDate()}
                        </div>
                        <div className="text-sm font-medium uppercase tracking-wide">
                          {monthName}
                        </div>
                        <div className="text-lg font-bold mt-2">{year}</div>
                        <div className={`mt-4 px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                          <StatusIcon className="w-3 h-3 inline mr-1" />
                          {status.label}
                        </div>
                      </div>
                      
                      {/* Tournament Details */}
                      <div className="flex-1 p-6">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                                  {tournament.nom}
                                </h3>
                                <div className="flex flex-wrap items-center gap-4 text-gray-600">
                                  <span className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                                    {formatDateRange(tournament.date_debut, tournament.date_fin)}
                                  </span>
                                  {tournament.location && (
                                    <span className="flex items-center">
                                      <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                                      {tournament.location}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            
                            {tournament.description && (
                              <p className="text-gray-700 mb-6 line-clamp-2">
                                {tournament.description}
                              </p>
                            )}
                            
                            {/* Referees and Actions */}
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              <div className="flex items-center gap-3">
                                {tournament.referees && tournament.referees.length > 0 ? (
                                  <>
                                    <Users className="w-4 h-4 text-gray-400" />
                                    <span className="text-sm text-gray-600">
                                      {tournament.referees.length} arbitre{tournament.referees.length > 1 ? 's' : ''}
                                    </span>
                                  </>
                                ) : (
                                  <span className="text-sm text-gray-500">Arbitres non spécifiés</span>
                                )}
                              </div>
                              
                              <div className="flex items-center gap-3">
                                {tournament.pdf_file && (
                                  <a 
                                    href={tournament.pdf_file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
                                  >
                                    <FileText className="w-4 h-4" />
                                    Fiche technique
                                  </a>
                                )}
                                
                                <Link
                                  to={`/tournaments/${tournament.id}`}
                                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
                                >
                                  <ChevronRight className="w-4 h-4" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}

        
        {/* Upcoming Tournaments Highlight */}
        {stats.upcoming > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-8 mb-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Prochains Tournois à Venir</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tournaments
                .filter(t => {
                  const startDate = new Date(t.date_debut)
                  return startDate > new Date()
                })
                .slice(0, 3)
                .map((tournament) => (
                  <div key={tournament.id} className="bg-blue-50 rounded-xl p-5 border border-blue-100 hover:border-blue-300 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-sm text-gray-600">À venir</div>
                      <div className="text-sm font-semibold text-blue-700">
                        {formatDateRange(tournament.date_debut, tournament.date_fin)}
                      </div>
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2">{tournament.nom}</h4>
                    {tournament.location && (
                      <div className="flex items-center text-gray-600 text-sm mb-4">
                        <MapPin className="w-4 h-4 mr-2" />
                        {tournament.location}
                      </div>
                    )}
                    <Link
                      to={`/tournaments/${tournament.id}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Plus d'informations
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Informations Importantes</h2>
          </div>
          
          <div className="space-y-6">
            <div className="border-b border-gray-100 pb-6">
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">Comment participer à un tournoi ?</h3>
              <p className="text-gray-600 leading-relaxed">
                Pour participer à un tournoi, vous devez être membre d'un club affilié à la Fédération Algérienne des Échecs.
                Les inscriptions se font généralement via votre club ou directement sur place selon le tournoi.
              </p>
            </div>
            <div className="border-b border-gray-100 pb-6">
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">Quels sont les documents nécessaires ?</h3>
              <p className="text-gray-600 leading-relaxed">
                Une pièce d'identité valide, votre licence FFE en cours de validité, et éventuellement votre classement Elo officiel.
                Pour les tournois internationaux, un passeport valide peut être requis.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">Comment devenir arbitre pour un tournoi ?</h3>
              <p className="text-gray-600 leading-relaxed">
                Les arbitres sont désignés par la Fédération Algérienne des Échecs. Si vous êtes arbitre certifié,
                vous pouvez vous manifester auprès du bureau des arbitres pour être considéré pour les prochains tournois.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TournamentsPage