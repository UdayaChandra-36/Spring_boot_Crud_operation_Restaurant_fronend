import { Link } from "react-router-dom";
import AdminSidebar from "./AdminSidebar.jsx";
import "./Admin.css";

function AdminDashboard() {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content">
        <h1>Admin Dashboard</h1>

        <p className="admin-subtitle">
          Welcome to the FoodZone Management System.
        </p>

        <div className="admin-cards">
          <div className="admin-card">
            <div className="admin-card-icon">🏪</div>
            <h2>Restaurants</h2>
            <p>Manage your restaurant details.</p>

            <Link to="/admin/restaurants" className="admin-btn">
              Manage Restaurants
            </Link>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon">🍔</div>
            <h2>Food Items</h2>
            <p>Manage your restaurant menus.</p>

            <Link to="/admin/fooditems" className="admin-btn">
              Manage Food Items
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;