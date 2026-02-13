import { useState, useEffect } from 'react'
import { Link } from "react-router-dom"
import { Search, MapPin, Clock, Trophy, Languages, Star, Award, ChevronRight, Users, Shield, CheckCircle } from 'lucide-react'
import Navbar from "../home/navbar"

function ArbitresPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [gradeFilter, setGradeFilter] = useState('')
  const [arbitresData, setArbitresData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [arbitresStats, setArbitresStats] = useState({
    total: 0,
    international: 0,
    fide: 0,
    national: 0,
    active: 0,
    women: 0
  })

  // Fetch referees data from Django API
  useEffect(() => {
    const fetchReferees = async () => {
      try {
        setLoading(true)
        const response = await fetch('http://127.0.0.1:8000/api/referees/')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        setArbitresData(data)
        
        // Calculate statistics
        calculateStats(data)
        
      } catch (error) {
        console.error('Error fetching referees:', error)
        setError('Erreur lors du chargement des arbitres. Veuillez réessayer.')
      } finally {
        setLoading(false)
      }
    }

    fetchReferees()
  }, [])

  // Calculate statistics from fetched data
  const calculateStats = (referees) => {
    const stats = {
      total: referees.length,
      international: referees.filter(r => r.grade === 'IA').length,
      fide: referees.filter(r => r.grade === 'FA').length,
      national: referees.filter(r => r.grade === 'NA').length,
      active: referees.length, // Assuming all fetched referees are active
      women: 0 // You might need to add gender field to your model or estimate based on names
    }
    setArbitresStats(stats)
  }

  // Filter referees based on search term and grade
  const filteredArbitres = arbitresData.filter(arbitre => {
    const fullName = `${arbitre.prenom || ''} ${arbitre.nom || ''}`.toLowerCase()
    const leagueName = arbitre.league?.name || ''
    const matchesSearch = fullName.includes(searchTerm.toLowerCase()) ||
                         leagueName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (arbitre.grade || '').toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGrade = !gradeFilter || (arbitre.grade || '').toLowerCase().includes(gradeFilter.toLowerCase())
    return matchesSearch && matchesGrade
  })

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Date non disponible'
    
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

  // Get rating style based on grade
  const getRatingStyle = (grade) => {
    switch (grade) {
      case 'IA':
        return 'text-amber-500 bg-amber-50'
      case 'FA':
        return 'text-blue-500 bg-blue-50'
      case 'NA':
        return 'text-green-500 bg-green-50'
      default:
        return 'text-gray-500 bg-gray-50'
    }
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

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-6">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Chargement des arbitres...</p>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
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
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto py-8 px-4 md:px-6">
        {/* Page Header */}
        <header className="mb-10 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16 px-8 text-center rounded-2xl shadow-xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Fédération Algérienne des Échecs
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Nos Arbitres Officiels
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10">
              Des arbitres certifiés garantissant l'excellence et l'équité dans toutes les compétitions d'échecs à travers l'Algérie
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 md:gap-6">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{arbitresStats.total}</span>
                <span className="text-sm text-blue-200">Arbitres Totaux</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{arbitresStats.international}</span>
                <span className="text-sm text-blue-200">Internationaux</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{arbitresStats.fide}</span>
                <span className="text-sm text-blue-200">Arbitres FIDE</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{arbitresStats.national}</span>
                <span className="text-sm text-blue-200">Nationaux</span>
              </div>
            </div>
          </div>
        </header>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{filteredArbitres.length}</div>
              <div className="text-sm text-gray-500">Arbitres Actifs</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{arbitresData.reduce((acc, arb) => acc + (arb.tournaments?.length || 0), 0)}</div>
              <div className="text-sm text-gray-500">Tournois Supervisés</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{arbitresStats.women}</div>
              <div className="text-sm text-gray-500">Arbitres Femmes</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{arbitresStats.international}</div>
              <div className="text-sm text-gray-500">Internationaux</div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher un arbitre par nom, ligue ou grade..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-gray-50 focus:bg-white"
                />
                <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div className="flex gap-3">
              <select 
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="mx-2 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white transition-all"
              >
                <option value="">Tous les grades</option>
                <option value="ia">IA - International Arbiter</option>
                <option value="fa">FA - FIDE Arbiter</option>
                <option value="na">NA - National Arbiter</option>
              </select>
            </div>
          </div>
        </div>

        {/* Arbitres Grid */}
        {filteredArbitres.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center mb-12">
            <div className="text-gray-400 mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucun arbitre trouvé</h3>
            <p className="text-gray-600 mb-6">Aucun arbitre ne correspond à votre recherche.</p>
            <button 
              onClick={() => { setSearchTerm(''); setGradeFilter(''); }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredArbitres.map((arbitre) => (
              <div
                key={arbitre.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
              >
                {/* Arbitre Header with Image */}
                <div className="relative h-52">
                  <img
                    src={arbitre.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"}
                    alt={`${arbitre.prenom} ${arbitre.nom}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-xl font-bold text-white mb-1">{arbitre.prenom} {arbitre.nom}</h3>
                    <p className="text-blue-300 text-sm font-medium">{getGradeDisplay(arbitre.grade)}</p>
                  </div>
                </div>

                {/* Arbitre Details */}
                <div className="p-5">
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                      <span className="text-sm">{arbitre.league?.name || 'Ligue non spécifiée'}</span>
                    </div>

                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2 text-blue-500" />
                      <span className="text-sm">Né le: {formatDate(arbitre.date_naissance)}</span>
                    </div>

                    {arbitre.email && (
                      <div className="flex items-center text-gray-600">
                        <span className="text-sm truncate">📧 {arbitre.email}</span>
                      </div>
                    )}
                  </div>

                  {/* Grade Badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-5 ${getRatingStyle(arbitre.grade)}`}>
                    <Star className="w-3 h-3" />
                    <span>{arbitre.grade}</span>
                  </div>

                  {/* View Details Button */}
                  <Link
                    to={`/arbitres/${arbitre.id}`}
                    className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-medium transition-all group/btn"
                  >
                    Voir le Profil
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Become an Arbiter Section */}
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white rounded-2xl p-8 md:p-12 mb-10 shadow-xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-500/10 rounded-full -translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-blue-500/20 px-4 py-2 rounded-full text-sm font-medium text-blue-300 mb-6">
                <Award className="w-4 h-4" />
                Rejoignez-nous
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Devenez Arbitre Certifié</h2>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                La Fédération Algérienne des Échecs organise régulièrement des formations pour devenir arbitre national ou international.
                Rejoignez notre équipe et contribuez au développement des échecs en Algérie.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-gray-200">Formations certifiées par la FIDE</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-gray-200">Stages pratiques dans les tournois</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-gray-200">Opportunités de carrière internationale</span>
                </li>
              </ul>
              
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-blue-500/25 flex items-center gap-2">
                S'inscrire à la Formation
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Foire aux Questions</h2>
          </div>
          
          <div className="space-y-6">
            <div className="border-b border-gray-100 pb-6">
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">Comment devenir arbitre d'échecs en Algérie ?</h3>
              <p className="text-gray-600 leading-relaxed">
                Pour devenir arbitre, vous devez suivre une formation certifiée par la Fédération Algérienne des Échecs, 
                passer un examen théorique et pratique, et effectuer un stage dans des tournois officiels.
              </p>
            </div>
            <div className="border-b border-gray-100 pb-6">
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">Quels sont les différents grades d'arbitres ?</h3>
              <p className="text-gray-600 leading-relaxed">
                Il existe trois principaux grades : Arbitre National (niveau national), Arbitre FIDE (reconnu internationalement), 
                et Arbitre International (le plus haut niveau, autorisé pour les compétitions mondiales).
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-3 text-lg">Comment contacter un arbitre pour un tournoi ?</h3>
              <p className="text-gray-600 leading-relaxed">
                Vous pouvez faire une demande via notre formulaire en ligne ou contacter directement le bureau des arbitres 
                à la Fédération Algérienne des Échecs. Les arbitres disponibles sont listés sur cette page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArbitresPage