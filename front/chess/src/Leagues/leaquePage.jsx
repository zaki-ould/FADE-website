import { useState, useEffect } from 'react'
import { Link } from "react-router-dom"
import { Users, MapPin, Calendar, Award, Star, Search, Filter, ChevronRight, Trophy } from 'lucide-react'
import Navbar from "../home/navbar"

function LeaguesPage() {
  const [leagues, setLeagues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [locationFilter, setLocationFilter] = useState('')

  // Fetch leagues data from Django API
  useEffect(() => {
    const fetchLeagues = async () => {
      try {
        setLoading(true)
        const response = await fetch('http://127.0.0.1:8000/api/leagues/')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        setLeagues(data)
        
      } catch (error) {
        console.error('Error fetching leagues:', error)
        setError('Erreur lors du chargement des ligues. Veuillez réessayer.')
      } finally {
        setLoading(false)
      }
    }

    fetchLeagues()
  }, [])

  // Filter leagues based on search term and location
  const filteredLeagues = leagues.filter(league => {
    const matchesSearch = league.libelle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         league.libelle_ar?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         league.location?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesLocation = !locationFilter || 
                           league.location?.toLowerCase().includes(locationFilter.toLowerCase())
    
    return matchesSearch && matchesLocation
  })

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Date non spécifiée'
    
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

  // Get unique locations for filter dropdown
  const uniqueLocations = [...new Set(leagues
    .map(league => league.location)
    .filter(Boolean)
    .sort()
  )]

  // Calculate league statistics
  const calculateStats = () => {
    const stats = {
      total: leagues.length,
      oldest: leagues.length > 0 ? 
        leagues.reduce((oldest, current) => 
          new Date(current.date_creation) < new Date(oldest.date_creation) ? current : oldest
        ) : null,
      withLogo: leagues.filter(league => league.logo).length,
      withArabicName: leagues.filter(league => league.libelle_ar).length
    }
    return stats
  }

  const stats = calculateStats()

  // Loading state
  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-10">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Chargement des ligues...</p>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-10">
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
    <div> 
      <Navbar/>
      <div className="container mx-auto py-8 px-4 md:px-10">
        {/* Header */}
        <header className="mb-8 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16 text-center rounded-2xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
          
          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Ligues de la Fédération Algérienne des Échecs</h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
              Découvrez toutes les ligues régionales officielles et leurs activités
            </p>
            
            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-8">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/20 min-w-[120px]">
                <span className="text-2xl md:text-3xl font-bold block">{stats.total}</span>
                <span className="text-sm text-blue-200">Ligues Total</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/20 min-w-[120px]">
                <span className="text-2xl md:text-3xl font-bold block">{stats.withLogo}</span>
                <span className="text-sm text-blue-200">Avec Logo</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/20 min-w-[120px]">
                <span className="text-2xl md:text-3xl font-bold block">{stats.withArabicName}</span>
                <span className="text-sm text-blue-200">Nom Arabe</span>
              </div>
            </div>
          </div>
        </header>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher une ligue par nom, localisation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-gray-50 focus:bg-white"
                />
                <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div className="flex gap-3">
              <select 
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white transition-all"
              >
                <option value="">Toutes les régions</option>
                {uniqueLocations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
              <button
                onClick={() => { setSearchTerm(''); setLocationFilter(''); }}
                className="px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* Leagues Grid */}
        {filteredLeagues.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center mb-12">
            <div className="text-gray-400 mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucune ligue trouvée</h3>
            <p className="text-gray-600 mb-6">Aucune ligue ne correspond à votre recherche.</p>
            <button 
              onClick={() => { setSearchTerm(''); setLocationFilter(''); }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                Affichage de <span className="font-semibold">{filteredLeagues.length}</span> ligue{filteredLeagues.length > 1 ? 's' : ''}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLeagues.map((league) => (
                <div
                  key={league.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden transition-all hover:shadow-lg border border-gray-200 hover:border-blue-300 group"
                >
                  <div className="p-6 pb-5">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                            {league.libelle}
                          </h2>
                          {league.libelle_ar && (
                            <span className="text-xs text-gray-500 border border-gray-200 px-2 py-1 rounded">
                              AR
                            </span>
                          )}
                        </div>
                        
                        {league.libelle_ar && (
                          <p className="text-lg text-gray-600 mb-3 text-right font-medium" dir="rtl">
                            {league.libelle_ar}
                          </p>
                        )}
                        
                        {league.location && (
                          <div className="flex items-center text-sm text-gray-600 mb-1">
                            <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                            <span>{league.location}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-shrink-0 ml-4">
                        {league.logo ? (
                          <img
                            src={league.logo}
                            alt={`Logo de ${league.libelle}`}
                            className="w-16 h-16 rounded-xl object-cover border border-gray-200 group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.target.src = "https://via.placeholder.com/100?text=Logo"
                            }}
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-gray-200 flex items-center justify-center">
                            <Trophy className="w-8 h-8 text-blue-400" />
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* League Details */}
                    <div className="space-y-3 mt-4 pt-4 border-t border-gray-100">
                      {league.date_creation && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                          <span>
                            <span className="font-medium">Créée le:</span> {formatDate(league.date_creation)}
                          </span>
                        </div>
                      )}
                      
                      {/* You could add more data here like player count, rating, etc. */}
                      <div className="flex items-center text-sm text-gray-600">
                        <Award className="w-4 h-4 mr-2 text-amber-500" />
                        <span>
                          <span className="font-medium">Ligue Officielle</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center bg-gray-50">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm text-gray-600">
                        <span className="font-medium">Active</span>
                      </span>
                    </div>
                    
                    <Link
                      to={`/leagues/${league.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors group/link"
                    >
                      Voir Détails
                      <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Empty State */}
        {leagues.length === 0 && !loading && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="text-gray-400 mb-4">🏛️</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucune ligue disponible</h3>
            <p className="text-gray-600 mb-6">Aucune ligue n'est actuellement enregistrée dans le système.</p>
          </div>
        )}

        {/* Additional Information */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 mt-12 border border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium text-blue-600 mb-6 border border-blue-100">
                <Trophy className="w-4 h-4" />
                Information Importante
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Souhaitez-vous créer une nouvelle ligue ?
              </h2>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Les ligues régionales sont essentielles au développement des échecs en Algérie. 
                Si vous souhaitez créer une nouvelle ligue dans votre région, contactez la Fédération Algérienne des Échecs.
              </p>
              
              <div className="flex flex-wrap gap-3">
                <button className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium">
                  Contacter la Fédération
                </button>
                <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium">
                  Guide de Création
                </button>
              </div>
            </div>
            
            <div className="flex-shrink-0">
              <div className="w-64 h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center">
                <Trophy className="w-32 h-32 text-blue-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeaguesPage