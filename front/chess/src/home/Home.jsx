import { useEffect, useState } from "react";
import Hero from './hero'
import Navbar from './navbar'
import { NewsSection } from './news'
import TournamentsSection from './tournoi'
import League from './league'
import PuzzleSection from './puzzle'
import Footer from './footer'

export default function Home() {
  const [homeData, setHomeData] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/home/")
      .then(res => res.json())
      .then(data => setHomeData(data));
  }, []);

  if (!homeData) return <div className="py-20 text-center">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <NewsSection news={homeData.news} />
        <TournamentsSection tournaments={homeData.tournaments} />
        <League leagues={homeData.leagues} />
        {homeData.puzzle && <PuzzleSection puzzle={homeData.puzzle} />}
      </main>
      <Footer />
    </div>
  )
}
