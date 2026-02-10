import "./businessCards.css";

// Import your business card images
import card1 from "../../assets/cards/card1.png";
import card2 from "../../assets/cards/card2.png";
import card3 from "../../assets/cards/card3.png";
import card4 from "../../assets/cards/card4.png";

const cards = [
  { id: 1, image: card1 },
  { id: 2, image: card2 },
  { id: 3, image: card3 },
  { id: 4, image: card4 },
];

export default function BusinessCards() {
  return (
    <section className="ph-hero">
      {/* LEFT CONTENT */}
      <div className="ph-left fade-slide">
        <h1>
          Turning ideas into <span>powerful prints</span>
        </h1>
        <p>
          At <strong>The Print Hub</strong>, we transform designs into premium
          print experiences that elevate your brand.
        </p>
      </div>

      {/* RIGHT CONTENT */}
      <div className="ph-right">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className="ph-card-img float hover-effect"
            style={{ animationDelay: `${index * 0.4}s` }}
          >
            <img src={card.image} alt="Business Card Design" />
          </div>
        ))}
      </div>
    </section>
  );
}
