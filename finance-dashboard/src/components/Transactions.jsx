import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function Transactions() {
  const { transactions, setTransactions, role } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const addTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: "2026-03-10",
      amount: 500,
      category: "New",
      type: "expense"
    };
    setTransactions([...transactions, newTx]);
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">Transactions</h2>

      <input
        className="border p-2 mb-2 w-full dark:bg-gray-800"
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {role === "admin" && (
        <button onClick={addTransaction} className="bg-blue-500 text-white p-2 mb-2 rounded">
          Add Transaction
        </button>
      )}

      <table className="w-full shadow rounded-xl overflow-hidden">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700 text-left">
            <th className="p-2">Date</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Category</th>
            <th className="p-2">Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(t => (
            <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition">
              <td className="p-2">{t.date}</td>
              <td className="p-2">₹{t.amount}</td>
              <td className="p-2">{t.category}</td>
              <td className="p-2">{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}