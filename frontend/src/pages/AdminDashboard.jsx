import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { logout } = useAuth();

 //stats
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [loading, setLoading] = useState(true);

//users
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: "", email: "", role: "" });
  const [sort, setSort] = useState({ field: "name", order: "ASC" });

//store
  const [stores, setStores] = useState([]);

  //modal
  const [showAddUser, setShowAddUser] = useState(false);
  const [showAddStore, setShowAddStore] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

//forms
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "USER",
  });

  const [newStore, setNewStore] = useState({
    name: "",
    email: "",
    address: "",
    owner_id: "",
  });

 //fetch

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await api.get("/admin/dashboard");
        setStats(res.data);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  useEffect(() => {
    const loadUsers = async () => {
      const res = await api.get("/admin/users", {
        params: { ...filters, sort: sort.field, order: sort.order },
      });
      setUsers(res.data);
    };
    loadUsers();
  }, [filters, sort]);

  useEffect(() => {
    const loadStores = async () => {
      const res = await api.get("/admin/stores");
      setStores(res.data);
    };
    loadStores();
  }, []);

//handler

  const handleAddUser = async () => {
    await api.post("/admin/add-user", newUser);
    setShowAddUser(false);
    setNewUser({ name: "", email: "", address: "", password: "", role: "USER" });
  };

  const handleAddStore = async () => {
    await api.post("/admin/add-store", newStore);
    setShowAddStore(false);
    setNewStore({ name: "", email: "", address: "", owner_id: "" });
  };

  

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">
          Logout
        </button>
      </div>

      {/* STATS */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {["users", "stores", "ratings"].map((k) => (
            <div key={k} className="bg-white p-6 rounded shadow">
              <p className="text-gray-500">Total {k}</p>
              <p className="text-3xl font-bold">{stats[k]}</p>
            </div>
          ))}
        </div>
      )}

      {/* USERS */}
      <div className="bg-white p-6 rounded shadow">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">Users</h2>
          <button
            onClick={() => setShowAddUser(true)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + Add User
          </button>
        </div>

        {/* FILTERS */}
        <div className="grid md:grid-cols-4 gap-4 mb-4">
          <input placeholder="Name" className="border p-2 rounded"
            onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
          <input placeholder="Email" className="border p-2 rounded"
            onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
          <select className="border p-2 rounded"
            onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
            <option value="">All Roles</option>
            <option>ADMIN</option>
            <option>USER</option>
            <option>STORE_OWNER</option>
          </select>
          <button
            onClick={() => setSort({ field: "name", order: sort.order === "ASC" ? "DESC" : "ASC" })}
            className="bg-blue-600 text-white rounded px-4"
          >
            Sort ({sort.order})
          </button>
        </div>

        {/* TABLE */}
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Address</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td className="border p-2">{u.name}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.address}</td>
                <td className="border p-2">{u.role}</td>
                <td className="border p-2">
                  <button
                    className="text-blue-600 underline"
                    onClick={() => setSelectedUser(u)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* STORES */}
      <div className="bg-white p-6 rounded shadow mt-8">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">Stores</h2>
          <button
            onClick={() => setShowAddStore(true)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + Add Store
          </button>
        </div>

        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Address</th>
              <th className="border p-2">Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((s) => (
              <tr key={s.id}>
                <td className="border p-2">{s.name}</td>
                <td className="border p-2">{s.email}</td>
                <td className="border p-2">{s.address}</td>
                <td className="border p-2">
                  {s.rating !== null && !isNaN(Number(s.rating))
                    ? Number(s.rating).toFixed(1)
                    : "No Ratings"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD USER MODAL */}
      {showAddUser && (
        <Modal title="Add User" onClose={() => setShowAddUser(false)}>
          {["name", "email", "address", "password"].map((f) => (
            <input key={f} placeholder={f} className="border p-2 w-full mb-2"
              type={f === "password" ? "password" : "text"}
              onChange={(e) => setNewUser({ ...newUser, [f]: e.target.value })} />
          ))}
          <select className="border p-2 w-full mb-4"
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
            <option>USER</option>
            <option>ADMIN</option>
            <option>STORE_OWNER</option>
          </select>
          <button onClick={handleAddUser} className="bg-blue-600 text-white px-4 py-2 rounded">
            Save
          </button>
        </Modal>
      )}

      {/* ADD STORE MODAL */}
      {showAddStore && (
        <Modal title="Add Store" onClose={() => setShowAddStore(false)}>
          {["name", "email", "address", "owner_id"].map((f) => (
            <input key={f} placeholder={f} className="border p-2 w-full mb-2"
              onChange={(e) => setNewStore({ ...newStore, [f]: e.target.value })} />
          ))}
          <button onClick={handleAddStore} className="bg-blue-600 text-white px-4 py-2 rounded">
            Save
          </button>
        </Modal>
      )}

      {/* USER DETAILS MODAL */}
      {selectedUser && (
        <Modal title="User Details" onClose={() => setSelectedUser(null)}>
          <p><b>Name:</b> {selectedUser.name}</p>
          <p><b>Email:</b> {selectedUser.email}</p>
          <p><b>Address:</b> {selectedUser.address}</p>
          <p><b>Role:</b> {selectedUser.role}</p>
          {selectedUser.role === "STORE_OWNER" && (
            <p><b>Rating:</b> {selectedUser.rating ?? "No ratings yet"}</p>
          )}
        </Modal>
      )}
    </div>
  );
}

//modal
function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-full max-w-md">
        <div className="flex justify-between mb-4">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
