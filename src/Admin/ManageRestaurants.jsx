
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "./Admin.css";
import AdminSideBar from "./AdminSidebar.jsx";

function ManageRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchRestaurants = async () => {
    try {
      const response = await api.get("/restaurant/GetAllRest");
      setRestaurants(response.data || []);
    } catch (err) {
      setError("Unable to fetch restaurants.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const addRestaurant = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    setMessage("");
    setError("");
    setSaving(true);

    try {
      await api.post("/restaurant/CreateRest", {
        name: name.trim()
      });

      setMessage("Restaurant added successfully!");
      setName("");
      await fetchRestaurants();

    } catch (err) {
      setError("Failed to add restaurant.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const deleteRestaurant = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this restaurant?"
    );

    if (!confirmed) return;

    setMessage("");
    setError("");

    try {
      await api.delete(`/restaurant/Delres/${id}`);

      setMessage("Restaurant deleted successfully!");
      await fetchRestaurants();

    } catch (err) {
      setError("Unable to delete restaurant. Check whether it has associated food items.");
      console.error(err);
    }
  };

  return (
    <div className="admin-layout">

     <AdminSideBar />

      <main className="admin-content">

  <Link to="/admin" className="back-btn">
        ← Back to Dashboard
      </Link>
        <h1>Manage Restaurants</h1>
        <p>Add, view and delete restaurants.</p>

        <div className="admin-card admin-stat">
          <p>Total Restaurants</p>
          <h2>{restaurants.length}</h2>
        </div>

        {message && (
          <div className="admin-success">{message}</div>
        )}

        {error && (
          <div className="admin-error">{error}</div>
        )}

        <div className="admin-card admin-form-card">

          <h2>Add New Restaurant</h2>

          <form onSubmit={addRestaurant} className="admin-form">

            <label>Restaurant Name</label>

            <input
              type="text"
              placeholder="Enter restaurant name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <button
              type="submit"
              className="admin-btn"
              disabled={saving}
            >
              {saving ? "Adding..." : "+ Add Restaurant"}
            </button>

          </form>
        </div>

        <div className="admin-card admin-table-card">

          <h2>Restaurant List</h2>

          {loading ? (
            <p>Loading restaurants...</p>
          ) : restaurants.length === 0 ? (
            <p>No restaurants found.</p>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Restaurant Name</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {restaurants.map((restaurant) => (
                    <tr key={restaurant.id}>
                      <td>{restaurant.id}</td>
                      <td>{restaurant.name}</td>
                      <td>
                        <button
                          className="admin-delete-btn"
                          onClick={() =>
                            deleteRestaurant(restaurant.id)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

      </main>
    </div>
  );
}

export default ManageRestaurants;
