import { useState, useEffect } from 'react'
import { useParams, Link } from "react-router-dom"
import Navbar from "../home/navbar"
import { 
  MapPin, 
  Clock, 
  Trophy, 
  Mail, 
  Phone, 
  Globe, 
  Award, 
  Calendar, 
  Users,
  ChevronLeft,
  FileText,
  ExternalLink,
  Home,
  Star,
  ChevronDown,
  ChevronUp,
  Filter,
  Search
} from 'lucide-react'

function ArbitreDetailsPage() {
  const { id } = useParams()
  const [arbitre, setArbitre] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [tournaments, setTournaments] = useState([])
  const [league, setLeague] = useState(null)
  const [showAllTournaments, setShowAllTournaments] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [yearFilter, setYearFilter] = useState('')

  // Fetch referee details
  useEffect(() => {
    const fetchArbitreDetails = async () => {
      try {
        setLoading(true)
        
        // Fetch referee details
        const refereeResponse = await fetch(`http://127.0.0.1:8000/api/referees/${id}/`)
        if (!refereeResponse.ok) {
          throw new Error(`HTTP error! status: ${refereeResponse.status}`)
        }
        const refereeData = await refereeResponse.json()
        setArbitre(refereeData)

        // Fetch tournaments for this referee
        if (refereeData.tournaments && refereeData.tournaments.length > 0) {
          setTournaments(refereeData.tournaments)
        } else {
          // Try to fetch tournaments separately if not included
          try {
            const tournamentsResponse = await fetch(`http://127.0.0.1:8000/api/referees/${id}/tournaments/`)
            if (tournamentsResponse.ok) {
              const tournamentsData = await tournamentsResponse.json()
              setTournaments(tournamentsData)
            }
          } catch (tournamentsError) {
            console.error('Error fetching tournaments:', tournamentsError)
          }
        }

        // Fetch league details if league ID exists
        if (refereeData.league) {
          try {
            const leagueResponse = await fetch(`http://127.0.0.1:8000/api/leagues/${refereeData.league}/`)
            if (leagueResponse.ok) {
              const leagueData = await leagueResponse.json()
              setLeague(leagueData)
            }
          } catch (leagueError) {
            console.error('Error fetching league:', leagueError)
          }
        }

      } catch (error) {
        console.error('Error fetching referee details:', error)
        setError('Erreur lors du chargement des détails de l\'arbitre. Veuillez réessayer.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchArbitreDetails()
    }
  }, [id])

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Non spécifiée'
    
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

  // Format date range for tournaments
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

  // Get tournament year
  const getTournamentYear = (tournament) => {
    if (tournament.date_debut) {
      return new Date(tournament.date_debut).getFullYear()
    }
    if (tournament.created_at) {
      return new Date(tournament.created_at).getFullYear()
    }
    return 'N/A'
  }

  // Filter tournaments
  const filteredTournaments = tournaments.filter(tournament => {
    const matchesSearch = tournament.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (tournament.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (tournament.location || '').toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesYear = !yearFilter || getTournamentYear(tournament).toString() === yearFilter
    
    return matchesSearch && matchesYear
  })

  // Get unique years for filter
  const tournamentYears = [...new Set(tournaments.map(t => getTournamentYear(t)))].sort((a, b) => b - a)

  // Calculate age from birth date
  const calculateAge = (dateString) => {
    if (!dateString) return null
    
    try {
      const birthDate = new Date(dateString)
      const today = new Date()
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }
      
      return age
    } catch (error) {
      return null
    }
  }

  // Calculate years of experience
  const calculateExperience = () => {
    if (!tournaments || tournaments.length === 0) return 0
    
    const oldestTournament = tournaments.reduce((oldest, current) => {
      const currentDate = new Date(current.date_debut || current.created_at || '2000-01-01')
      const oldestDate = new Date(oldest.date_debut || oldest.created_at || '2000-01-01')
      return currentDate < oldestDate ? current : oldest
    })
    
    if (oldestTournament.date_debut || oldestTournament.created_at) {
      const startDate = new Date(oldestTournament.date_debut || oldestTournament.created_at)
      const currentYear = new Date().getFullYear()
      const startYear = startDate.getFullYear()
      return Math.max(1, currentYear - startYear)
    }
    
    return Math.ceil(tournaments.length / 10)
  }

  // Get grade display name
  const getGradeDisplay = (grade) => {
    switch (grade) {
      case 'IA':
        return 'Arbitre International'
      case 'FA':
        return 'Arbitre FIDE'
      case 'NA':
        return 'Arbitre National'
      default:
        return 'Arbitre'
    }
  }

  // Get grade color
  const getGradeColor = (grade) => {
    switch (grade) {
      case 'IA':
        return 'bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700'
      case 'FA':
        return 'bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700'
      case 'NA':
        return 'bg-gradient-to-r from-green-600 via-green-500 to-green-700'
      default:
        return 'bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700'
    }
  }

  // Get grade badge color
  const getGradeBadgeColor = (grade) => {
    switch (grade) {
      case 'IA':
        return 'bg-amber-100 text-amber-800 border-amber-200'
      case 'FA':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'NA':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200'
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-6">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Chargement des détails de l'arbitre...</p>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error || !arbitre) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-6">
          <div className="text-center py-20">
            <div className="text-red-600 mb-4">❌</div>
            <p className="text-gray-800 font-medium mb-2">Erreur de chargement</p>
            <p className="text-gray-600 mb-6">{error || 'Arbitre non trouvé'}</p>
            <Link 
              to="/arbitres" 
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Retour aux arbitres
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Calculate derived data
  const age = calculateAge(arbitre.date_naissance)
  const tournamentCount = tournaments.length
  const fullName = `${arbitre.prenom} ${arbitre.nom}`
  const gradeDisplay = getGradeDisplay(arbitre.grade)
  const experienceYears = calculateExperience()
  const displayedTournaments = showAllTournaments ? filteredTournaments : filteredTournaments.slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      
      <div className="container mx-auto py-8 px-4 md:px-6">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            to="/arbitres" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors hover:bg-blue-50 px-4 py-2 rounded-lg"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Retour aux Arbitres
          </Link>
        </div>

        {/* Profile Header */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl mb-8 border border-blue-100">
          <div className={`absolute inset-0 ${getGradeColor(arbitre.grade)} opacity-95`} />
          <div className="relative p-6 md:p-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
              <div className="flex-shrink-0">
                <div className="relative">
                  <img 
                    src={arbitre.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"} 
                    alt={fullName}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover ring-4 ring-white/30 shadow-lg"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
                    }}
                  />
                  <div className="absolute -bottom-2 -right-2">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getGradeColor(arbitre.grade)} shadow-lg`}>
                      {arbitre.grade}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">{fullName}</h1>
                    <p className="text-blue-100 text-lg md:text-xl">{gradeDisplay}</p>
                  </div>
                  <div className="mt-3 md:mt-0">
                    <span className="px-4 py-2 rounded-full text-sm font-semibold bg-white/20 backdrop-blur-sm border border-white/30 text-white">
                      Actif • {tournamentCount} tournois
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                    <div className="text-sm text-blue-100">Expérience</div>
                    <div className="text-lg font-bold text-white">
                      {experienceYears} {experienceYears > 1 ? 'ans' : 'an'}
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                    <div className="text-sm text-blue-100">Tournois</div>
                    <div className="text-lg font-bold text-white">{tournamentCount}</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                    <div className="text-sm text-blue-100">Âge</div>
                    <div className="text-lg font-bold text-white">
                      {age ? `${age} ans` : 'Non spécifié'}
                    </div>
                  </div>
                  {league && (
                    <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                      <div className="text-sm text-blue-100">Ligue</div>
                      <div className="text-lg font-bold text-white">{league.libelle}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Single Column Layout */}
        <div className="space-y-8">
          {/* Profile Information Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Personal Details Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-5 md:p-6">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Users className="w-6 h-6 text-blue-600 mr-2" />
                  Informations Personnelles
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <Calendar className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm text-gray-500">Date de naissance</div>
                        <div className="font-medium text-gray-800">{formatDate(arbitre.date_naissance)}</div>
                        {age && (
                          <div className="text-xs text-blue-600 mt-1">{age} ans</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Award className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm text-gray-500">Grade</div>
                        <div className="font-medium text-gray-800">{gradeDisplay}</div>
                        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold mt-1 ${getGradeBadgeColor(arbitre.grade)}`}>
                          <Star className="w-3 h-3" />
                          {arbitre.grade}
                        </div>
                      </div>
                    </div>
                    
                    {arbitre.email && (
                      <div className="flex items-start">
                        <Mail className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <div className="text-sm text-gray-500">Email professionnel</div>
                          <div className="font-medium text-gray-800 truncate">{arbitre.email}</div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    {league && (
                      <div className="flex items-start">
                        <Home className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <div className="text-sm text-gray-500">Ligue affiliée</div>
                          <div className="font-medium text-gray-800">{league.libelle}</div>
                          {league.location && (
                            <div className="text-xs text-gray-600 mt-1">{league.location}</div>
                          )}
                        </div>
                      </div>
                    )}
                    
                    {arbitre.phone_number && (
                      <div className="flex items-start">
                        <Phone className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                        <div>
                          <div className="text-sm text-gray-500">Téléphone</div>
                          <div className="font-medium text-gray-800">{arbitre.phone_number}</div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-start">
                      <Trophy className="w-5 h-5 text-blue-500 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm text-gray-500">Expérience</div>
                        <div className="font-medium text-gray-800">{experienceYears} {experienceYears > 1 ? 'années' : 'année'}</div>
                        <div className="text-xs text-blue-600 mt-1">{tournamentCount} tournois supervisés</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact and Statistics Sidebar */}
            <div className="space-y-6">
          

              {/* Contact Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <Mail className="w-5 h-5 text-blue-600 mr-2" />
                  Contact
                </h3>
                
                <div className="space-y-4">
                  {arbitre.email && (
                    <a 
                      href={`mailto:${arbitre.email}`}
                      className="flex items-center p-3 rounded-lg border border-blue-100 hover:bg-blue-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors">
                        <Mail className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Email</div>
                        <div className="text-sm font-medium text-gray-800 truncate">{arbitre.email}</div>
                      </div>
                    </a>
                  )}
                  
                  {arbitre.phone_number && (
                    <a 
                      href={`tel:${arbitre.phone_number.replace(/\s/g, '')}`}
                      className="flex items-center p-3 rounded-lg border border-blue-100 hover:bg-blue-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors">
                        <Phone className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Téléphone</div>
                        <div className="text-sm font-medium text-gray-800">{arbitre.phone_number}</div>
                      </div>
                    </a>
                  )}
                </div>
              </div>

              {/* Request Button */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl shadow-lg p-5">
                <h3 className="text-lg font-bold mb-3">Demander cet Arbitre</h3>
                <p className="text-blue-100 text-sm mb-4">
                  Solliciter {arbitre.prenom} {arbitre.nom} pour votre tournoi.
                </p>
                <a 
                  href={`mailto:${arbitre.email || 'contact@fae.dz'}?subject=Demande d'arbitre - ${fullName}`}
                  className="block w-full bg-white text-blue-700 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors text-center shadow-sm"
                >
                  Faire une Demande
                </a>
              </div>
            </div>
          </div>

          {/* Tournaments Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
            {/* Section Header */}
            <div className="p-5 md:p-6 border-b border-blue-100 bg-gradient-to-r from-blue-50 to-white">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 flex items-center">
                    <Trophy className="w-6 h-6 text-blue-600 mr-2" />
                    Tournois Supervisés
                  </h2>
                  <p className="text-gray-600">
                    {tournamentCount} tournois où {arbitre.prenom} {arbitre.nom} a officié
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-3xl font-bold text-blue-600">{tournamentCount}</div>
                  <div className="text-sm text-gray-500">tournois</div>
                </div>
              </div>
            </div>

            {/* Tournaments Filters */}
            {tournamentCount > 0 && (
              <div className="p-5 md:p-6 border-b border-blue-100 bg-gray-50">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Rechercher un tournoi..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <select 
                      value={yearFilter}
                      onChange={(e) => setYearFilter(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Toutes les années</option>
                      {tournamentYears.map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                    <button 
                      onClick={() => { setSearchTerm(''); setYearFilter(''); }}
                      className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
                    >
                      Réinitialiser
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tournaments List */}
            {tournamentCount === 0 ? (
              <div className="p-8 text-center">
                <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-800 mb-2">Aucun tournoi enregistré</h4>
                <p className="text-gray-600">
                  Cet arbitre n'a pas encore officié dans des tournois enregistrés dans le système.
                </p>
              </div>
            ) : (
              <>
                <div className="divide-y divide-blue-50">
                  {displayedTournaments.map((tournament, index) => (
                    <div key={index} className="p-5 md:p-6 hover:bg-blue-50 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                              <div className="text-blue-600 font-bold">
                                {getTournamentYear(tournament)}
                              </div>
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                <h4 className="text-lg font-bold text-gray-800">{tournament.nom}</h4>
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getGradeBadgeColor(arbitre.grade)}`}>
                                  Arbitre {arbitre.grade}
                                </span>
                              </div>
                              
                              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                                <span className="flex items-center">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  {formatDateRange(tournament.date_debut, tournament.date_fin)}
                                </span>
                                {tournament.location && (
                                  <span className="flex items-center">
                                    <MapPin className="w-4 h-4 mr-1" />
                                    {tournament.location}
                                  </span>
                                )}
                                {tournament.pdf_file && (
                                  <a 
                                    href={tournament.pdf_file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center text-blue-600 hover:text-blue-700"
                                  >
                                    <FileText className="w-4 h-4 mr-1" />
                                    Règlement
                                  </a>
                                )}
                              </div>
                              
                              {tournament.description && (
                                <p className="text-gray-700 mt-3">
                                  {tournament.description.length > 200 && !showAllTournaments 
                                    ? `${tournament.description.substring(0, 200)}...`
                                    : tournament.description
                                  }
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-start md:items-end gap-2">
                          <div className="text-xs text-gray-500">
                            {tournament.date_debut && new Date(tournament.date_debut) < new Date() ? (
                              <span className="inline-flex items-center text-green-600">
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                                Terminé
                              </span>
                            ) : (
                              <span className="inline-flex items-center text-blue-600">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mr-1"></div>
                                À venir
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Show More/Less Button */}
                {filteredTournaments.length > 5 && (
                  <div className="p-4 border-t border-blue-100 text-center">
                    <button
                      onClick={() => setShowAllTournaments(!showAllTournaments)}
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    >
                      {showAllTournaments ? (
                        <>
                          <ChevronUp className="w-4 h-4 mr-1" />
                          Voir moins de tournois
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4 mr-1" />
                          Voir tous les tournois ({filteredTournaments.length})
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* No Results Message */}
                {filteredTournaments.length === 0 && tournamentCount > 0 && (
                  <div className="p-8 text-center">
                    <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-800 mb-2">Aucun tournoi trouvé</h4>
                    <p className="text-gray-600 mb-4">
                      Aucun tournoi ne correspond à vos critères de recherche.
                    </p>
                    <button 
                      onClick={() => { setSearchTerm(''); setYearFilter(''); }}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Réinitialiser les filtres
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

         
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-gray-500 bg-white/50 px-4 py-2 rounded-full border border-blue-100">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Arbitre actif • Fédération Algérienne des Échecs</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArbitreDetailsPage