import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/api";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await API.get(`/admin/users?search=${search}`);
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search]);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await API.delete(`/admin/users/${id}`);
    fetchUsers();
  };

  const updateUserRole = async (id, role) => {
    await API.put(`/admin/users/${id}/role`, { role });
    fetchUsers();
  };

return (
  <AdminLayout>
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8 text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold tracking-wide">
          👥 Users Management
        </h1>

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="modern-input w-72"
        />
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="text-center py-10 text-gray-400">
          Loading users...
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          No users found 😔
        </div>
      ) : (
        <div className="glass-card overflow-hidden">

          {/* TABLE HEADER */}
          <div className="grid grid-cols-5 p-4 text-gray-400 text-sm uppercase border-b border-gray-700">
            <span>User</span>
            <span>Email</span>
            <span>Role</span>
            <span>Change Role</span>
            <span className="text-center">Action</span>
          </div>

          {/* USERS */}
          {users.map((u) => (
            <div
              key={u._id}
              className="grid grid-cols-5 items-center p-4 border-b border-gray-800 hover:bg-white/5 transition"
            >
              {/* USER */}
              <div className="flex items-center gap-3">
                <div className="avatar">
                  {u.name.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium">{u.name}</span>
              </div>

              {/* EMAIL */}
              <span className="text-sm text-gray-400">{u.email}</span>

              {/* ROLE BADGE */}
              <span
                className={`badge ${
                  u.role === "admin" ? "badge-admin" : "badge-user"
                }`}
              >
                {u.role}
              </span>

              {/* ROLE SELECT */}
              <select
                value={u.role}
                onChange={(e) => updateUserRole(u._id, e.target.value)}
                className="modern-input"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>

              {/* ACTION */}
              <div className="text-center">
                <button
                  onClick={() => deleteUser(u._id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* STYLES */}
      <style>{`
        .glass-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(12px);
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.1);
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        }

        .modern-input {
          padding: 10px;
          border-radius: 10px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          outline: none;
          transition: 0.3s;
        }

        .modern-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 10px rgba(99,102,241,0.6);
        }

        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #ec4899);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .badge {
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          width: fit-content;
        }

        .badge-admin {
          background: rgba(34,197,94,0.2);
          color: #22c55e;
        }

        .badge-user {
          background: rgba(59,130,246,0.2);
          color: #3b82f6;
        }

        .delete-btn {
          background: linear-gradient(135deg, #ef4444, #ec4899);
          padding: 6px 14px;
          border-radius: 8px;
          transition: 0.3s;
        }

        .delete-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 20px rgba(236,72,153,0.4);
        }
      `}</style>

    </div>
  </AdminLayout>
);
};

export default Users;
