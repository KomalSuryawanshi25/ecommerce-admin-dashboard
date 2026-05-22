import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const data = [

  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 5200 },
  { month: "Mar", sales: 6100 },
  { month: "Apr", sales: 4800 },
  { month: "May", sales: 7200 },
  { month: "Jun", sales: 8100 },
  { month: "Jul", sales: 9300 }

];

export default function SalesChart() {

  return (

    <div>

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h3 className="fw-bold">
            Sales Overview
          </h3>

          <p className="text-muted">
            Monthly sales overview
          </p>

        </div>

        <select className="form-select w-auto rounded-pill">

          <option>2026</option>
          <option>2025</option>

        </select>

      </div>

      <ResponsiveContainer width="100%" height={400}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#4f46e5"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );
}