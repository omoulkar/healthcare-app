import React from "react";
import Form from "./components/Form";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <div className="min-h-screen animated-bg relative overflow-hidden">

      {/* Floating Shapes */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-white/20 rounded-full animate"></div>
      <div className="absolute bottom-20 right-20 w-52 h-52 bg-white/20 rounded-full animate"></div>

      {/* Overlay */}
      <div className="min-h-screen bg-black/50">

        <h1 className="text-3xl font-bold text-center text-white pt-6">
          Healthcare Support System
        </h1>

        <Form />
        <Chatbot />

      </div>
    </div>
  );
}

export default App;