import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function StoreOwnerDashboard() {
  const { logout } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("api/store-owner/dashboard");
        setData(res.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Store Owner Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <p>Loading dashboard...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <>
          {/* Average Rating */}
          <div className="bg-white p-6 rounded shadow mb-6">
            <p className="text-gray-500 mb-1">Average Rating</p>
            <p className="text-3xl font-bold">
              {data?.averageRating !== null &&
              !isNaN(Number(data?.averageRating))
                ? Number(data.averageRating).toFixed(1)
                : "No ratings yet"}
            </p>

            {data?.message && (
              <p className="text-sm text-gray-500 mt-2">
                {data.message}
              </p>
            )}
          </div>

          {/* Ratings Table */}
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-semibold mb-4">User Ratings</h2>

            {!data?.ratings || data.ratings.length === 0 ? (
              <p className="text-gray-500">No ratings received yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border p-2 text-left">User</th>
                      <th className="border p-2 text-left">Email</th>
                      <th className="border p-2 text-left">Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.ratings.map((r, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="border p-2">{r.name}</td>
                        <td className="border p-2">{r.email}</td>
                        <td className="border p-2 font-semibold">
                          {r.rating}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
