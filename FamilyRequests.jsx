import { useEffect, useState } from "react";
import {
  getPendingFamilyRequests,
  updateFamilyRequest
} from "../services/api";

export default function FamilyRequests({ user }) {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    const res = await getPendingFamilyRequests(user.healthId);
    setRequests(res);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAction = async (requestId, action) => {
    await updateFamilyRequest(user.healthId, {
      requestId,
      action
    });
    fetchRequests();
  };

  if (!requests.length) {
    return <p className="text-slate-500">No pending requests</p>;
  }

  return (
    <div className="max-w-3xl space-y-4">
      <h2 className="text-xl font-semibold">👥 Family Requests</h2>

      {requests.map((req) => (
        <div
          key={req._id}
          className="bg-white p-5 rounded-xl border flex justify-between items-center"
        >
          <div>
            <p className="font-medium">
              From Health ID: {req.headHealthId}
            </p>
            <p className="text-sm text-slate-500">
              Relation: {req.relation}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleAction(req._id, "APPROVED")}
              className="px-4 py-2 bg-green-600 text-white rounded-lg"
            >
              Accept
            </button>
            <button
              onClick={() => handleAction(req._id, "REJECTED")}
              className="px-4 py-2 bg-red-500 text-white rounded-lg"
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
