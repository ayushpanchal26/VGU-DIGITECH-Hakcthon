import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { searchDiagnosticPatient } from "../../services/api";

export default function HomeDashboard() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setData([]);

    if (!query) return;

    const res = await searchDiagnosticPatient(query);

    if (res.message) {
      setError(res.message);
    } else {
      setData(res);
    }
  };

  return (
    <div className="space-y-8 text-gray-200">

      {/* 🔍 Search Bar */}
      <form onSubmit={handleSearch}>
        <input
          className="w-full max-w-xl px-4 py-3 rounded-xl border border-gray-600 bg-transparent"
          placeholder="Search patient by Health ID..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      {error && <p className="text-red-400">{error}</p>}

      {/* 📋 Pending Requests Table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold mb-4">
          Pending Test Requests
        </h3>

        <table className="w-full text-sm">
          <thead className="text-gray-400 border-b border-gray-700">
            <tr>
              <th className="text-left py-3">Patient Name</th>
              <th>Health ID</th>
              <th>Requested By</th>
              <th>Test Type</th>
              <th>Priority</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {data.map((p, i) => (
              <tr
                key={i}
                className="border-b border-gray-800 hover:bg-[#0f172a]"
              >
                <td className="py-4 text-white">{p.name}</td>
                <td>{p.healthId}</td>
                <td>{p.requestedBy}</td>

                <td className="space-x-2">
                  {p.test.map(t => (
                    <span
                      key={t}
                      className="px-2 py-1 rounded-md bg-blue-900/40 text-blue-300 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </td>

                <td>
                  <span className="px-3 py-1 rounded-full text-xs bg-green-900/40 text-green-400">
                    {p.priority}
                  </span>
                </td>

                <td>
                  <button
                    onClick={() =>
                      navigate("/diagnostic/billing", { state: p })
                    }
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-xs"
                  >
                    Start Process
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!data.length && !error && (
          <p className="text-gray-400 mt-4">No results</p>
        )}
      </motion.div>
    </div>
  );
}
