import { useState } from "react";

const TESTS = [
  { id: 1, name: "MRI Scan (Head & Neck)", code: "RAD-MRI-001", price: 450 },
  { id: 2, name: "Specialist Consultation", code: "CON-GEN-001", price: 50 },
  { id: 3, name: "Sterile Kit Consumables", code: "SUP-KIT-005", price: 15 }
];

export default function Billing() {
  const [cart] = useState(TESTS);

  const subtotal = cart.reduce((sum, t) => sum + t.price, 0);
  const discount = 51.5;
  const tax = 23.18;
  const total = subtotal - discount + tax;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-gray-200">

      {/* LEFT */}
      <div className="lg:col-span-2 space-y-6">

        {/* Patient Details */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Patient Details</h3>
            <span className="text-xs bg-green-900/40 text-green-400 px-3 py-1 rounded-full">
              Active Request
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <Info label="Full Name" value="Jane Roe" />
            <Info label="Health ID" value="HID-8842" />
            <Info label="Gender / Age" value="Female / 34" />
            <Info label="Referring" value="Dr. City Hospital" />
          </div>
        </div>

        {/* Test Details */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Test Details</h3>
            <button className="text-sm text-blue-400">+ Add Test</button>
          </div>

          <table className="w-full text-sm">
            <thead className="text-gray-400 border-b border-gray-700">
              <tr>
                <th className="text-left py-2">Description</th>
                <th>Code</th>
                <th>Unit Price</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id} className="border-b border-gray-800">
                  <td className="py-3 text-white">{item.name}</td>
                  <td className="text-center">{item.code}</td>
                  <td className="text-center">${item.price.toFixed(2)}</td>
                  <td className="text-center">1</td>
                  <td className="text-center font-medium">
                    ${item.price.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RIGHT */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 space-y-6">

        {/* Payment Summary */}
        <div>
          <h3 className="font-semibold mb-4">Payment Summary</h3>

          <div className="text-sm space-y-2">
            <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
            <Row label="Discount" value={`-$${discount.toFixed(2)}`} red />
            <Row label="Tax (GST 5%)" value={`$${tax.toFixed(2)}`} />
          </div>

          <div className="mt-4 border-t border-gray-700 pt-4 flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <h3 className="font-semibold mb-3">Payment Method</h3>
          <div className="grid grid-cols-2 gap-3">
            {["Card", "Cash", "UPI", "Insurance"].map(method => (
              <button
                key={method}
                className="border border-gray-700 rounded-xl py-3 hover:bg-[#0f172a]"
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked />
            Send bill via Email
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked />
            Send via SMS / WhatsApp
          </label>

          <button className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-semibold">
            Generate & Send Bill
          </button>
        </div>
      </div>
    </div>
  );
}

/* Helpers */
const Row = ({ label, value, red }) => (
  <div className="flex justify-between">
    <span className="text-gray-400">{label}</span>
    <span className={red ? "text-red-400" : "text-white"}>{value}</span>
  </div>
);

const Info = ({ label, value }) => (
  <div>
    <p className="text-gray-400">{label}</p>
    <p className="text-white">{value}</p>
  </div>
);
