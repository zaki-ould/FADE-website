import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './home/Home'
import LeaguesPage from './Leagues/leaquePage'
import LeagueDetailsPage from './Leagues/details'
import NationalTeamPage from './Leagues/nationalteam'
import ClubDetailsPage from './Leagues/clubs'
import ArbitresPage from './arbitre/Arbitre'
import ArbitreDetailsPage from './arbitre/Arbitre_details'
import TournamentsPage from './tournaments/TournamentsPage'
import PlayersPage from './joueurs/PlayersPage'
import ClubsPage from './club/clubs'
import About_us from './aboutus/about_us'
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leagues" element={<LeaguesPage />} />
        <Route path="/joueurs" element={<PlayersPage />} />
        <Route path="/leagues/:id" element={<LeagueDetailsPage />} />
        <Route path="/clubs/:id" element={<ClubDetailsPage />} />
        <Route path="/team" element={<NationalTeamPage />} />
        <Route path="/tournaments" element={<TournamentsPage />} />
        <Route path="/arbitres" element={<ArbitresPage />} />
        <Route path="/arbitres/:id" element={<ArbitreDetailsPage />} />
        <Route path="/about_us" element={<About_us />} />
        <Route path="/clubs" element={<ClubsPage />} />



      </Routes>
    </Router>
  )
}