import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#8B5CF6", "#EC4899", "#6366F1"];

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await API.get("/admin/stats");

      setStats({
        totalOrders: res.data.stats.totalOrders,
        totalProducts: res.data.stats.totalProducts,
        totalUsers: res.data.stats.totalUsers,
      });

      setLoading(false);
    };

    fetchStats();
  }, []);

  const barData = [
    { name: "Orders", value: stats.totalOrders },
    { name: "Products", value: stats.totalProducts },
    { name: "Users", value: stats.totalUsers },
  ];

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8 text-white">
        {/* HEADER */}
        <h1 className="text-4xl font-bold mb-8 tracking-wide">
          📊 Dashboard Overview
        </h1>

        {loading ? (
          <div className="text-gray-400">Loading...</div>
        ) : (
          <>
            {/* 🔥 STATS */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="stat-card purple">
                <p>Total Orders</p>
                <h2>{stats.totalOrders}</h2>
              </div>

              <div className="stat-card pink">
                <p>Total Products</p>
                <h2>{stats.totalProducts}</h2>
              </div>

              <div className="stat-card indigo">
                <p>Total Users</p>
                <h2>{stats.totalUsers}</h2>
              </div>
            </div>

            {/* 📊 CHARTS */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* BAR */}
              <div className="glass-card">
                <h2 className="section-title">📊 Overview</h2>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData}>
                    <XAxis dataKey="name" stroke="#aaa" />
                    <YAxis stroke="#aaa" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#111",
                        border: "none",
                        color: "white",
                      }}
                    />
                    <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                      {barData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* PIE */}
              <div className="glass-card">
                <h2 className="section-title">🥧 Distribution</h2>

                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={barData}
                      dataKey="value"
                      outerRadius={100}
                      innerRadius={60}
                      paddingAngle={5}
                    >
                      {barData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#111",
                        border: "none",
                        color: "white",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {/* STYLES */}
        <style>{`
        .glass-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(12px);
          border-radius: 16px;
          padding: 20px;
          border: 1px solid rgba(255,255,255,0.1);
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        }

        .section-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .stat-card {
          padding: 20px;
          border-radius: 16px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.1);
          transition: 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.6);
        }

        .stat-card p {
          color: #9ca3af;
        }

        .stat-card h2 {
          font-size: 34px;
          font-weight: bold;
          margin-top: 8px;
        }

        .purple h2 { color: #a78bfa; }
        .pink h2 { color: #f472b6; }
        .indigo h2 { color: #818cf8; }
      `}</style>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
