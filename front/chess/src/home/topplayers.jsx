export default function TopPlayers({ players }) {
  return (
    <section className="py-12 px-4">
      <h2 className="text-3xl font-bold mb-8">Top Players</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {players.map((player, index) => (
          <div key={player.id} className="p-4 shadow rounded-lg text-center">
            <img
              src={`http://127.0.0.1:8000${player.photo}`}
              className="w-32 h-32 object-cover mx-auto rounded-full"
            />
            <h3 className="mt-3 font-semibold">
              {player.nom} {player.prenom}
            </h3>
            <p className="text-gray-500">#{index + 1}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
