import { motion } from "framer-motion";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Dashboard() {
  const { transactions } = useContext(AppContext);

  const income = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const Card = ({ title, value, color }) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`p-6 rounded-2xl shadow-lg ${color} text-white`}
    >
      <h2 className="text-sm opacity-80">{title}</h2>
      <p className="text-2xl font-bold">₹{value}</p>
    </motion.div>
  );

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card title="Balance" value={balance} color="bg-gradient-to-r from-blue-500 to-blue-700" />
      <Card title="Income" value={income} color="bg-gradient-to-r from-green-500 to-green-700" />
      <Card title="Expenses" value={expense} color="bg-gradient-to-r from-red-500 to-red-700" />
    </div>
  );
}