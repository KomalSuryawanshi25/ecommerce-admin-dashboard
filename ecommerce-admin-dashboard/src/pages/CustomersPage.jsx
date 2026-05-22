import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

import {
  FaUserPlus,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

export default function CustomersPage() {

  // SEARCH

  const [search, setSearch] = useState("");

  // NOTIFICATIONS

  const [notifications] = useState([]);

  // CUSTOMER DATA

  const customers = [

    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "+91 9876543210",
      location: "Mumbai",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },

    {
      id: 2,
      name: "Priya Patel",
      email: "priya@gmail.com",
      phone: "+91 9876543211",
      location: "Pune",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },

    {
      id: 3,
      name: "Aman Singh",
      email: "aman@gmail.com",
      phone: "+91 9876543212",
      location: "Delhi",
      image: "https://randomuser.me/api/portraits/men/22.jpg"
    },

    {
      id: 4,
      name: "Sara Khan",
      email: "sara@gmail.com",
      phone: "+91 9876543213",
      location: "Hyderabad",
      image: "https://randomuser.me/api/portraits/women/65.jpg"
    },

    {
      id: 5,
      name: "Neha Verma",
      email: "neha@gmail.com",
      phone: "+91 9876543214",
      location: "Nashik",
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    },

    {
      id: 6,
      name: "Rohit Jain",
      email: "rohit@gmail.com",
      phone: "+91 9876543215",
      location: "Bangalore",
      image: "https://randomuser.me/api/portraits/men/75.jpg"
    }

  ];

  // SEARCH FILTER

  const filteredCustomers = customers.filter((customer) =>

    customer.name
      .toLowerCase()
      .includes(search.toLowerCase())

  );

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

        {/* HEADER */}

        <div className="d-flex justify-content-between align-items-center mt-4 mb-4">

          <div>

            <h2 className="fw-bold">
              Customers
            </h2>

            <p className="text-muted mb-0">
              Manage customer information
            </p>

          </div>

          <button className="btn btn-primary px-4">

            <FaUserPlus className="me-2" />

            Add Customer

          </button>

        </div>

        {/* CUSTOMER GRID */}

        <div className="row g-4">

          {filteredCustomers.map((customer) => (

            <div
              className="col-md-6 col-lg-4"
              key={customer.id}
            >

              <div className="card border-0 shadow-sm rounded-4 p-4 h-100">

                {/* IMAGE */}

                <div className="text-center">

                  <img
                    src={customer.image}
                    alt={customer.name}
                    className="rounded-circle mb-3"
                    width="90"
                    height="90"
                  />

                  <h5 className="fw-bold">
                    {customer.name}
                  </h5>

                </div>

                {/* DETAILS */}

                <div className="mt-4">

                  <div className="d-flex align-items-center gap-3 mb-3">

                    <FaEnvelope className="text-primary" />

                    <span>
                      {customer.email}
                    </span>

                  </div>

                  <div className="d-flex align-items-center gap-3 mb-3">

                    <FaPhone className="text-success" />

                    <span>
                      {customer.phone}
                    </span>

                  </div>

                  <div className="d-flex align-items-center gap-3">

                    <FaMapMarkerAlt className="text-danger" />

                    <span>
                      {customer.location}
                    </span>

                  </div>

                </div>

                {/* BUTTON */}

                <button className="btn btn-outline-primary w-100 mt-4">

                  View Profile

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}