import { useEffect, useState } from "react";
import axios from "axios";

export default function Orders({ search = "" }) {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/orders")
      .then((res) => setOrders(res.data));

  }, []);

  // FILTER

  const filteredOrders = orders.filter((order) =>

    order.customer
      .toLowerCase()
      .includes(search.toLowerCase())

  );

  return (

    <div>

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h3 className="fw-bold">
            Orders
          </h3>

          <p className="text-muted">
            Recent customer orders
          </p>

        </div>

      </div>

      <div className="table-responsive">

        <table className="table align-middle">

          <thead>

            <tr>

              <th>ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {filteredOrders.map((order) => (

              <tr key={order.id}>

                <td>
                  #{order.id}
                </td>

                <td>
                  {order.customer}
                </td>

                <td>
                  ${order.amount}
                </td>

                <td>

                  <span
                    className={`badge px-3 py-2 ${
                      order.status === "Delivered"
                        ? "bg-success"
                        : order.status === "Pending"
                        ? "bg-warning"
                        : "bg-danger"
                    }`}
                  >

                    {order.status}

                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}