import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Stats from "../components/Stats";
import SalesChart from "../components/SalesChart";
import Products from "../components/Products";
import Orders from "../components/Orders";

export default function Dashboard() {

  // SEARCH

  const [search, setSearch] = useState("");

  // TOTAL PRODUCTS

  const [totalProducts, setTotalProducts] =
    useState(0);

  // NOTIFICATIONS

  const [notifications, setNotifications] =
    useState([
      "Welcome Admin"
    ]);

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

        {/* STATS */}

        <Stats
          totalProducts={totalProducts}
        />

        {/* CHART */}

        <div className="card shadow-sm p-4 mt-4">

          <SalesChart />

        </div>

        {/* PRODUCTS */}

        <div className="card shadow-sm p-4 mt-4">

          <Products
            search={search}
            notifications={notifications}
            setNotifications={setNotifications}
            setTotalProducts={setTotalProducts}
          />

        </div>

        {/* ORDERS */}

        <div className="card shadow-sm p-4 mt-4">

          <Orders
            search={search}
          />

        </div>

      </div>

    </div>

  );
}