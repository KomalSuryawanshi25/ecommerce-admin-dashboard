import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Orders from "../components/Orders";

export default function OrdersPage() {

  // SEARCH

  const [search, setSearch] = useState("");

  // NOTIFICATIONS

  const [notifications, setNotifications] =
    useState([]);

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