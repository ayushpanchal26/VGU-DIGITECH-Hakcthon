import { useState, useEffect } from "react";
import {
  requestFamilyAccess,
  getMyFamily
} from "../services/api";

export default function MyFamily({ user }) {
  const [memberHealthId, setMemberHealthId] = useState("");
  const [family, setFamily] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch approved family members
  const fetchFamily = async () => {
    try {
      const res = await getMyFamily(user.healthId);

      if (Array.isArray(res)) {
        setFamily(res);
      } else {
        setFamily([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user?.healthId) {
      fetchFamily();
    }
  }, [user.healthId]);

  // 🔹 Send family access request
  const handleSendRequest = async () => {
    if (!memberHealthId) {
      setError("Please enter Health ID");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await requestFamilyAccess({
        headHealthId: user.healthId,
        memberHealthId,
        relation: "Family"
      });

      if (res.error || res.message?.includes("already")) {
        setError(res.message || "Request already exists");
      } else {
        alert("Family request sent successfully");
        setMemberHealthId("");
        fetchFamily();
      }
    } catch (err) {
      setError("Server error while sending request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">

      {/* ADD FAMILY MEMBER */}
      <div className="bg-white p-6 rounded-2xl border shadow-sm">
        <h2 className="text-xl font-semibold mb-4">👨‍👩‍👧 My Family</h2>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Enter Family Member Health ID"
            value={memberHealthId}
            onChange={(e) => setMemberHealthId(e.target.value)}
            className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSendRequest}
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Request"}
          </button>
        </div>

        {error && <p className="text-red-500 mt-3">{error}</p>}
      </div>

      {/* FAMILY MEMBERS LIST */}
      {family.length > 0 && (
        <div className="space-y-4">
          {family.map((member, i) => (
            <div
              key={i}
              className="bg-white p-5 rounded-xl border shadow-sm"
            >
              <p className="font-medium">
                Member Health ID: {member.memberHealthId}
              </p>

              <p className="text-sm text-slate-500">
                Relation: {member.relation}
              </p>

              <p className="text-sm font-semibold text-green-600">
                Status: {member.status}
              </p>
            </div>
          ))}
        </div>
      )}

      {family.length === 0 && (
        <p className="text-slate-400 text-sm">
          No approved family members yet
        </p>
      )}
    </div>
  );
}
