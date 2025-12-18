import React from "react";
import "./Homepage.css";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpeg";

function HomePage() {
  return (
    <div className="homepage">
      <section className="hero">
        <h1>Level Up Your Gaming Experience</h1>
        <p>
          Join the ultimate hub for gamers and developers. Discover new games,
          publish your own and become part of an epic community.
        </p>
        <button className="hero-btn">Get Started</button>
      </section>

      <section className="categories">
        <h2>Popular Categories</h2>
        <div className="cat-grid">
          {["Action", "Adventure", "RPG", "Strategy", "Racing"].map((c) => (
            <div key={c} className="cat-card">
              {c}
            </div>
          ))}
        </div>
      </section>

      <section className="stats">
        {[
          { label: "Games", value: "3500+" },
          { label: "Players", value: "12M+" },
          { label: "Categories", value: "120+" },
          { label: "Countries", value: "90+" },
        ].map((s) => (
          <div key={s.label} className="stat-box">
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </section>

      <section className="testimonials">
        <h2>What Players Say</h2>
        <div className="test-grid">
          <div className="test-card">
           “DOCGAME helped me launch my first game effortlessly — truly an amazing platform!”
          </div>
          <div className="test-card">
            Best community and dev tools I’ve used.
          </div>
        </div>
      </section>

      <section className="gallery">
        <h2>Gallery</h2>

        <div className="gallery-grid">
          {[img1, img2, img3, img4].map((image, index) => (
            <img key={index} src={image} alt="gallery" />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
