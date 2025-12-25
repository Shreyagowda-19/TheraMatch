export default function Result({ therapist }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex justify-center px-6 py-10">
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-semibold text-gray-900 text-center">
          Your Best Match
        </h2>

        <div className="mt-8 bg-white rounded-2xl p-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center text-2xl">
              🧑‍⚕️
            </div>
            <div>
              <h3 className="font-semibold text-lg">{therapist.name}</h3>
              <p className="text-gray-500 text-sm">
                {therapist.specialty}
              </p>
            </div>
          </div>

         <p className="text-gray-600 mt-4">
  {therapist.description}
</p>

<div className="mt-5 bg-indigo-50 border border-indigo-200 rounded-xl p-4">
  <h4 className="text-sm font-semibold text-indigo-700 mb-2">
    Why this therapist?
  </h4>
  <ul className="text-sm text-indigo-600 space-y-1">
    <li>• Matches your emotional needs</li>
    <li>• Aligns with your preferred therapy style</li>
    <li>• Supports your comfort level</li>
  </ul>
</div>


          <div className="mt-4 flex flex-wrap gap-2">
            {therapist.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <button className="w-full mt-6 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition">
            Start Session
          </button>
        </div>
      </div>
    </div>
  );
}
