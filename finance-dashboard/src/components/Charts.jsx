import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie } from "recharts";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Charts() {
  const { transactions } = useContext(AppContext);

  const data = transactions.map(t => ({
    name: t.date,
    amount: t.amount
  }));

  const categoryData = Object.values(
    transactions.reduce((acc, t) => {
      if (!acc[t.category]) acc[t.category] = { name: t.category, value: 0 };
      acc[t.category].value += t.amount;
      return acc;
    }, {})
  );

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-6">
      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow">
        <LineChart width={300} height={200} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" />
        </LineChart>
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow">
        <PieChart width={300} height={200}>
          <Pie data={categoryData} dataKey="value" nameKey="name" />
        </PieChart>
      </div>
    </div>
  );
}