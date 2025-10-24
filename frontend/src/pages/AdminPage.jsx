import { BarChart, PlusCircle, ShoppingBasket } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import AnalyticsTab from "../components/AnalyticsTab";
import CreateProductForm from "../components/CreateProductForm";
import ProductsList from "../components/ProductsList";
import { useProductStore } from "../stores/useProductStore";

const tabs = [
  { id: "create", label: "Create Product", icon: PlusCircle },
  { id: "products", label: "Products", icon: ShoppingBasket },
  { id: "analytics", label: "Analytics", icon: BarChart },
];

function AdminPage() {
  const [activeTab, setActiveTab] = useState("create");

    const { fetchAllProducts } = useProductStore();

	useEffect(() => {
		fetchAllProducts();
	}, [fetchAllProducts]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-16">
        <motion.h1
          className="text-4xl font-extrabold mb-8 text-center accent-gradient"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Admin Dashboard
        </motion.h1>

        <div className="flex justify-center mb-8 gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-2 mx-1 rounded-lg transition-all duration-200 text-sm font-medium shadow-sm ${
                activeTab === tab.id ? "scale-105" : "opacity-90"
              }`}
              style={
                activeTab === tab.id
                  ? {
                      background: "linear-gradient(90deg,#06b6d4,#7c3aed)",
                      color: "#06121a",
                      boxShadow: "0 8px 30px rgba(124,58,237,0.12)",
                    }
                  : {
                      background: "rgba(255,255,255,0.02)",
                      color: "var(--muted)",
                      border: "1px solid rgba(255,255,255,0.03)",
                    }
              }
            >
              <tab.icon className="mr-2 h-5 w-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "create" && <CreateProductForm />}
        {activeTab === "products" && <ProductsList />}
        {activeTab === "analytics" && <AnalyticsTab />}
      </div>
    </div>
  );
}

export default AdminPage;
