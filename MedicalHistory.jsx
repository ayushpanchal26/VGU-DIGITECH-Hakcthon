import { useEffect, useState } from "react";
import { getMedicalHistory } from "../services/api";

export default function MedicalHistory({ user }) {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [activeSection, setActiveSection] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await getMedicalHistory(user.healthId);

        if (Array.isArray(res) && res.length > 0) {
          setHistory(res);
        } else {
          setError("No medical history found");
        }
      } catch (err) {
        setError("Failed to load medical history");
      }
    };

    fetchHistory();
  }, [user.healthId]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!history.length)
    return <p className="text-slate-500">Loading medical history...</p>;

  return (
    <div className="max-w-2xl space-y-6">

      {history.map((item, index) => {
        const { visit, prescription, labReport, medicines } = item;

        return (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl border shadow-sm"
          >
            {/* VISIT HEADER */}
            <h2 className="text-lg font-semibold mb-1">
              {visit.hospitalName}
            </h2>

            <p className="text-sm text-slate-500">
              {visit.doctorName} •{" "}
              {new Date(visit.appointmentDate).toDateString()}
            </p>

            {/* ACTION LINKS */}
            <div className="flex gap-6 mt-4 text-blue-600 text-sm font-medium">
              <button
                onClick={() => {
                  setActiveIndex(index);
                  setActiveSection("PRESCRIPTION");
                }}
              >
                Prescription
              </button>

              <button
                onClick={() => {
                  setActiveIndex(index);
                  setActiveSection("LAB");
                }}
              >
                Lab Reports
              </button>

              <button
                onClick={() => {
                  setActiveIndex(index);
                  setActiveSection("MEDICINE");
                }}
              >
                Medicines
              </button>
            </div>

            {/* CONDITIONAL DETAILS */}
            {activeIndex === index && (
              <div className="mt-5 border-t pt-4">

                {/* PRESCRIPTION */}
                {activeSection === "PRESCRIPTION" && (
                  <>
                    <h3 className="font-semibold mb-2">💊 Prescription</h3>
                    {prescription ? (
                      prescription.medicines.map((m, i) => (
                        <p key={i}>
                          {m.name} – {m.dosage} ({m.frequency})
                        </p>
                      ))
                    ) : (
                      <p className="text-slate-400">No prescription</p>
                    )}
                  </>
                )}

                {/* LAB REPORT */}
                {activeSection === "LAB" && (
                  <>
                    <h3 className="font-semibold mb-2">🧪 Lab Reports</h3>
                    {labReport ? (
                      labReport.results.map((r, i) => (
                        <p key={i}>
                          {r.testName}: {r.result}
                        </p>
                      ))
                    ) : (
                      <p className="text-slate-400">No lab reports</p>
                    )}
                  </>
                )}

                {/* PHARMACY */}
                {activeSection === "MEDICINE" && (
                  <>
                    <h3 className="font-semibold mb-2">🏥 Pharmacy</h3>
                    {medicines ? (
                      <>
                        <p>Pharmacy: {medicines.pharmacyName}</p>
                        <p>Status: {medicines.status}</p>
                      </>
                    ) : (
                      <p className="text-slate-400">
                        Medicines not dispensed
                      </p>
                    )}
                  </>
                )}

              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
