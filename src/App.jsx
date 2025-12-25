import { useState } from "react";
import Quiz from "./components/quiz";
import Loader from "./components/Loader";
import Result from "./components/Result";
import Home from "./components/Home";

import { therapists as therapistData } from "./data/therapists";

export default function App() {
  const [stage, setStage] = useState("home");
  const [selectedTherapist, setSelectedTherapist] = useState(null);

  function handleFinish(userAnswers) {
    setStage("loading");

    setTimeout(() => {
      // AI-style matching
      const scored = therapistData.map((t) => {
        let score = 0;
        userAnswers.forEach((ans) => {
          t.traits.forEach((trait) => {
            if (ans.toLowerCase().includes(trait)) score++;
          });
        });
        return { ...t, score };
      });

      scored.sort((a, b) => b.score - a.score);
      setSelectedTherapist(scored[0]);
      setStage("result");
    }, 1500);
  }
  if (stage === "home") {
  return <Home onStart={() => setStage("quiz")} />;
}

if (stage === "quiz") {
  return <Quiz onFinish={handleFinish} />;
}

  if (stage === "loading") return <Loader />;
  return <Result therapist={selectedTherapist} />;
}
