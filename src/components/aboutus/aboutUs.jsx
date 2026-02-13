import "./AboutUs.css";

function AboutUs() {
  return (
    <section className="ph-about">
      <div className="ph-about-container">

        <h2 className="ph-about-title">About The Print Hub</h2>

        <p className="ph-about-subtitle">
          Where Creativity Meets Precision Printing
        </p>

        <div className="ph-about-content">

          <div className="ph-about-card">
            <h3>🎨 Our Mission</h3>
            <p>
              At The Print Hub, we transform ideas into tangible designs.
              From business cards to custom branding materials, we ensure
              premium quality, vibrant colors, and perfect finishing.
            </p>
          </div>

          <div className="ph-about-card">
            <h3>🚀 Our Vision</h3>
            <p>
              To become the most trusted creative printing partner by
              combining innovation, technology, and artistic excellence.
            </p>
          </div>

          <div className="ph-about-card">
            <h3>💎 Why Choose Us?</h3>
            <p>
              High-quality materials, modern printing technology, fast
              delivery, and customer-first service — all in one place.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutUs;