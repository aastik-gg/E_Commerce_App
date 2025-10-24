import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Users, Package, ShoppingCart, DollarSign } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const AnalyticsTab = () => {
  const [analyticsData, setAnalyticsData] = useState({
    users: 0,
    products: 0,
    totalSales: 0,
    totalRevenue: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [dailySalesData, setDailySalesData] = useState([]);

  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        const response = await axios.get("/analytics");
        setAnalyticsData(response.data.analyticsData);
        setDailySalesData(response.data.dailySalesData);
      } catch (error) {
        console.error("Error fetching analytics data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalyticsData();
    
  }, []);
  

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AnalyticsCard
          title="Total Users"
          value={analyticsData.users.toLocaleString()}
          icon={Users}
          color="emerald"
        />
        <AnalyticsCard
          title="Total Products"
          value={analyticsData.products.toLocaleString()}
          icon={Package}
          color="teal"
        />
        <AnalyticsCard
          title="Total Sales"
          value={analyticsData.totalSales.toLocaleString()}
          icon={ShoppingCart}
          color="cyan"
        />
        <AnalyticsCard
          title="Total Revenue"
          value={`$${analyticsData.totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          color="lime"
        />
      </div>

      <motion.div
        className="panel rounded-xl p-6 shadow-2xl bg-[rgba(255,255,255,0.02)]"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.22 }}
      >
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={dailySalesData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.1)"
            />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis yAxisId="left" stroke="#9CA3AF" />
            <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
            <Tooltip
              wrapperStyle={{
                backgroundColor: "rgba(10,25,47,0.9)",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              labelStyle={{ color: "#fff" }}
              itemStyle={{ color: "#00D9FF" }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="sales"
              stroke="#00FFA3"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Sales"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="revenue"
              stroke="#00D9FF"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Revenue"
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};
export default AnalyticsTab;

const AnalyticsCard = ({ title, value, icon: Icon, color }) => (
  <motion.div
    className={`rounded-xl panel p-6 overflow-hidden relative border border-[rgba(255,255,255,0.03)]`}
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.48 }}
  >
    <div className="flex justify-between items-center z-10 relative">
      <div>
        <p className="text-(--muted) text-sm mb-1 font-medium">{title}</p>
        <h3 className="text-(--text) text-3xl font-extrabold">{value}</h3>
      </div>
      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[rgba(0,0,0,0.18)] border border-[rgba(255,255,255,0.02)]">
        <Icon className="h-6 w-6 text-(--accent)" />
      </div>
    </div>

    <div className="absolute inset-0 opacity-30 pointer-events-none">
      <div className="w-full h-full bg-gradient-to-br from-[rgba(0,255,163,0.03)] to-[rgba(0,217,255,0.03)]" />
    </div>

    <div className="absolute -bottom-6 -right-6 text-[rgba(255,255,255,0.03)]">
      <Icon className="h-28 w-28 opacity-30" />
    </div>
  </motion.div>
);
