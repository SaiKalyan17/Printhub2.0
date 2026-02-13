// import { useEffect, useRef, useState } from "react";
// import "./itemCategories.css";

// const categories = [
//   {
//     title: "Business Cards",
//     desc: "Matt, Gloss, Textured, Spot UV, Embossed, Rounded Corners",
//   },
//   {
//     title: "Letterheads",
//     desc: "Corporate & professional letterheads",
//   },
//   {
//     title: "Flyers",
//     desc: "Promotional & marketing flyers",
//   },
//   {
//     title: "Brochures",
//     desc: "Bi-fold, Tri-fold, Multi-page",
//   },
//   {
//     title: "Posters",
//     desc: "A3, A2, A1 & Custom sizes",
//   },
//   {
//     title: "Certificates & Award Sheets",
//     desc: "Premium paper & finishing",
//   },
//   {
//     title: "Stickers & Labels",
//     desc: "Paper, Vinyl, Holographic, Die-cut, Half-cut",
//   },
//   {
//     title: "Menus",
//     desc: "Restaurant, Café, Laminated menus",
//   },
//   {
//     title: "Greeting Cards",
//     desc: "Personal & corporate greetings",
//   },
//   {
//     title: "Thank You Cards",
//     desc: "Minimal & premium designs",
//   },
//   {
//     title: "Bill Books",
//     desc: "Carbonless, Duplicate, Triplicate",
//   },
//   {
//     title: "Notebooks & Diaries",
//     desc: "Custom branded notebooks",
//   },
//   {
//     title: "File Folders",
//     desc: "Corporate, School & Presentation",
//   },
//   {
//     title: "Tags",
//     desc: "Product, Clothing, Price & Hang tags",
//   },
//   {
//     title: "Vouchers & Gift Cards",
//     desc: "Coupons, passes & vouchers",
//   },
//   {
//     title: "Calendars",
//     desc: "Wall, Desk & Pocket calendars",
//   },
// ];

// export default function ItemCategories() {
//   const sectionRef = useRef(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   // Fade-in animation on scroll (desktop)
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("visible");
//         }
//       },
//       { threshold: 0.2 }
//     );

//     if (sectionRef.current) observer.observe(sectionRef.current);
//     return () => observer.disconnect();
//   }, []);

//   // Auto flip cards on mobile
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % categories.length);
//     }, 3500);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="ph-categories" ref={sectionRef}>
//       <h2 className="ph-title">Our Printing Categories</h2>

//       {/* DESKTOP GRID */}
//       <div className="ph-grid">
//         {categories.map((cat, index) => (
//           <div className="ph-card" key={index}>
//             <div className="ph-img-placeholder" />
//             <h3>{cat.title}</h3>
//             <p>{cat.desc}</p>
//           </div>
//         ))}
//       </div>

//       {/* MOBILE FLIP */}
//       <div className="ph-mobile">
//         <div className="ph-mobile-card">
//           <div className="ph-img-placeholder" />
//           <h3>{categories[activeIndex].title}</h3>
//           <p>{categories[activeIndex].desc}</p>
//         </div>
//       </div>
//     </section>
//   );
// }
import { useState } from "react";
import item1 from "../../assets/Items/Bcards.jpeg";
import item6 from "../../assets/Items/brochure.png";
import item2 from "../../assets/Items/certificates.jpeg";
import item3 from "../../assets/Items/Flyers.jpeg";
import item4 from "../../assets/Items/letter.jpeg";
import item5 from "../../assets/Items/poster.jpeg";
import "./itemCategories.css";

const categories = [
  {
    title: "Business Cards",
    desc: "Matt, Gloss, Textured, Spot UV, Embossed, Rounded Corners",
    img: item1,
  },
  {
    title: "Letterheads",
    desc: "Corporate & professional letterheads",
   img: item4,
  },
  {
    title: "Flyers",
    desc: "Promotional & marketing flyers",
    img: item3,
  },
  {
    title: "Brochures",
    desc: "Bi-fold, Tri-fold, Multi-page",
    img: item6,
  },
  {
    title: "Posters",
    desc: "A3, A2, A1 & Custom sizes",
    img: item5,
  },
  {
    title: "Certificates & Award Sheets",
    desc: "Premium paper & finishing",
   img: item2,
  },
];

export default function ItemCategories() {
  const [flippedIndex, setFlippedIndex] = useState(null);

  const handleFlip = (index) => {
    setFlippedIndex(flippedIndex === index ? null : index);
  };

  return (
    <section className="ph-categories">
      <h2 className="ph-title">Our Printing Categories</h2>

      <div className="ph-grid">
        {categories.map((cat, index) => (
          <div
            key={index}
            className={`ph-flip-card ${
              flippedIndex === index ? "flipped" : ""
            }`}
            onClick={() => handleFlip(index)}
          >
            <div className="ph-flip-inner">
              {/* FRONT */}
              <div
                className="ph-flip-front"
                style={{ backgroundImage: `url(${cat.img})` }}
              >
                <div className="ph-overlay">
                  <h3>{cat.title}</h3>
                </div>
              </div>

              {/* BACK */}
              <div className="ph-flip-back">
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
                <span className="ph-hint">Tap to flip back</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

