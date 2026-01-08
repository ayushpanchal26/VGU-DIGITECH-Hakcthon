import { useState } from "react";

/*
 * Chatbot component
 *
 * This component renders a floating chat assistant button that can be toggled
 * open and closed. When open it displays a simple chat UI with a list of
 * exchanged messages and an input box. The assistant provides basic
 * canned responses based on a few keyword triggers. If no trigger is
 * detected the assistant returns a default fallback message. The bot state
 * is maintained in local component state; no network calls are made. This
 * component can be embedded on any page of the application (except the
 * login page) to provide helpful guidance to users.
 */
export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi there! I'm your Smart Health assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  // Generate a response based on simple keyword matching
  function getBotResponse(query) {
    const q = query.toLowerCase();
    if (q.includes("appointment")) {
      return "You can book an appointment from the \"Book Appointment\" section on your dashboard.";
    }
    if (q.includes("family")) {
      return "In the My Family section you can send and accept access requests for medical records.";
    }
    if (q.includes("emergency")) {
      return "Tap the red Emergency button on your dashboard to dispatch an ambulance to your location.";
    }
    if (q.includes("doctor")) {
      return "Doctors can view today's appointments and manage patient records from the Doctor Dashboard.";
    }
    if (q.includes("hospital")) {
      return "The Hospital Dashboard shows live OPD, admissions, ambulance and doctor availability.";
    }
    if (q.includes("prescription")) {
      return "Your prescriptions are available under the Medical History section sorted by date.";
    }
    return "I'm sorry, I didn't quite understand that. Please ask another question or explore the menus for more options.";
  }

  // Send message handler
  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage = { from: "user", text: input.trim() };
    const botReply = { from: "bot", text: getBotResponse(input.trim()) };
    setMessages([...messages, userMessage, botReply]);
    setInput("");
  };

  return (
    <div>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-50 bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-full shadow-lg focus:outline-none"
        aria-label="Open chat assistant"
      >
        💬
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-20 right-4 z-50 w-80 max-w-xs bg-white rounded-lg shadow-xl flex flex-col">
          {/* Header */}
          <div className="p-3 bg-blue-600 text-white rounded-t-lg flex justify-between items-center">
            <span className="font-semibold">Smart Assistant</span>
            <button
              onClick={() => setOpen(false)}
              className="text-white focus:outline-none"
              aria-label="Close chat"
            >
              ✖
            </button>
          </div>

          {/* Messages */}
          <div className="p-3 h-60 overflow-y-auto space-y-2 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <span
                  className={`inline-block px-3 py-2 rounded-lg max-w-[80%] text-sm ${
                    msg.from === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {msg.text}
                </span>
              </div>
            ))}
          </div>

          {/* Input area */}
          <div className="p-3 border-t flex items-center bg-gray-100">
            <input
              type="text"
              className="flex-1 p-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
            />
            <button
              onClick={handleSend}
              className="ml-2 bg-blue-600 hover:bg-blue-500 text-white px-3 py-2 rounded-lg text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}