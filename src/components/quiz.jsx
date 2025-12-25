import { useState } from "react";

const questions = [
  {
    text: "How have you been feeling lately?",
    helper: "There is no right or wrong answer.",
    options: [
      { emoji: "😔", text: "Overwhelmed" },
      { emoji: "😟", text: "Anxious" },
      { emoji: "😶", text: "Emotionally numb" },
      { emoji: "🙂", text: "Mostly okay" },
    ],
  },
  {
    text: "What kind of support are you looking for right now?",
    helper: "Pick what feels most helpful.",
    options: [
      { emoji: "🗣️", text: "Someone to talk to" },
      { emoji: "🧠", text: "Understanding my patterns" },
      { emoji: "💪", text: "Coping strategies" },
      { emoji: "❤️", text: "Emotional support" },
    ],
  },
  {
    text: "Have you tried therapy before?",
    options: [
      { emoji: "🌱", text: "No, this is my first time" },
      { emoji: "🙂", text: "Yes, briefly" },
      { emoji: "✅", text: "Yes, ongoing" },
    ],
  },
  {
    text: "What therapist style do you prefer?",
    options: [
      { emoji: "🧸", text: "Gentle and supportive" },
      { emoji: "🎯", text: "Direct and goal-oriented" },
      { emoji: "⚖️", text: "A balance of both" },
    ],
  },
  {
    text: "How do you want to attend sessions?",
    options: [
      { emoji: "📹", text: "Video calls" },
      { emoji: "💬", text: "Chat-based" },
      { emoji: "📞", text: "Voice calls" },
    ],
  },
  {
    text: "How structured should sessions be?",
    options: [
      { emoji: "🌊", text: "Free-flowing conversations" },
      { emoji: "📋", text: "Some structure" },
      { emoji: "🧠", text: "Very structured" },
    ],
  },
];

export default function Quiz({ onFinish }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);

  const question = questions[current];
  const progress = ((current + 1) / questions.length) * 100;

  function handleNext() {
    const updatedAnswers = [...answers, selected];
    setAnswers(updatedAnswers);
    setSelected(null);

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      onFinish(updatedAnswers); // 🔥 SEND ANSWERS TO APP
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex justify-center">
      <div className="w-full max-w-md px-6 py-8 flex flex-col justify-between">

        {/* Progress */}
        <div>
          <p className="text-sm text-gray-400">
            Question {current + 1} of {questions.length}
          </p>
          <div className="w-full bg-gray-200 h-1 rounded-full mt-2 overflow-hidden">
            <div
            className="bg-gradient-to-r from-indigo-400 to-purple-400 h-1 rounded-full"

              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div key={current} className="mt-10 animate-slide-fade">

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug">
            {question.text}
          </h2>

          {question.helper && (
            <p className="text-gray-500 mt-3">
              {question.helper}
            </p>
          )}

          <div className="mt-8 space-y-4">
            {question.options.map((opt, i) => (
              <div
  key={i}
  onClick={() => setSelected(opt.text)}
  className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer 
    transition-all duration-300 ease-out
    ${
      selected === opt.text
        ? "bg-indigo-100 border-indigo-500 shadow-md scale-[1.02]"
        : "bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300"
    }`}
>

             <span
  className={`text-2xl transition-transform duration-300 ${
    selected === opt.text ? "scale-110" : ""
  }`}
>
  {opt.emoji}
</span>

                <span className="font-medium text-gray-800">
                  {opt.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
        
          disabled={!selected}
          onClick={handleNext}
          className={`w-full mt-10 py-3 rounded-xl font-medium transition-all duration-200
            ${
              selected
                ? "bg-indigo-500 text-white hover:bg-indigo-600 active:scale-[0.98]"
                : "bg-gray-300 text-gray-400 cursor-not-allowed"
            }`}
        >
          {current === questions.length - 1 ? "Finish" : "Next"}
        </button>

      </div>
    </div>
  );
}
