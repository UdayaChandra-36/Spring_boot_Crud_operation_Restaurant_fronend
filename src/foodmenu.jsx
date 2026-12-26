
import { useState, useMemo } from "react";
function FoodMenu({ foodItems, restaurants, search }) {
  const [selectedRestaurant, setSelectedRestaurant] = useState("all");

  const filteredItems = useMemo(() => {
    return foodItems.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.item_name?.toLowerCase().includes(searchText) ||
        item.restaurant?.name?.toLowerCase().includes(searchText);

      const matchesRestaurant =
        selectedRestaurant === "all" ||
        String(item.restaurant?.id) === selectedRestaurant;

      return matchesSearch && matchesRestaurant;
    });
  }, [foodItems, search, selectedRestaurant]);

  return (
    <section className="menu-section" id="menu">
      <div className="section-heading">
        <span className="section-tag">OUR SPECIAL MENU</span>
        <h2>Explore Our <span>Delicious Food</span></h2>
        <p>Choose from a variety of delicious meals available at our restaurants.</p>
      </div>

      <div className="menu-filters">
        <div>
          <h3>Popular Dishes</h3>
          <p>Find something delicious today.</p>
        </div>

        <select
          value={selectedRestaurant}
          onChange={(e) => setSelectedRestaurant(e.target.value)}
        >
          <option value="all">All Restaurants</option>

          {restaurants.map((restaurant) => (
            <option key={restaurant.id} value={String(restaurant.id)}>
              {restaurant.name}
            </option>
          ))}
        </select>
      </div>

      {filteredItems.length === 0 ? (
        <div className="empty-state">
          <span>🍽️</span>
          <h3>No food items found</h3>
          <p>Try another search or select a different restaurant.</p>
        </div>
      ) : (
        <div className="food-grid">
          {filteredItems.map((item) => (
            <article className="food-card" key={item.id}>
              <div className="food-image">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700"
                  alt={item.item_name}
                  loading="lazy"
                />
                <span className="food-badge">Popular</span>
              </div>

              <div className="food-details">
                <div className="food-title-row">
                  <h3>{item.item_name}</h3>
                  <span className="food-price">
                    ₹{Number(item.item_price).toFixed(0)}
                  </span>
                </div>

                <p className="restaurant-name">
                  📍 {item.restaurant?.name || "Restaurant"}
                </p>

                <div className="food-card-bottom">
                  <span className="food-stock">
                    {item.quantity > 0
                      ? `${item.quantity} available`
                      : "Currently unavailable"}
                  </span>

                  <span className="food-rating">★ 4.5</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default FoodMenu;
