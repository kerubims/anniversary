import { useEffect, useRef } from "react";

const bucketItems = [
  { text: "Jalan-jalan ke pantai berdua 🏖️", done: true },
  { text: "Masak bareng di dapur 🍳", done: true },
  { text: "Road trip keluar kota 🚗", done: true },
  { text: "Nonton sunrise bareng 🌅", done: false },
  { text: "Staycation di hotel fancy 🏨", done: false },
  { text: "Foto couple di studio 📸", done: false },
  { text: "Anniversary dinner mewah 🍽️", done: false },
];

const wishlistItems = [
  { icon: "🏡", label: "House" },
  { icon: "🤍", label: "Wedding" },
  { icon: "💰", label: "Business" },
  { icon: "🏝️", label: "Trip" },
  { icon: "🚗", label: "Car" },
];

function BucketList() {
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
      { threshold: 0.1 },
    );

    const items = sectionRef.current?.querySelectorAll(".reveal");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" ref={sectionRef}>
      <h2 className="section-title reveal">Bucket List Kita 🎯</h2>
      <p className="section-subtitle reveal">
        Hal-hal yang pengen kita lakukan bareng
      </p>
      <div className="section-divider reveal" />

      <div className="bucket-list">
        {bucketItems.map((item, index) => (
          <div
            key={index}
            className={`bucket-item ${item.done ? "done" : ""} reveal`}
            style={{ transitionDelay: `${index * 0.08}s` }}
          >
            <div className="bucket-checkbox">{item.done ? "✓" : ""}</div>
            <span className="bucket-text">{item.text}</span>
          </div>
        ))}
      </div>

      {/* Wishlist */}
      <h3 className="wishlist-title reveal">Our Wishlist ✨</h3>
      <p className="wishlist-subtitle reveal">impian kecil yang semoga jadi nyata bareng kamu</p>

      <div className="wishlist-grid reveal">
        {wishlistItems.map((item, index) => (
          <div
            key={index}
            className="wishlist-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="wishlist-icon">{item.icon}</div>
            <div className="wishlist-label">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BucketList;
