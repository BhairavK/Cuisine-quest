import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      

      <section className="featured-section">
        <h2>Featured Recipes</h2>
        <div className="cards">
          <div className="card">Butter Chicken</div>
          <div className="card">Vegan Salad</div>
          <div className="card">Paneer Tikka</div>
        </div>
      </section>

      <section className="trending-section">
        <h2>Trending Cuisines</h2>
        <div className="cuisines">
          <span>Italian</span>
          <span>Mexican</span>
          <span>Indian</span>
          <span>Thai</span>
        </div>
      </section>
    </div>
  );
};

export default Home;
