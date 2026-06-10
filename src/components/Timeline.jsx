import { useEffect, useRef } from "react";

const timelineData = [
  {
    date: "Juni 2024",
    title: "Awal Kita Ngedate 💕",
    description:
      "Dari yang awalnya cuma janjian biasa, tiba-tiba jadi momen yang nggak pernah aku lupain. Hari itu rasanya beda banget.",
    side: "left",
    image: "/perjalanan_kita/1.jpg",
  },
  {
    date: "Desember 2024",
    title: "Pertama Kali Natal Bareng 🎄",
    description:
      "Natal tahun ini terasa beda — hangat, penuh canda, dan ada kamu di sisinya. Momen yang bikin makin yakin sama kita.",
    side: "right",
    image: "/perjalanan_kita/2.jpg",
  },
  {
    date: "Juni 2025",
    title: "Perjuangan Sidang Sampai Yudisium 🎓",
    description:
      "Deg-degan, begadang, dan semua drama skripsi itu akhirnya selesai juga. Makasih udah jadi support system terkuat aku.",
    side: "left",
    image: "/perjalanan_kita/3.jpg",
  },
  {
    date: "Juli 2025",
    title: "Ke Pantai Bareng 🌊",
    description:
      "Angin laut, pasir, dan kamu. Nggak butuh destinasi mewah kalau perginya sama orang yang tepat.",
    side: "right",
    image: "/perjalanan_kita/4.jpeg",
  },
  {
    date: "Juni 2026",
    title: "2 Tahun & Terus Berlanjut ❤️",
    description:
      "Dua tahun bersama, dan cerita kita masih panjang. Semoga selamanya ya, sayang!",
    side: "left",
    image: "/perjalanan_kita/5.jpeg",
  },
];

function Timeline() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 },
    );

    const items = sectionRef.current?.querySelectorAll(".tl-item, .reveal");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" ref={sectionRef}>
      <h2 className="section-title reveal">Perjalanan Kita</h2>
      <p className="section-subtitle reveal">
        Dari hari pertama sampai detik ini, setiap langkah bersama kamu
      </p>
      <div className="section-divider reveal" />

      <div className="timeline">
        {timelineData.map((item, index) => (
          <div
            key={index}
            className={`tl-item tl-${item.side}`}
            style={{ transitionDelay: `${index * 0.15}s` }}
          >
            <div className="tl-content">
              <span className="tl-date">{item.date}</span>
              <h3>{item.title}</h3>
              {item.image ? (
                <div className="tl-image-wrapper">
                  <img src={item.image} alt={item.title} className="tl-image" />
                </div>
              ) : (
                <div className="tl-image-placeholder">
                  <span>📷</span>
                  <span className="tl-image-placeholder-text">
                    Tambahkan foto
                  </span>
                </div>
              )}
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;
