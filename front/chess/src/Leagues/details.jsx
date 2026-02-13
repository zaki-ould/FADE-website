import { useState, useEffect } from 'react'
import { useParams, Link } from "react-router-dom"
import Navbar from "../home/navbar"

function LeagueDetailsPage() {
  const { id } = useParams()
  const [league, setLeague] = useState(null)
  const [allClubs, setAllClubs] = useState([])
  const [allPlayers, setAllPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch all data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // 1. Fetch league
        const leagueResponse = await fetch(`http://127.0.0.1:8000/api/leagues/${id}/`)
        if (!leagueResponse.ok) throw new Error('League not found')
        const leagueData = await leagueResponse.json()
        setLeague(leagueData)

        // 2. Fetch ALL clubs
        const clubsResponse = await fetch('http://127.0.0.1:8000/api/clubs/')
        const clubsData = await clubsResponse.json()
        setAllClubs(clubsData)

        // 3. Fetch ALL players
        const playersResponse = await fetch('http://127.0.0.1:8000/api/players/')
        const playersData = await playersResponse.json()
        setAllPlayers(playersData)

      } catch (error) {
        console.error('Error fetching data:', error)
        setError('Erreur lors du chargement des données. Veuillez réessayer.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  // Filter clubs by league ID (compare with league.id as number or string)
  const clubsInLeague = allClubs.filter(club => 
    club.league && (club.league.id == id || club.league == id)
  )

  // Filter players by league ID - check if player's club belongs to this league
  const playersInLeague = allPlayers.filter(player => {
    // Player has a club object with league information
    if (player.club && player.club.league) {
      // Check if club's league ID matches
      return player.club.league.id == id
    }
    return false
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

  // Get title abbreviation
  const getTitleAbbr = (title) => {
    const titleMap = {
      'GM': 'GM',
      'IM': 'MI',
      'FM': 'MF',
      'CM': 'MC',
      'WGM': 'GM-F',
      'WIM': 'MI-F',
      'WFM': 'MF-F',
      'WCM': 'MC-F'
    }
    return titleMap[title] || title
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-800">Chargement...</h1>
        </div>
      </div>
    )
  }

  // Error state
  if (error || !league) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-800">League not found</h1>
          <Link to="/leagues" className="text-blue-600 hover:underline mt-4 inline-block">
            ← Back to Leagues
          </Link>
        </div>
      </div>
    )
  }

  // Calculate statistics
  const stats = {
    totalClubs: clubsInLeague.length,
    totalPlayers: playersInLeague.length,
    clubsWithLogo: clubsInLeague.filter(club => club.logo).length,
    clubsWithArabicName: clubsInLeague.filter(club => club.libelle_ar).length,
    playersWithTitles: playersInLeague.filter(player => player.title).length
  }

  // For debugging - log the data
  console.log('League ID:', id)
  console.log('Total clubs:', allClubs.length)
  console.log('Clubs in league:', clubsInLeague.length)
  console.log('Total players:', allPlayers.length)
  console.log('Players in league:', playersInLeague.length)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto py-8 px-4 md:px-6">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            to="/leagues" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Leagues
          </Link>
        </div>

        {/* League Header */}
        <div className="bg-gradient-to-r from-blue-900 to-gray-900 text-white rounded-xl p-6 md:p-8 mb-8 shadow-lg">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                <div className="flex-shrink-0">
                  <img 
                    src={league.logo || "https://via.placeholder.com/80"} 
                    alt={league.libelle}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-lg object-cover ring-2 ring-blue-500"
                  />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold mb-1">{league.libelle}</h1>
                  {league.libelle_ar && (
                    <p className="text-blue-200 text-sm md:text-base" dir="rtl">
                      {league.libelle_ar}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 md:gap-4">
                <div className="bg-blue-800/50 px-3 py-2 rounded-lg min-w-[100px]">
                  <div className="text-xs md:text-sm text-blue-200">Founded</div>
                  <div className="text-lg md:text-xl font-bold">{formatDate(league.date_creation)}</div>
                </div>
                <div className="bg-blue-800/50 px-3 py-2 rounded-lg min-w-[100px]">
                  <div className="text-xs md:text-sm text-blue-200">Clubs</div>
                  <div className="text-lg md:text-xl font-bold">{stats.totalClubs}</div>
                </div>
                <div className="bg-blue-800/50 px-3 py-2 rounded-lg min-w-[100px]">
                  <div className="text-xs md:text-sm text-blue-200">Players</div>
                  <div className="text-lg md:text-xl font-bold">{stats.totalPlayers}</div>
                </div>
                <div className="bg-blue-800/50 px-3 py-2 rounded-lg min-w-[100px]">
                  <div className="text-xs md:text-sm text-blue-200">Location</div>
                  <div className="text-lg md:text-xl font-bold truncate">{league.location || 'Non spécifié'}</div>
                </div>
                <div className="bg-blue-800/50 px-3 py-2 rounded-lg min-w-[100px]">
                  <div className="text-xs md:text-sm text-blue-200">Status</div>
                  <div className="text-lg md:text-xl font-bold">Active</div>
                </div>
              </div>
            </div>
            
            <button className="w-full lg:w-auto bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-md hover:shadow-lg">
              Contact League
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Clubs Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Clubs Section */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">Clubs in this League</h2>
                <span className="text-sm text-gray-600">{clubsInLeague.length} clubs</span>
              </div>
              
              {clubsInLeague.length === 0 ? (
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center">
                  <p className="text-gray-600">No clubs found in this league.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {clubsInLeague.map((club) => {
                    // Count players in this club
                    const clubPlayersCount = playersInLeague.filter(p => 
                      p.club && p.club.id === club.id
                    ).length
                    
                    return (
                      <div key={club.id} className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <div className="p-5">
                          <div className="flex items-start gap-3 mb-4">
                            <div className="flex-shrink-0">
                              <img 
                                src={club.logo || "https://via.placeholder.com/60"} 
                                alt={`${club.libelle} logo`}
                                className="w-12 h-12 md:w-14 md:h-14 rounded-lg object-cover ring-2 ring-gray-200"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h3 className="text-lg md:text-xl font-bold text-gray-800 truncate">{club.libelle}</h3>
                                  {club.libelle_ar && (
                                    <p className="text-gray-600 text-sm truncate" dir="rtl">
                                      {club.libelle_ar}
                                    </p>
                                  )}
                                  <p className="text-gray-600 text-sm truncate">{club.location}</p>
                                </div>
                                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap ml-2">
                                  {clubPlayersCount} members
                                </span>
                              </div>
                              {club.date_creation && (
                                <p className="text-gray-700 text-sm mt-2">
                                  Founded: {formatDate(club.date_creation)}
                                </p>
                              )}
                              {club.division && (
                                <p className="text-gray-700 text-sm mt-1">
                                  Division: {club.division.name}
                                </p>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                            <div className="text-sm">
                              <span className="text-gray-600">Division: </span>
                              <span className="font-bold text-gray-800">
                                {club.division?.name || 'Not specified'}
                              </span>
                            </div>
                            <Link 
                              to={`/clubs/${club.id}`}
                              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
                            >
                              View Club
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                              </svg>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Players Section */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">Players in this League</h2>
                <span className="text-sm text-gray-600">{playersInLeague.length} players</span>
              </div>
              
              {playersInLeague.length === 0 ? (
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center">
                  <p className="text-gray-600">No players found in this league.</p>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Player
                          </th>
                          <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Title
                          </th>
                          <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Club
                          </th>
                          <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {playersInLeague.map((player) => (
                          <tr key={player.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10">
                                  {player.photo ? (
                                    <img 
                                      src={player.photo} 
                                      alt={`${player.prenom} ${player.nom}`}
                                      className="h-10 w-10 rounded-full object-cover"
                                    />
                                  ) : (
                                    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                      <span className="text-gray-600 font-medium">
                                        {player.prenom?.[0]}{player.nom?.[0]}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">
                                    {player.prenom} {player.nom}
                                  </div>
                                  {player.prenom_ar && player.nom_ar && (
                                    <div className="text-xs text-gray-600" dir="rtl">
                                      {player.prenom_ar} {player.nom_ar}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                player.title 
                                  ? "bg-purple-100 text-purple-800" 
                                  : "bg-gray-100 text-gray-800"
                              }`}>
                                {player.title ? getTitleAbbr(player.title) : 'No title'}
                              </span>
                            </td>
                            <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {player.club?.libelle || 'Not affiliated'}
                              </div>
                            </td>
                            <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                              <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                Active
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* League Info Card */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4">League Information</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Founded</h4>
                    <p className="text-gray-800 text-sm">{formatDate(league.date_creation)}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Location</h4>
                    <p className="text-gray-800 text-sm">{league.location || 'Not specified'}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Format</h4>
                    <p className="text-gray-800 text-sm">Regional League Competition</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Status</h4>
                    <p className="text-gray-800 text-sm">Active - Official Federation League</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Contact</h4>
                    <p className="text-gray-800 text-sm">league@{league.libelle?.toLowerCase().replace(/\s+/g, '')}.fae.dz</p>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-gray-200 space-y-3">
                  <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
                    Contact League
                  </button>
                  <button className="w-full border border-gray-300 text-gray-700 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-sm">
                    Download Regulations
                  </button>
                </div>
              </div>

              {/* Quick Stats Card */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 text-sm">Total Clubs</span>
                    <span className="font-bold text-gray-800">{stats.totalClubs}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 text-sm">Total Players</span>
                    <span className="font-bold text-gray-800">{stats.totalPlayers}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 text-sm">Players with Titles</span>
                    <span className="font-bold text-gray-800">
                      {stats.playersWithTitles}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 text-sm">Clubs with Logo</span>
                    <span className="font-bold text-gray-800">
                      {stats.clubsWithLogo}
                    </span>
                  </div>
                </div>
              </div>

              {/* Recent Activity Card */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                    <p className="text-sm text-gray-700">{stats.totalClubs} active clubs in this league</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                    <p className="text-sm text-gray-700">{stats.totalPlayers} registered players</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                    <p className="text-sm text-gray-700">League season ongoing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeagueDetailsPage