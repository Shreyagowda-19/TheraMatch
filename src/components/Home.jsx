export default function Home({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white flex items-center justify-center px-6">
      <div className="w-full max-w-md text-center animate-slide-fade">

        {/* App Name */}
        <h1 className="text-4xl font-bold text-gray-900">
          Thera<span className="text-indigo-500">Match</span>
        </h1>

        {/* Tagline */}
        <p className="mt-3 text-lg text-gray-600">
          Find the therapist who truly understands you
        </p>

        {/* Illustration */}
        <div className="mt-10 text-6xl">
          🧠💙
        </div>

        {/* Description */}
        <p className="mt-6 text-gray-500 leading-relaxed">
          Answer a few gentle questions and we’ll match you with a therapist
          based on your emotional needs and preferences.
        </p>

        {/* CTA */}
        <button
          onClick={onStart}
          className="mt-10 w-full py-3 rounded-xl bg-indigo-500 text-white font-medium
                     shadow-md hover:bg-indigo-600 active:scale-[0.97] transition-all"
        >
          Start Matching
        </button>

        {/* Trust Hint */}
        <p className="mt-4 text-sm text-gray-400">
          Takes less than 2 minutes • No signup required
        </p>

      </div>
    </div>
  );
}
