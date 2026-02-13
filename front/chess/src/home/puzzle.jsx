import { useState } from "react";
import { CheckCircle, XCircle, ChevronDown, ChevronUp, Lightbulb, Send, Award, Brain, Target } from 'lucide-react';

const PuzzleSection = ({ puzzle }) => {
  const [showSolution, setShowSolution] = useState(false);
  const [userMove, setUserMove] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [attempts, setAttempts] = useState(0);

  const checkSolution = () => {
    const user = userMove.trim().toLowerCase();
    const sol = puzzle.solution.toLowerCase();
    setAttempts(attempts + 1);

    if (user === sol) {
      setFeedback({ correct: true, message: "Bravo ! C'est la bonne solution !" });
    } else {
      setFeedback({ correct: false, message: "Ce n'est pas la bonne solution. Essayez encore !" });
    }
  };

  const resetPuzzle = () => {
    setUserMove("");
    setFeedback(null);
    setShowSolution(false);
    setAttempts(0);
  };

  // Difficulty colors
  const difficultyColor = {
    'EASY': 'bg-green-100 text-green-800 border-green-200',
    'MEDIUM': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'HARD': 'bg-red-100 text-red-800 border-red-200',
  }[puzzle.difficulty] || 'bg-gray-100 text-gray-800 border-gray-200';

  const difficultyLabel = {
    'EASY': 'Facile',
    'MEDIUM': 'Intermédiaire',
    'HARD': 'Difficile',
  }[puzzle.difficulty] || puzzle.difficulty;

  return (
    <section className="py-12 px-4 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Header with Title and Difficulty */}
        <div className="mb-8 w-full">
          <div className="flex items-center justify-between flex-wrap gap-4 w-full">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">
              {puzzle.title || "Défi du jour"}
            </h2>
            <div className="flex items-center gap-3">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${difficultyColor}`}>
                {difficultyLabel}
              </span>
              {puzzle.is_daily && (
                <span className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  Puzzle du jour
                </span>
              )}
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-600 mt-3">
            <div className="flex items-center gap-1">
              <Brain className="w-4 h-4" />
              <span>{attempts} essai{attempts !== 1 ? 's' : ''}</span>
            </div>
            {feedback?.correct && (
              <div className="flex items-center gap-1 text-green-600">
                <CheckCircle className="w-4 h-4" />
                <span>Résolu !</span>
              </div>
            )}
          </div>
        </div>

        {/* Main Content - Properly Aligned Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
          {/* Left Column - Chess Board - Takes 2/3 of space */}
          <div className="lg:col-span-2 w-full">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden w-full">
              {/* Image Container - Properly Centered */}
              <div className="relative bg-gray-50 p-6 flex items-center justify-center w-full">
                <div className="relative w-full flex justify-center">
                  <img 
                    src={`http://127.0.0.1:8000${puzzle.image}`} 
                    alt="Puzzle d'échecs"
                    className="max-w-full h-auto object-contain rounded-lg"
                    style={{ maxHeight: '450px' }}
                  />
                </div>
              </div>
              
              {/* Image Caption */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-sm text-gray-600 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Trouvez le meilleur coup pour {puzzle.solution?.includes('#') ? 'faire mat' : 'gagner du matériel'}
              </div>
            </div>
          </div>

          {/* Right Column - Solution Input - Takes 1/3 of space */}
          <div className="lg:col-span-1 w-full">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 lg:sticky lg:top-24 w-full h-fit">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                Votre solution
              </h3>

              {/* Description */}
              <p className="text-gray-700 mb-6 text-sm leading-relaxed">
                {puzzle.description || "Trouvez le meilleur coup dans cette position."}
              </p>

              {/* Input Area */}
              <div className="space-y-4 w-full">
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Entrez votre coup (ex: e4, Nf3, O-O)
                  </label>
                  <div className="flex gap-2 w-full">
                    <input
                      value={userMove}
                      onChange={(e) => setUserMove(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && checkSolution()}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-gray-50 focus:bg-white text-gray-900"
                      placeholder="e4, Nf3, O-O..."
                    />
                    <button
                      onClick={checkSolution}
                      disabled={!userMove.trim()}
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-md hover:shadow-lg whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" />
                      Vérifier
                    </button>
                  </div>
                </div>

                {/* Feedback Message */}
                {feedback && (
                  <div className={`p-4 rounded-lg flex items-start gap-3 w-full ${
                    feedback.correct 
                      ? 'bg-green-50 border border-green-200' 
                      : 'bg-red-50 border border-red-200'
                  }`}>
                    {feedback.correct ? (
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className={`text-sm font-medium ${
                        feedback.correct ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {feedback.message}
                      </p>
                      {!feedback.correct && attempts >= 2 && (
                        <p className="text-xs text-gray-600 mt-1">
                          Besoin d'aide ? Regardez la solution ci-dessous.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Solution Toggle */}
                <div className="border-t border-gray-200 pt-4 mt-2 w-full">
                  <button
                    onClick={() => setShowSolution(!showSolution)}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-gray-700"
                  >
                    <span className="font-medium flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      {showSolution ? "Cacher la solution" : "Voir la solution"}
                    </span>
                    {showSolution ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {/* Solution Content */}
                  {showSolution && (
                    <div className="mt-4 p-5 bg-blue-50 rounded-lg border border-blue-200 w-full">
                      <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <Award className="w-4 h-4 text-blue-600" />
                        Solution
                      </h4>
                      <div className="bg-white p-3 rounded-lg border border-blue-100 mb-3">
                        <code className="text-lg font-mono font-bold text-blue-700 break-all">
                          {puzzle.solution}
                        </code>
                      </div>
                      {puzzle.explanation && (
                        <>
                          <h5 className="font-semibold text-gray-800 text-sm mb-1">
                            Explication :
                          </h5>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {puzzle.explanation}
                          </p>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Reset Button */}
                <div className="pt-2">
                  <button
                    onClick={resetPuzzle}
                    className="text-sm text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-1"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Réinitialiser
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer - Chess Notation Tips */}
        <div className="mt-12 w-full flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-xs text-gray-600 flex-wrap">
            <span className="font-semibold">Notation:</span>
            <span className="font-mono">e4</span>
            <span className="text-gray-400">•</span>
            <span className="font-mono">Nf3</span>
            <span className="text-gray-400">•</span>
            <span className="font-mono">O-O</span>
            <span className="text-gray-400">•</span>
            <span className="font-mono">Qxd4</span>
            <span className="text-gray-400">•</span>
            <span className="font-mono">Bxe5+</span>
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default PuzzleSection;