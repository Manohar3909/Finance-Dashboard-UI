import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import RoleSwitcher from "./components/RoleSwitcher";
import DarkToggle from "./components/DarkToggle";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Finance Dashboard</h1>

        <div className="flex gap-4">
          <RoleSwitcher />
          <DarkToggle />
        </div>
      </div>

      {/* Dashboard Cards */}
      <Dashboard />

      {/* Charts */}
      <Charts />

      {/* Transactions */}
      <Transactions />

      {/* Insights */}
      <Insights />

    </div>
  );
}