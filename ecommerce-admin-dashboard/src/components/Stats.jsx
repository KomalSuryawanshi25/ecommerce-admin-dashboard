import {
  FaDollarSign,
  FaShoppingCart,
  FaBox,
  FaUsers
} from "react-icons/fa";

export default function Stats() {

  const data = [

    {
      title: "Revenue",
      value: "₹24,500",
      color: "#2563eb",
      icon: <FaDollarSign />
    },

    {
      title: "Orders",
      value: "1,240",
      color: "#16a34a",
      icon: <FaShoppingCart />
    },

    {
      title: "Products",
      value: "320",
      color: "#f59e0b",
      icon: <FaBox />
    },

    {
      title: "Customers",
      value: "890",
      color: "#dc2626",
      icon: <FaUsers />
    }

  ];

  return (

    <div className="stats-grid">

      {data.map((item, index) => (

        <div className="stat-card" key={index}>

          <div
            className="stat-icon"
            style={{
              background: item.color
            }}
          >
            {item.icon}
          </div>

          <div>

            <p className="text-muted mb-1">
              {item.title}
            </p>

            <h4 className="fw-bold mb-0">
              {item.value}
            </h4>

          </div>

        </div>

      ))}

    </div>

  );
}