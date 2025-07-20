"use client";
import "@/lib/chart";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Loader2, RefreshCw, Database, ShoppingCart, Package, Users } from "lucide-react";
import dynamic from "next/dynamic";
import clsx from "clsx";

const Pie = dynamic(() => import("react-chartjs-2").then((mod) => mod.Pie), { ssr: false });
const Bar = dynamic(() => import("react-chartjs-2").then((mod) => mod.Bar), { ssr: false });

interface DashboardData {
  sales: Array<{ PAYMENTDATE: string; TOTALSALES: number }>;
  status: Array<{ STATUS: string; COUNTORDERS: number }>;
  topProducts: Array<{ NAME: string; TOTALQUANTITY: number }>;
  paymentMethod: Array<{ METHOD: string; TOTALREVENUE: number }>;
  revenueCity: Array<{ CITYNAME: string; TOTALREVENUE: number }>;
  productsCategory: Array<{ CATEGORYNAME: string; PRODUCTCOUNT: number }>;
  suppliersProduct: Array<{ SUPPLIERNAME: string; PRODUCTCOUNT: number }>;
  ordersEmployee: Array<{ FULLNAME: string; ORDERCOUNT: number }>;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("/api/dashboard");
      if (!response.ok) throw new Error("Failed to fetch dashboard data");
      setData(await response.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
        <Loader2 className="h-10 w-10 animate-spin text-blue-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center p-8 bg-white/80 rounded-2xl shadow-xl backdrop-blur-sm"
        >
          <Database className="h-10 w-10 mx-auto text-red-500" />
          <h2 className="mt-3 text-xl font-semibold text-gray-800">Data Fetch Error</h2>
          <p className="mt-1 text-gray-600">{error}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fetchDashboardData}
            className="mt-5 inline-flex items-center px-5 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white"
          >
            <RefreshCw className="h-4 w-4 mr-2" /> Retry
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (!data) return null;

  const safeData = {
    sales: data.sales || [],
    status: data.status || [],
    topProducts: data.topProducts || [],
    paymentMethod: data.paymentMethod || [],
    revenueCity: data.revenueCity || [],
    productsCategory: data.productsCategory || [],
    suppliersProduct: data.suppliersProduct || [],
    ordersEmployee: data.ordersEmployee || [],
  };

  const totalRevenue = safeData.paymentMethod.reduce((sum, item) => sum + item.TOTALREVENUE, 0);
  const totalOrders = safeData.status.reduce((sum, item) => sum + item.COUNTORDERS, 0);
  const totalProducts = safeData.productsCategory.reduce((sum, item) => sum + item.PRODUCTCOUNT, 0);
  const totalEmployees = safeData.ordersEmployee.length;

  const statusChartData = {
    labels: safeData.status.map((item) => item.STATUS),
    datasets: [{ data: safeData.status.map((item) => item.COUNTORDERS || 0), backgroundColor: ["#10B981", "#F59E0B", "#3B82F6", "#EF4444", "#8B5CF6"], borderWidth: 2, borderColor: "#fff" }],
  };

  const paymentMethodChartData = {
    labels: safeData.paymentMethod.map((item) => item.METHOD),
    datasets: [{ data: safeData.paymentMethod.map((item) => item.TOTALREVENUE || 0), backgroundColor: ["#059669", "#D97706", "#2563EB", "#DC2626", "#7C3AED"], borderWidth: 2, borderColor: "#fff" }],
  };

  const createBarChartData = (items: any[], labelKey: string, dataKey: string, color: string) => ({
    labels: items.map((item) => item[labelKey]),
    datasets: [{ label: labelKey.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase()), data: items.map((item) => Number(item[dataKey]) || 0), backgroundColor: Array(items.length).fill(color) }],
  });

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" as const, labels: { usePointStyle: true, padding: 10 } },
    },
  };

  const barChartOptions = {
    ...chartOptions,
    scales: { y: { beginAtZero: true } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex justify-between items-center mb-12">
        <h1 className="text-6xl font-extrabold tracking-tight text-gray-900">Dashboard</h1>
        <div className="flex space-x-4">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={fetchDashboardData} className="inline-flex items-center px-6 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white shadow-md">
            <RefreshCw className="h-4 w-4 mr-2" /> Refresh
          </motion.button>
          <a href="/add-data" className="inline-flex items-center px-6 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white shadow-md">
            Add New Data
          </a>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
        {[
          { title: "Revenue", value: `$${totalRevenue.toLocaleString()}`, color: "text-green-600", icon: <Database className="h-6 w-6 text-green-500" /> },
          { title: "Orders", value: totalOrders.toLocaleString(), color: "text-blue-600", icon: <ShoppingCart className="h-6 w-6 text-blue-500" /> },
          { title: "Products", value: totalProducts.toLocaleString(), color: "text-purple-600", icon: <Package className="h-6 w-6 text-purple-500" /> },
          { title: "Employees", value: totalEmployees, color: "text-orange-600", icon: <Users className="h-6 w-6 text-orange-500" /> },
        ].map((metric) => (
          <motion.div key={metric.title} whileHover={{ y: -3 }} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-full bg-gray-50">{metric.icon}</div>
              <div>
                <p className="text-sm text-gray-500">{metric.title}</p>
                <p className={clsx("text-4xl font-semibold", metric.color)}>{metric.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {[
          { title: "Order Status", chart: <Pie data={statusChartData} options={chartOptions} /> },
          { title: "Payment Methods", chart: <Pie data={paymentMethodChartData} options={chartOptions} /> },
          { title: "Revenue by City", chart: <Bar data={createBarChartData(safeData.revenueCity, "CITYNAME", "TOTALREVENUE", "rgba(34, 197, 94, 0.8)")} options={barChartOptions} /> },
          { title: "Products by Category", chart: <Bar data={createBarChartData(safeData.productsCategory, "CATEGORYNAME", "PRODUCTCOUNT", "rgba(239, 68, 68, 0.8)")} options={barChartOptions} /> },
          { title: "Top Products", chart: <Bar data={createBarChartData(safeData.topProducts, "NAME", "TOTALQUANTITY", "rgba(147, 51, 234, 0.8)")} options={barChartOptions} /> },
          { title: "Top Employees by Orders", chart: <Bar data={createBarChartData(safeData.ordersEmployee, "FULLNAME", "ORDERCOUNT", "rgba(245, 158, 11, 0.8)")} options={barChartOptions} /> },
        ].map((card, index) => (
          <motion.div key={index} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
            <Card className="rounded-xl shadow-sm hover:shadow-lg transition-shadow bg-white">
              <div className="p-6 border-b">
                <p className="text-lg font-semibold text-gray-700">{card.title}</p>
              </div>
              <div className="h-80 p-6 flex items-center justify-center">{card.chart}</div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
