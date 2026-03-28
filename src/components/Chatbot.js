import React, { useState } from "react";

function Chatbot() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");

  const handleSend = () => {
    if (input.toLowerCase().includes("fever")) {
      setReply("Stay hydrated and consult a doctor.");
    } else if (input.toLowerCase().includes("help")) {
      setReply("We connect patients with volunteers.");
      
    }
     else {
      setReply("Please describe your issue clearly.");
    }
  };
  

  return (
    <div className="fixed bottom-5 right-5 bg-white/20 backdrop-blur-lg p-4 rounded-xl text-white w-64">
      <h3 className="font-bold mb-2">Chatbot</h3>

      <input
        className="w-full p-2 rounded text-black mb-2"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask something..."
      />

      <button
        onClick={handleSend}
        className="w-full bg-blue-600 py-1 rounded"
      >
        Send
      </button>

      {reply && <p className="mt-2 text-sm">{reply}</p>}
    </div>
  );
}

export default Chatbot;