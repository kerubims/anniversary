import { useState, useEffect } from "react";

// Langkah-langkah sebelum layar utama "?"
const steps = [
  {
    id: "sound",
    message: "pastikan pc atau laptopmu muncul suaranya, tapi bisa juga lek pakai headset atau earphone atau tws terserahmu lek kamu malu 🎧",
    hint: "klik untuk lanjut",
  },
  {
    id: "prepare",
    message: "loh wes prepare beneran a? 😮",
    hint: "klik untuk lanjut",
  },
  {
    id: "rugi",
    message: "rugi lohhh lek gk dengerin suara e jugakkk 😩",
    hint: "klik untuk lanjut",
  },
  {
    id: "enjoy",
    message: "yawes nikmati hadiah 2 tahun anniversary nyaaaaa 🎁",
    hint: "klik untuk lanjut",
  },
  {
    id: "scroll",
    message: "scroll pelan pelan pake scroll warna pink dikanan biar enak ✨",
    hint: "klik untuk lanjut",
  },
  // step terakhir: layar "?"
  {
    id: "question",
    message: null,
    hint: "Tap Anywhere",
  },
];

function IntroScreen({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Lock scroll while visible
  useEffect(() => {
    document.body.style.overflow = isVisible ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [isVisible]);

  const handleClick = () => {
    if (isTransitioning) return;

    const currentStep = steps[stepIndex];

    // Langkah terakhir ("?") — mulai musik & fade out halaman
    if (currentStep.id === "question") {
      setIsFadingOut(true);
      window.dispatchEvent(new CustomEvent("play-music"));
      setTimeout(() => {
        setIsVisible(false);
        if (onComplete) onComplete();
      }, 1200);
      return;
    }

    // Langkah pesan — transisi ke step berikutnya dengan efek fade
    setIsTransitioning(true);
    setTimeout(() => {
      setStepIndex((prev) => prev + 1);
      setIsTransitioning(false);
    }, 300);
  };

  if (!isVisible) return null;

  const current = steps[stepIndex];
  const isQuestion = current.id === "question";

  return (
    <div
      className={`intro-overlay ${isFadingOut ? "fade-out" : ""}`}
      onClick={handleClick}
    >
      <div className={`intro-content ${isTransitioning ? "step-fade-out" : "step-fade-in"}`}>

        {isQuestion ? (
          /* Layar "?" asli */
          <>
            <div className="question-mark">?</div>
            <div className="intro-hint">{current.hint}</div>
          </>
        ) : (
          /* Layar pesan */
          <>
            <div className="intro-step-message">{current.message}</div>
            <div className="intro-hint intro-hint--step">{current.hint}</div>

          </>
        )}

      </div>
    </div>
  );
}

export default IntroScreen;
