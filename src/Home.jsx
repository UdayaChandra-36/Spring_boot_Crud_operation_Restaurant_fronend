
import React, { useEffect, useState } from "react";
import api from "./api";

import Navbar from "./Navbar.jsx";
import Hero from "./Hero.jsx";
import FoodMenu from "./foodmenu.jsx";
import About from "./About.jsx";
import Footer from "./footer.jsx";

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [restaurantResponse, foodResponse] = await Promise.all([
          api.get("/restaurant/GetAllRest"),
          api.get("/FoodItems/getfooditem"),
        ]);

        setRestaurants(restaurantResponse.data || []);
        setFoodItems(foodResponse.data || []);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Unable to load restaurant data. Check your backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero search={search} setSearch={setSearch} />

        {loading ? (
          <div className="loading-state">
            <div className="loader"></div>
            <p>Loading delicious food...</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        ) : (
          <FoodMenu
            foodItems={foodItems}
            restaurants={restaurants}
            search={search}
          />
        )}

        <About />
      </main>

      <Footer />
    </>
  );
}

export default Home;
