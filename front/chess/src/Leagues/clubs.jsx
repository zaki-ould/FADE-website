import { useParams, Link } from "react-router-dom"
import Navbar from "../home/navbar"

// Mock data for a specific club with logo
const clubData = {
  id: 1,
  name: "Metropolitan Chess Club",
  location: "New York, NY",
  founded: 1995,
  members: 45,
  avgRating: 1850,
  logo: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=150&h=150&fit=crop&crop=center",
  coverImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h-400&fit=crop",
  description: "The Metropolitan Chess Club is one of the premier chess institutions in New York City. Founded in 1995, we have been nurturing chess talent and promoting competitive play for over two decades. Our club hosts regular tournaments, training sessions with Grandmasters, and community outreach programs.",
  facilities: ["Tournament Hall", "Analysis Room", "Chess Library", "Café", "Online Platform", "Coaching Rooms"],
  contact: {
    email: "info@metrochessclub.org",
    phone: "(212) 555-1234",
    address: "123 Chess Avenue, Manhattan, NY 10001"
  },
  players: [
    { id: 1, name: "Michael Chen", rating: 2150, title: "IM", joined: "2018", status: "Active" },
    { id: 2, name: "Sarah Johnson", rating: 1950, title: "WGM", joined: "2019", status: "Active" },
    { id: 3, name: "David Rodriguez", rating: 1825, title: "FM", joined: "2020", status: "Active" },
    { id: 4, name: "Emma Wilson", rating: 1750, title: "WIM", joined: "2021", status: "Active" },
    { id: 5, name: "Robert Kim", rating: 1680, title: null, joined: "2022", status: "Active" },
    { id: 6, name: "Lisa Thompson", rating: 1625, title: null, joined: "2022", status: "Active" },
    { id: 7, name: "James Miller", rating: 1550, title: null, joined: "2023", status: "Active" },
    { id: 8, name: "Alex Turner", rating: 1480, title: null, joined: "2023", status: "Active" },
  ],
  achievements: [
    { year: "2023", title: "National Club Champions" },
    { year: "2022", title: "Regional League Winners" },
    { year: "2021", title: "Best Chess Academy Award" },
  ]
}

function ClubDetailsPage() {
  const { id } = useParams()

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

        {/* Club Header with Logo */}
        <div className="relative bg-gradient-to-r from-gray-900 to-blue-900 text-white rounded-xl overflow-hidden shadow-lg mb-8">
          <div className="absolute inset-0 opacity-20">
            <img 
              src={clubData.coverImage || "https://via.placeholder.com/1200x400"} 
              alt="Club background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative p-6 md:p-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <img 
                      src={clubData.logo || "https://via.placeholder.com/80"} 
                      alt={`${clubData.name} logo`}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-lg object-cover ring-4 ring-white/20"
                    />
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold mb-1">{clubData.name}</h1>
                    <div className="flex items-center text-blue-200 text-sm md:text-base">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span>{clubData.location}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3 md:gap-4">
                  <div className="bg-blue-800/50 px-3 py-2 rounded-lg min-w-[100px]">
                    <div className="text-xs md:text-sm text-blue-200">Founded</div>
                    <div className="text-lg md:text-xl font-bold">{clubData.founded}</div>
                  </div>
                  <div className="bg-blue-800/50 px-3 py-2 rounded-lg min-w-[100px]">
                    <div className="text-xs md:text-sm text-blue-200">Members</div>
                    <div className="text-lg md:text-xl font-bold">{clubData.members}</div>
                  </div>
                  <div className="bg-blue-800/50 px-3 py-2 rounded-lg min-w-[100px]">
                    <div className="text-xs md:text-sm text-blue-200">Avg Rating</div>
                    <div className="text-lg md:text-xl font-bold">{clubData.avgRating}</div>
                  </div>
                </div>
              </div>
              
              <button className="w-full lg:w-auto bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-md hover:shadow-lg">
                Join Club
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Club Description & Players - Full width on mobile, 2/3 on desktop */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 md:p-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">About the Club</h2>
              <p className="text-gray-700 mb-6">{clubData.description}</p>
              
              <h3 className="text-lg font-bold text-gray-800 mb-4">Club Facilities</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {clubData.facilities.map((facility, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm font-medium">
                    {facility}
                  </span>
                ))}
              </div>

              <h3 className="text-lg font-bold text-gray-800 mb-4">Achievements</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {clubData.achievements.map((achievement, index) => (
                  <div key={index} className="bg-gradient-to-r from-blue-50 to-gray-50 p-4 rounded-lg border border-blue-100">
                    <div className="text-blue-800 font-bold text-lg mb-1">{achievement.year}</div>
                    <div className="text-gray-700 text-sm">{achievement.title}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Players Section */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="p-5 md:p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800">Club Players</h2>
                  <span className="text-sm text-gray-600">{clubData.players.length} players</span>
                </div>
              </div>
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
                        Rating
                      </th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Joined
                      </th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {clubData.players.map((player) => (
                      <tr key={player.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="ml-0 md:ml-4">
                              <div className="text-sm font-medium text-gray-900">{player.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                          {player.title ? (
                            <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                              {player.title}
                            </span>
                          ) : (
                            <span className="text-gray-500 text-sm">—</span>
                          )}
                        </td>
                        <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                          <span className="font-bold text-gray-900">{player.rating}</span>
                        </td>
                        <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {player.joined}
                        </td>
                        <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {player.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar - Full width on mobile, 1/3 on desktop */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Contact Information */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Email</div>
                      <div className="text-sm font-medium text-gray-800">{clubData.contact.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Phone</div>
                      <div className="text-sm font-medium text-gray-800">{clubData.contact.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 mt-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Address</div>
                      <div className="text-sm font-medium text-gray-800">{clubData.contact.address}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activities */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Club Activities</h3>
                <ul className="space-y-3">
                  {[
                    "Weekly Tournaments",
                    "GM Training Sessions",
                    "Youth Programs",
                    "Online Events",
                    "Team Competitions",
                    "Social Gatherings"
                  ].map((activity, index) => (
                    <li key={index} className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700 text-sm">{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Membership Benefits */}
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Membership Benefits</h3>
                <ul className="space-y-2">
                  {[
                    "Access to all club tournaments",
                    "Free training sessions",
                    "Club rating system",
                    "Social events and gatherings",
                    "Discounts on chess materials",
                    "Online platform access"
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg">
                  Join Club Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClubDetailsPage