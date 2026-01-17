import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";



export default function UserDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true; // 🔒 prevent state update after unmount

    const fetchStores = async () => {
      try {
        setLoading(true);
        const res = await api.get("/user/stores", {
          params: { search },
        });

        if (!isMounted) return;

        const safeData = res.data.map((s) => ({
          ...s,
          userRating: s.userRating ?? null,
          overallRating: s.overallRating ?? null,
        }));

        setStores(safeData);
        setError("");
      } catch (err) {
        if (isMounted) setError("Failed to load stores");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchStores();

    return () => {
      isMounted = false; // 🔥 cleanup
    };
  }, [search]);

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

 const handleRating = async (storeId, rating) => {
  if (!rating || rating < 1 || rating > 5) return;

  try {
    await api.post("/user/rate", {
      store_id: storeId,
      rating
    });

    // refresh list safely
    setSearch((prev) => prev);
  } catch (err) {
    console.error(err);
    alert("Rating failed");
  }
};


  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">User Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <input
          type="text"
          placeholder="Search store by name or address"
          className="border p-2 rounded w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Content */}
      {loading ? (
        <p>Loading stores...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Stores</h2>

          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Store</th>
                <th className="border p-2">Address</th>
                <th className="border p-2">Overall</th>
                <th className="border p-2">Your Rating</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((s) => (
                <tr key={s.id}>
                  <td className="border p-2">{s.name}</td>
                  <td className="border p-2">{s.address}</td>
                  <td className="border p-2">
                          {s.overallRating !== null && !isNaN(Number(s.overallRating))
                              ? Number(s.overallRating).toFixed(1)
                              : "No Ratings"}
                  </td>
                  <td className="border p-2">
                    {s.userRating ?? "Not Rated"}
                  </td>
                  <td className="border p-2">
                    <select
  className="border p-1 rounded"
  value={s.userRating ?? ""}
  onChange={(e) =>
    handleRating(s.id, Number(e.target.value))
  }
>
  <option value="" disabled>Rate</option>
  {[1,2,3,4,5].map(r => (
    <option key={r} value={r}>{r}</option>
  ))}
</select>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
