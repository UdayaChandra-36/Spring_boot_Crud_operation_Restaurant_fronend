import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import AdminDashboard from "./Admin/AdminDashboard.jsx";
import ManageRestaurants from "./Admin/ManageRestaurants.jsx";
import ManageFoodItems from "./Admin/ManageFoodItems.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/restaurants"
          element={<ManageRestaurants />}
        />

        <Route
          path="/admin/fooditems"
          element={<ManageFoodItems />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;