import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/api";

const Coupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    code: "",
    discountType: "percentage",
    expiresAt: "",
    discountValue: "",
    minOrderAmount: "",
  });

  // ✅ Fetch coupons
  const fetchCoupons = async () => {
    try {
      const res = await API.get("/admin/coupons");
      setCoupons(res.data.coupons);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  // ✅ Create coupon
  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await API.post("/admin/coupons", form);
      setForm({
        code: "",
        discountType: "percentage",
        discountValue: "",
        expiresAt: "",
        minOrderAmount: "",
      });
      fetchCoupons();
    } catch (err) {
      console.error(err);
    }
  };

  console.log(coupons);
  // ✅ Delete coupon
  const deleteCoupon = async (id) => {
    if (!window.confirm("Delete this coupon?")) return;

    await API.delete(`/admin/coupons/${id}`);
    fetchCoupons();
  };

  return (
    <AdminLayout>
      <div className="m-0 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6 ">
        {/* HEADER */}
        <h1 className="text-3xl font-bold mb-8 tracking-wide">
          🎟️ Coupons Management
        </h1>

        {/* CREATE FORM */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 mb-8 shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Create Coupon</h2>

          <form onSubmit={handleCreate} className="grid md:grid-cols-5 gap-4">
            <input
              placeholder="Code"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              className="bg-white/10 border border-white/20 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <select
              value={form.discountType}
              onChange={(e) =>
                setForm({ ...form, discountType: e.target.value })
              }
              className="bg-white/10 border border-white/20 p-3 rounded-lg"
            >
              <option value="percentage">Percentage</option>
              <option value="flat">Flat</option>
            </select>

            <input
              placeholder="Discount"
              type="number"
              value={form.discountValue}
              onChange={(e) =>
                setForm({ ...form, discountValue: e.target.value })
              }
              className="bg-white/10 border border-white/20 p-3 rounded-lg"
            />

            <input
              placeholder="Min Order"
              type="number"
              value={form.minOrderAmount}
              onChange={(e) =>
                setForm({ ...form, minOrderAmount: e.target.value })
              }
              className="bg-white/10 border border-white/20 p-3 rounded-lg"
            />

            <input
              type="date"
              value={form.expiresAt}
              onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
              className="bg-white/10 border border-white/20 p-3 rounded-lg"
            />

            <button className="col-span-full bg-gradient-to-r from-purple-500 to-pink-500 py-3 rounded-lg font-semibold hover:scale-105 transition">
              ✨ Create Coupon
            </button>
          </form>
        </div>

        {/* TABLE */}
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl overflow-hidden shadow-xl">
          <table className="w-full">
            <thead className="bg-white/10 text-gray-300 text-sm uppercase">
              <tr>
                <th className="p-4 text-left">Code</th>
                <th>Type</th>
                <th>Discount</th>
                <th>Min Order</th>
                <th>Expiry</th>
                <th>Status</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {coupons.map((c) => (
                <tr
                  key={c._id}
                  className="border-t border-white/10 hover:bg-white/5 transition"
                >
                  <td className="p-4 font-semibold">{c.code}</td>

                  <td className="text-gray-300">{c.discountType}</td>

                  <td>
                    {c.discountType === "percentage"
                      ? `${c.discountValue}%`
                      : `₹${c.discountValue}`}
                  </td>

                  <td>₹{c.minOrderAmount}</td>

                  {/* EXPIRY */}
                  <td className="text-sm text-gray-400">
                    {new Date(c.expiresAt).toLocaleDateString()}
                  </td>

                  {/* STATUS */}
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        c.isActive
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {c.isActive ? "Active" : "Expired"}
                    </span>
                  </td>

                  {/* ACTION */}
                  <td className="text-center">
                    <button
                      onClick={() => deleteCoupon(c._id)}
                      className="bg-red-500/80 px-3 py-1 rounded-lg hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {coupons.length === 0 && (
            <div className="text-center py-10 text-gray-400">
              No coupons found 😔
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Coupons;
