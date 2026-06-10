import { useEffect, useRef, useState } from "react";

// Anniversary start date
const START_DATE = new Date("2024-06-11T00:00:00").getTime();

function LoveCounter() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const updateCounter = () => {
      const now = Date.now();
      const distance = now - START_DATE;

      setTime({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    const items = sectionRef.current?.querySelectorAll(".reveal");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section counter-section" ref={sectionRef}>
      <h2 className="section-title reveal">Waktu Bersama ⏰</h2>
      <p className="section-subtitle reveal">
        Setiap detik bersamamu adalah hadiah terindah
      </p>
      <div className="section-divider reveal" />

      <div className="counter-grid reveal">
        <div className="counter-item">
          <div className="counter-value">{time.days}</div>
          <div className="counter-label">Hari</div>
        </div>
        <div className="counter-item">
          <div className="counter-value">{time.hours}</div>
          <div className="counter-label">Jam</div>
        </div>
        <div className="counter-item">
          <div className="counter-value">{time.minutes}</div>
          <div className="counter-label">Menit</div>
        </div>
        <div className="counter-item">
          <div className="counter-value">{time.seconds}</div>
          <div className="counter-label">Detik</div>
        </div>
      </div>

      <h2 className="section-title reveal" style={{ marginTop: "60px" }}>
        Surat Cinta 💌
      </h2>
      <p className="section-subtitle reveal">Klik amplop untuk membukanya</p>

      <div className="envelope-container reveal">
        <div
          className={`envelope ${envelopeOpen ? "open" : ""}`}
          onClick={() => setEnvelopeOpen(!envelopeOpen)}
        >
          <div className="envelope-flap"></div>
          <div className="envelope-front"></div>
          <div className="letter-container">
            <div className="letter">
              <strong>Untuk Sayangku,</strong>
              <br />
              <br />
              Selamat hari jadi yang ke-2 tahun! Semoga kita bisa terus tumbuh
              bareng, saling melengkapi, dan wujudin mimpi-mimpi kita ke
              depannya. Love you to the moon and back! ❤️
              {envelopeOpen && (
                <div
                  style={{
                    marginTop: "20px",
                    fontSize: "0.8rem",
                    opacity: 0.8,
                  }}
                >
                  Klik untuk menutup
                </div>
              )}
            </div>
          </div>
          {!envelopeOpen && (
            <span className="envelope-hint">💌 Klik untuk membuka</span>
          )}
        </div>
      </div>
    </section>
  );
}

export default LoveCounter;
