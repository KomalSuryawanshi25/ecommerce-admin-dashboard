import { NavLink } from "react-router-dom";

import {
  FaHome,
  FaBox,
  FaShoppingCart,
  FaChartBar,
  FaUsers,
  FaSignOutAlt
} from "react-icons/fa";

export default function Sidebar() {

  return (

    <div className="sidebar">

      {/* LOGO */}

      <div className="logo mb-5">

        <h2 className="fw-bold text-white">
          ADMIN
        </h2>

      </div>

      {/* MENU */}

      <ul className="sidebar-menu">

        <li>

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >

            <FaHome />

            Dashboard

          </NavLink>

        </li>

        <li>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >

            <FaBox />

            Products

          </NavLink>

        </li>

        <li>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >

            <FaShoppingCart />

            Orders

          </NavLink>

        </li>

        <li>

          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >

            <FaChartBar />

            Analytics

          </NavLink>

        </li>

        <li>

          <NavLink
            to="/customers"
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >

            <FaUsers />

            Customers

          </NavLink>

        </li>

      </ul>

      {/* LOGOUT */}

      <div className="mt-auto pt-5">

        <button className="btn btn-danger w-100 rounded-3">

          <FaSignOutAlt className="me-2" />

          Logout

        </button>

      </div>

    </div>

  );
}