import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function AnalyticsPage() {

  // SEARCH

  const [search, setSearch] = useState("");

  // NOTIFICATIONS

  const [notifications] = useState([]);

  // SALES DATA

  const salesData = [

    { month: "Jan", sales: 4000 },
    { month: "Feb", sales: 3000 },
    { month: "Mar", sales: 5000 },
    { month: "Apr", sales: 4500 },
    { month: "May", sales: 6000 },
    { month: "Jun", sales: 5500 }

  ];

  // CATEGORY DATA

  const categoryData = [

    { name: "Electronics", value: 45 },
    { name: "Fashion", value: 25 },
    { name: "Shoes", value: 15 },
    { name: "Accessories", value: 15 }

  ];

  // COLORS

  const COLORS = [
    "#4f46e5",
    "#16a34a",
    "#f59e0b",
    "#ef4444"
  ];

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

        {/* PAGE TITLE */}

        <div className="mb-4 mt-4">

          <h2 className="fw-bold">
            Analytics Dashboard
          </h2>

          <p className="text-muted">
            Sales and business analytics overview
          </p>

        </div>

        {/* CHART GRID */}

        <div className="row g-4">

          {/* LINE CHART */}

          <div className="col-lg-8">

            <div className="card border-0 shadow-sm rounded-4 p-4 h-100">

              <h5 className="fw-bold mb-4">
                Monthly Revenue
              </h5>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <LineChart data={salesData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#4f46e5"
                    strokeWidth={3}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* PIE CHART */}

          <div className="col-lg-4">

            <div className="card border-0 shadow-sm rounded-4 p-4 h-100">

              <h5 className="fw-bold mb-4">
                Categories
              </h5>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <PieChart>

                  <Pie
                    data={categoryData}
                    dataKey="value"
                    outerRadius={100}
                    label
                  >

                    {categoryData.map((entry, index) => (

                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />

                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* BAR CHART */}

          <div className="col-12">

            <div className="card border-0 shadow-sm rounded-4 p-4">

              <h5 className="fw-bold mb-4">
                Product Sales
              </h5>

              <ResponsiveContainer
                width="100%"
                height={350}
              >

                <BarChart data={salesData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="sales"
                    fill="#16a34a"
                    radius={[10, 10, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}