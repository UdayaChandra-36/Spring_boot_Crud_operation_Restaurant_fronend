import { NavLink } from "react-router-dom";
import "./Admin.css";

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <h2>🍽️ FoodZone Admin</h2>

      <nav>
        <NavLink to="/admin" end>
          Dashboard
        </NavLink>

        <NavLink to="/admin/restaurants">
          Manage Restaurants
        </NavLink>

        <NavLink to="/admin/fooditems">
          Manage Food Items
        </NavLink>

        <NavLink to="/" end>
          View Website
        </NavLink>
      </nav>
    </aside>
  );
}

export default AdminSidebar;