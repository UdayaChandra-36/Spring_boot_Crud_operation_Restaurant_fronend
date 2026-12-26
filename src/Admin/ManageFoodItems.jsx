import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import AdminSideBar from "./AdminSidebar.jsx";
import "./Admin.css";

function ManageFoodItems() {
  const [restaurants, setRestaurants] = useState([]);
  const [foodItems, setFoodItems] = useState([]);

  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [restaurantId, setRestaurantId] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const restaurantsResponse = await api.get(
        "/restaurant/GetAllRest"
      );

      const foodResponse = await api.get(
        "/FoodItems/getfooditem"
      );

      setRestaurants(restaurantsResponse.data);
      setFoodItems(foodResponse.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addFoodItem = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const foodItem = {
      item_name: itemName.trim(),
      item_price: Number(itemPrice),
      quantity: Number(quantity),
      restaurant: {
        id: Number(restaurantId)
      }
    };

    try {
      await api.post("/FoodItems/Create", foodItem);

      setMessage("Food item added successfully!");

      setItemName("");
      setItemPrice("");
      setQuantity("");
      setRestaurantId("");

      fetchData();
    } catch (err) {
      console.error(err);
      setError("Failed to add food item.");
    }
  };

  return (
    <div className="admin-layout">
      <AdminSideBar />

      <main className="admin-content">

        <Link to="/admin" className="back-btn">
          ← Back to Dashboard
        </Link>

        <h1>Manage Food Items</h1>

        <p className="admin-subtitle">
          Add and manage your restaurant food items.
        </p>

        <div className="admin-stat">
          <h2>{foodItems.length}</h2>
          <p>Total Food Items</p>
        </div>

        <div className="admin-form-card">
          <h2>Add Food Item</h2>

          {message && (
            <p className="admin-success">{message}</p>
          )}

          {error && (
            <p className="admin-error">{error}</p>
          )}

          <form
            className="food-item-form"
            onSubmit={addFoodItem}
          >
            <label>Food Item Name</label>

            <input
              type="text"
              placeholder="Enter food item name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              required
            />

            <label>Price (₹)</label>

            <input
              type="number"
              placeholder="Enter price"
              value={itemPrice}
              onChange={(e) => setItemPrice(e.target.value)}
              min="0.01"
              step="0.01"
              required
            />

            <label>Quantity</label>

            <input
              type="number"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min="1"
              step="1"
              required
            />

            <label>Select Restaurant</label>

            <select
              value={restaurantId}
              onChange={(e) => setRestaurantId(e.target.value)}
              required
            >
              <option value="">Select Restaurant</option>

              {restaurants.map((restaurant) => (
                <option
                  key={restaurant.id}
                  value={restaurant.id}
                >
                  {restaurant.name} (ID: {restaurant.id})
                </option>
              ))}
            </select>

            <button type="submit" className="admin-btn">
              Add Food Item
            </button>
          </form>
        </div>

        <div className="admin-table-card">
          <h2>Food Items List</h2>

          <div className="food-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Food Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Restaurant</th>
                </tr>
              </thead>

              <tbody>
                {foodItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.item_name}</td>
                    <td>₹{item.item_price}</td>
                    <td>{item.quantity}</td>
                    <td>{item.restaurant?.name || "N/A"}</td>
                  </tr>
                ))}

                {foodItems.length === 0 && (
                  <tr>
                    <td colSpan="5">No food items found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ManageFoodItems;