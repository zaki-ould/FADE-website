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
  Crown,
  Flag,
  ChevronRight,
  Star,
  User,
  Target,
  Clock,
  Shield,
  Hash,
  Mail
} from 'lucide-react'

function PlayersPage() {
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [titleFilter, setTitleFilter] = useState('')
  const [clubFilter, setClubFilter] = useState('')
  const [genderFilter, setGenderFilter] = useState('')
  const [ageGroupFilter, setAgeGroupFilter] = useState('')
  const [clubs, setClubs] = useState([])
  const [stats, setStats] = useState({
    total: 0,
    male: 0,
    female: 0,
    internationalMasters: 0,
    fideMasters: 0,
    grandMasters: 0,
    ageGroups: {}
  })

  // Fetch players data from Django API
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        setLoading(true)
        const response = await fetch('http://127.0.0.1:8000/api/players/')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        setPlayers(data)
        calculateStats(data)
        
        // Extract unique clubs
        const uniqueClubs = [...new Set(data.map(p => p.club?.libelle).filter(Boolean))]
        setClubs(uniqueClubs)
        
      } catch (error) {
        console.error('Error fetching players:', error)
        setError('Erreur lors du chargement des joueurs. Veuillez réessayer.')
      } finally {
        setLoading(false)
      }
    }

    fetchPlayers()
  }, [])

  // Calculate statistics from fetched data
  const calculateStats = (playersData) => {
    const now = new Date()
    
    // Calculate age groups
    const ageGroups = {
      junior: 0,
      adult: 0,
      senior: 0
    }
    
    playersData.forEach(player => {
      if (player.date_naissance) {
        const birthDate = new Date(player.date_naissance)
        let age = now.getFullYear() - birthDate.getFullYear()
        const monthDiff = now.getMonth() - birthDate.getMonth()
        if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDate.getDate())) {
          age--
        }
        
        if (age < 18) ageGroups.junior++
        else if (age >= 18 && age <= 40) ageGroups.adult++
        else ageGroups.senior++
      }
    })

    // Count players by gender
    const male = playersData.filter(p => p.sex === 'M').length
    const female = playersData.filter(p => p.sex === 'F').length

    // Count titles
    const titleCounts = playersData.reduce((acc, player) => {
      if (player.title) {
        acc[player.title] = (acc[player.title] || 0) + 1
      }
      return acc
    }, {})

    setStats({
      total: playersData.length,
      male,
      female,
      grandMasters: titleCounts['GM'] || 0,
      internationalMasters: (titleCounts['IM'] || 0) + (titleCounts['WIM'] || 0),
      fideMasters: (titleCounts['FM'] || 0) + (titleCounts['WFM'] || 0),
      candidateMasters: (titleCounts['CM'] || 0) + (titleCounts['WCM'] || 0),
      ageGroups,
      clubsCount: [...new Set(playersData.map(p => p.club?.id).filter(Boolean))].length
    })
  }

  // Filter players based on search and filters
  const filteredPlayers = players.filter(player => {
    const fullName = `${player.prenom || ''} ${player.nom || ''}`.toLowerCase()
    const clubName = player.club?.libelle || ''
    const matchesSearch = fullName.includes(searchTerm.toLowerCase()) ||
                         clubName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (player.title || '').toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesTitle = !titleFilter || player.title === titleFilter
    const matchesClub = !clubFilter || player.club?.libelle === clubFilter
    const matchesGender = !genderFilter || player.sex === genderFilter
    
    // Age group filter
    let matchesAgeGroup = true
    if (ageGroupFilter && player.date_naissance) {
      const now = new Date()
      const birthDate = new Date(player.date_naissance)
      let age = now.getFullYear() - birthDate.getFullYear()
      const monthDiff = now.getMonth() - birthDate.getMonth()
      if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDate.getDate())) {
        age--
      }
      
      if (ageGroupFilter === 'junior' && age >= 18) matchesAgeGroup = false
      if (ageGroupFilter === 'adult' && (age < 18 || age > 40)) matchesAgeGroup = false
      if (ageGroupFilter === 'senior' && age <= 40) matchesAgeGroup = false
    }
    
    return matchesSearch && matchesTitle && matchesClub && matchesGender && matchesAgeGroup
  })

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

  // Get title display name
  const getTitleDisplay = (title) => {
    switch (title) {
      case 'GM':
        return 'Grand Maître'
      case 'IM':
        return 'Maître International'
      case 'FM':
        return 'Maître FIDE'
      case 'CM':
        return 'Maître Candidat'
      case 'WGM':
        return 'Grand Maître Femme'
      case 'WIM':
        return 'Maître International Femme'
      case 'WFM':
        return 'Maître FIDE Femme'
      case 'WCM':
        return 'Maître Candidat Femme'
      default:
        return 'Joueur'
    }
  }

  // Get title color
  const getTitleColor = (title) => {
    switch (title) {
      case 'GM':
      case 'WGM':
        return 'from-amber-600 to-yellow-600'
      case 'IM':
      case 'WIM':
        return 'from-blue-600 to-blue-700'
      case 'FM':
      case 'WFM':
        return 'from-green-600 to-green-700'
      case 'CM':
      case 'WCM':
        return 'from-purple-600 to-purple-700'
      default:
        return 'from-gray-600 to-gray-700'
    }
  }

  // Get title badge color
  const getTitleBadgeColor = (title) => {
    switch (title) {
      case 'GM':
      case 'WGM':
        return 'bg-amber-100 text-amber-800 border-amber-200'
      case 'IM':
      case 'WIM':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'FM':
      case 'WFM':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'CM':
      case 'WCM':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  // Get gender display
  const getGenderDisplay = (gender) => {
    return gender === 'M' ? 'Homme' : gender === 'F' ? 'Femme' : 'Non spécifié'
  }

  // Get gender color
  const getGenderColor = (gender) => {
    return gender === 'M' 
      ? 'text-blue-600 bg-blue-50 border-blue-200' 
      : gender === 'F' 
      ? 'text-pink-600 bg-pink-50 border-pink-200' 
      : 'text-gray-600 bg-gray-50 border-gray-200'
  }

  // Get age group
  const getAgeGroup = (birthDate) => {
    if (!birthDate) return 'Non spécifié'
    
    const age = calculateAge(birthDate)
    if (age === null) return 'Non spécifié'
    
    if (age < 18) return 'Junior'
    if (age <= 40) return 'Adulte'
    return 'Sénior'
  }

  // Reset all filters
  const resetFilters = () => {
    setSearchTerm('')
    setTitleFilter('')
    setClubFilter('')
    setGenderFilter('')
    setAgeGroupFilter('')
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Navbar />
        <div className="container mx-auto py-8 px-4 md:px-6">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Chargement des joueurs...</p>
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
          {/* Decorative chess pieces */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Crown className="w-4 h-4" />
              Fédération Algérienne des Échecs
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Nos Joueurs d'Échecs
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10">
              Découvrez l'élite des joueurs d'échecs algériens, des jeunes espoirs aux grands maîtres internationaux
            </p>
            
            {/* Statistics Cards */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-6">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.total}</span>
                <span className="text-sm text-blue-200">Joueurs Totaux</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.grandMasters}</span>
                <span className="text-sm text-blue-200">Grands Maîtres</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.internationalMasters}</span>
                <span className="text-sm text-blue-200">Maîtres Internationaux</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
                <span className="text-3xl md:text-4xl font-bold block">{stats.clubsCount}</span>
                <span className="text-sm text-blue-200">Clubs Représentés</span>
              </div>
            </div>
          </div>
        </header>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.male}</div>
              <div className="text-sm text-gray-500">Joueurs Hommes</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center">
              <User className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.female}</div>
              <div className="text-sm text-gray-500">Joueuses Femmes</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
              <Crown className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.fideMasters}</div>
              <div className="text-sm text-gray-500">Maîtres FIDE</div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{stats.ageGroups.junior}</div>
              <div className="text-sm text-gray-500">Juniors (-18 ans)</div>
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
                  placeholder="Rechercher un joueur par nom, club ou titre..."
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
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Award className="w-4 h-4 mr-2" />
                Titre FIDE
              </label>
              <select 
                value={titleFilter}
                onChange={(e) => setTitleFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="">Tous les titres</option>
                <option value="GM">Grand Maître (GM)</option>
                <option value="IM">Maître International (IM)</option>
                <option value="FM">Maître FIDE (FM)</option>
                <option value="CM">Maître Candidat (CM)</option>
                <option value="WGM">Grand Maître Femme (WGM)</option>
                <option value="WIM">Maître International Femme (WIM)</option>
                <option value="WFM">Maître FIDE Femme (WFM)</option>
                <option value="WCM">Maître Candidat Femme (WCM)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Trophy className="w-4 h-4 mr-2" />
                Club
              </label>
              <select 
                value={clubFilter}
                onChange={(e) => setClubFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="">Tous les clubs</option>
                {clubs.map(club => (
                  <option key={club} value={club}>{club}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <User className="w-4 h-4 mr-2" />
                Genre
              </label>
              <select 
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="">Tous les genres</option>
                <option value="M">Homme</option>
                <option value="F">Femme</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                Catégorie d'âge
              </label>
              <select 
                value={ageGroupFilter}
                onChange={(e) => setAgeGroupFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white"
              >
                <option value="">Toutes les catégories</option>
                <option value="junior">Junior (-18 ans)</option>
                <option value="adult">Adulte (18-40 ans)</option>
                <option value="senior">Sénior (+40 ans)</option>
              </select>
            </div>
          </div>
          
          {/* Active Filters */}
          {(searchTerm || titleFilter || clubFilter || genderFilter || ageGroupFilter) && (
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
                {titleFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Titre: {getTitleDisplay(titleFilter)}
                    <button 
                      onClick={() => setTitleFilter('')}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {clubFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Club: {clubFilter}
                    <button 
                      onClick={() => setClubFilter('')}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {genderFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Genre: {getGenderDisplay(genderFilter)}
                    <button 
                      onClick={() => setGenderFilter('')}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                )}
                {ageGroupFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Catégorie: {ageGroupFilter === 'junior' ? 'Junior' : ageGroupFilter === 'adult' ? 'Adulte' : 'Sénior'}
                    <button 
                      onClick={() => setAgeGroupFilter('')}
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

        {/* Players Grid */}
        {filteredPlayers.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-12 text-center mb-12">
            <div className="text-gray-400 mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Aucun joueur trouvé</h3>
            <p className="text-gray-600 mb-6">Aucun joueur ne correspond à votre recherche.</p>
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
                <span className="font-semibold">{filteredPlayers.length}</span> joueurs trouvés
              </div>
              <div className="text-sm text-gray-500">
                Trié par titre FIDE
              </div>
            </div>

            {/* Players Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {filteredPlayers.map((player) => {
                const age = calculateAge(player.date_naissance)
                const ageGroup = getAgeGroup(player.date_naissance)
                const fullName = `${player.prenom} ${player.nom}`
                
                return (
                  <div
                    key={player.id}
                    className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
                  >
                    {/* Player Header with Image */}
                    <div className="relative h-48">
                      <img
                        src={player.photo || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop"}
                        alt={fullName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop"
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
                      
                      {/* Title Badge */}
                      {player.title && (
                        <div className="absolute top-4 left-4">
                          <div className={`px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-lg bg-gradient-to-r ${getTitleColor(player.title)}`}>
                            {player.title}
                          </div>
                        </div>
                      )}
                      
                      {/* Age/Gender Badge */}
                      <div className="absolute top-4 right-4">
                        <div className="flex items-center gap-2">
                          {age && (
                            <div className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white">
                              {age} ans
                            </div>
                          )}
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getGenderColor(player.sex)}`}>
                            {getGenderDisplay(player.sex).charAt(0)}
                          </div>
                        </div>
                      </div>
                      
                      {/* Player Name */}
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="text-xl font-bold text-white mb-1">{fullName}</h3>
                        {player.title && (
                          <p className="text-blue-300 text-sm font-medium">
                            {getTitleDisplay(player.title)}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Player Details */}
                    <div className="p-5">
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center text-gray-600">
                          <Trophy className="w-4 h-4 mr-2 text-blue-500" />
                          <span className="text-sm truncate">
                            {player.club?.libelle || 'Club non spécifié'}
                          </span>
                        </div>

                        {age && (
                          <div className="flex items-center text-gray-600">
                            <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                            <span className="text-sm">
                              {age} ans • {ageGroup}
                            </span>
                          </div>
                        )}

                        {player.date_naissance && (
                          <div className="flex items-center text-gray-600">
                            <Clock className="w-4 h-4 mr-2 text-blue-500" />
                            <span className="text-sm">
                              Né le: {formatDate(player.date_naissance)}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Title Display */}
                      {player.title && (
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5 ${getTitleBadgeColor(player.title)}`}>
                          <Crown className="w-3 h-3" />
                          <span>{getTitleDisplay(player.title)}</span>
                        </div>
                      )}

                     
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}

       

        {/* Top Players Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
              <Crown className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Joueurs d'Élite</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {players
              .filter(player => ['GM', 'IM', 'WGM', 'WIM'].includes(player.title))
              .slice(0, 6)
              .map((player) => (
                <div key={player.id} className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-5 border border-blue-100 hover:border-blue-300 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img 
                        src={player.photo || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop"}
                        alt={player.prenom}
                        className="w-16 h-16 rounded-full object-cover ring-4 ring-white"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop"
                        }}
                      />
                      {player.title && (
                        <div className={`absolute -bottom-1 -right-1 px-2 py-1 rounded-full text-xs font-bold text-white ${getTitleBadgeColor(player.title)}`}>
                          {player.title}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{player.prenom} {player.nom}</h4>
                      <div className="text-sm text-gray-600 mb-2">{getTitleDisplay(player.title)}</div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Trophy className="w-3 h-3 mr-1" />
                        {player.club?.libelle || 'Club'}
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/players/${player.id}`}
                    className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Voir profil complet
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              ))
            }
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-8 mb-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <Hash className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">À Propos des Titres FIDE</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="px-2 py-1 bg-amber-100 text-amber-800 rounded text-xs font-bold">GM</div>
                  <h4 className="font-bold text-gray-800">Grand Maître</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Titre le plus prestigieux, accordé aux meilleurs joueurs mondiaux. 
                  Requiert des normes spécifiques dans les tournois internationaux.
                </p>
              </div>
              
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-bold">IM</div>
                  <h4 className="font-bold text-gray-800">Maître International</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Titre international reconnu, nécessitant des performances exceptionnelles 
                  dans des tournois internationaux avec des normes spécifiques.
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-bold">FM</div>
                  <h4 className="font-bold text-gray-800">Maître FIDE</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Titre décerné par la FIDE aux joueurs ayant atteint un classement Elo 
                  minimum de 2300 et rempli certaines conditions.
                </p>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-bold">CM</div>
                  <h4 className="font-bold text-gray-800">Maître Candidat</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Premier titre FIDE pour les joueurs prometteurs, nécessitant un classement 
                  Elo minimum et des performances dans des tournois reconnus.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Vous êtes un Joueur d'Échecs ?</h2>
              <p className="text-blue-100 mb-6 text-lg leading-relaxed">
                Rejoignez notre communauté de joueurs d'échecs en Algérie ! Que vous soyez débutant ou joueur confirmé, 
                il y a toujours une place pour vous dans nos clubs et compétitions.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-200">Intégrez un club près de chez vous</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-200">Participez à des tournois officiels</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-200">Obtenez un classement Elo officiel</span>
                </div>
              </div>
              
              <button className="mt-8 bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-white/25 flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Contactez-nous pour Rejoindre
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper component for check circle
function CheckCircle(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default PlayersPage