import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Products from "../components/Products";

export default function ProductsPage() {

  // SEARCH

  const [search, setSearch] = useState("");

  // NOTIFICATIONS

  const [notifications, setNotifications] =
    useState([]);

  // TOTAL PRODUCTS

  const [totalProducts, setTotalProducts] =
    useState(0);

  return (

    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN */}

      <div className="main-content">

        {/* TOPBAR */}

        <Topbar
          search={search}
          setSearch={setSearch}
          notifications={notifications}
        />

        {/* PRODUCTS */}

        <div className="card border-0 shadow-sm rounded-4 p-4">

          <Products
            search={search}
            notifications={notifications}
            setNotifications={setNotifications}
            setTotalProducts={setTotalProducts}
          />

        </div>

      </div>

    </div>

  );
}