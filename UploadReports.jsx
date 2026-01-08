import { useLocation } from "react-router-dom";
import { useState } from "react";

export default function UploadReport() {
  const { state } = useLocation();

  const [searchHealthId, setSearchHealthId] = useState("");
  const [patient, setPatient] = useState(state || null);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [flag, setFlag] = useState("Normal");

  /* 🔍 MOCK SEARCH */
  const handleSearch = () => {
    if (!searchHealthId) return;

    setPatient({
      name: "John Doe",
      healthId: searchHealthId,
      test: ["Complete Blood Count (CBC)"]
    });

    setStatus("Patient record loaded");
  };

  /* 📤 MOCK UPLOAD */
  const handleSubmit = () => {
    if (!patient || !file) {
      setStatus("Please select patient and upload report");
      return;
    }

    setStatus("Report uploaded. Doctor & patient notified (mock).");
  };

  return (
    <div className="space-y-6 text-gray-200">

      {/* HEADER */}
      <div>
        <p className="text-sm text-gray-400">
          Home / Patient Profile / Upload Test
        </p>
        <h1 className="text-2xl font-semibold text-white mt-2">
          Upload Diagnostic Report
        </h1>
      </div>

      {/* 🔍 SEARCH BAR */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
        <label className="text-xs text-gray-400">
          Search Patient by Health ID
        </label>
        <div className="flex gap-4 mt-2">
          <input
            className="input flex-1"
            placeholder="Enter Health ID (e.g. HID-9921)"
            value={searchHealthId}
            onChange={(e) => setSearchHealthId(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-500 px-6 rounded-xl text-white"
          >
            Search
          </button>
        </div>
      </div>

      {/* PATIENT INFO */}
      {patient && (
        <div className="flex items-center gap-6 text-sm text-gray-400">
          <span>👤 Patient: {patient.name}</span>
          <span>🆔 Health ID: {patient.healthId}</span>
          <span className="ml-auto bg-blue-900/40 text-blue-400 px-3 py-1 rounded-lg text-xs">
            🔒 Secure HIPAA Environment
          </span>
        </div>
      )}

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-6">

          {/* TEST DETAILS */}
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
            <h3 className="font-semibold mb-4">🧪 Test Details</h3>

            <label className="text-xs text-gray-400">Test Name</label>
            <input
              className="input"
              defaultValue={patient?.test?.[0]}
            />

            <label className="text-xs text-gray-400 mt-4 block">
              Referred By
            </label>
            <input
              className="input"
              defaultValue="Dr. Emily Smith (Internal Medicine)"
            />
          </div>

          {/* CLINICAL FINDINGS */}
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
            <h3 className="font-semibold mb-4">📈 Clinical Findings</h3>

            <div className="flex gap-4 mb-4">
              <button
                onClick={() => setFlag("Normal")}
                className={`flex-1 py-3 rounded-xl border ${
                  flag === "Normal"
                    ? "bg-green-900/40 text-green-400 border-green-700"
                    : "border-gray-700 text-gray-300"
                }`}
              >
                ✔ Normal
              </button>
              <button
                onClick={() => setFlag("Abnormal")}
                className={`flex-1 py-3 rounded-xl border ${
                  flag === "Abnormal"
                    ? "bg-red-900/40 text-red-400 border-red-700"
                    : "border-gray-700 text-gray-300"
                }`}
              >
                ⚠ Abnormal
              </button>
            </div>

            <label className="text-xs text-gray-400">
              Technician Notes (Optional)
            </label>
            <textarea
              className="input h-24 mt-1"
              placeholder="Add observations for the doctor..."
            />
          </div>
        </div>

        {/* RIGHT COLUMN – ONLY AFTER PATIENT SEARCH */}
        {patient && (
          <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 flex flex-col justify-between">

            {/* FILE UPLOAD */}
            <div>
              <h3 className="font-semibold mb-4">📄 Report File</h3>

              <div className="border-2 border-dashed border-gray-700 rounded-xl p-6 text-center text-gray-400">
                <p className="font-medium text-gray-300">Upload Report</p>
                <p className="text-xs mt-1">PDF, JPG, PNG (Max 5MB)</p>

                <input
                  type="file"
                  className="mt-4"
                  onChange={(e) => setFile(e.target.files[0])}
                />
              </div>
            </div>

            {/* ACTIONS */}
            <div className="mt-6 space-y-3">
              {status && (
                <p className="text-sm text-green-400">{status}</p>
              )}

              <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl text-white font-semibold"
              >
                Submit & Notify
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}