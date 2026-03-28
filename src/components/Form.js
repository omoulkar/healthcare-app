import React, { useState } from "react";
import { FaUser, FaEnvelope } from "react-icons/fa";

function Form() {
  const [type, setType] = useState("Patient");
  const [summary, setSummary] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const newUser = { name, message };
    setUsers([...users, newUser]);

    const data = { name, email, type, message };
    localStorage.setItem("userData", JSON.stringify(data));

    setTimeout(() => {
      setLoading(false);
      setSummary(`${type} ${name} registered successfully`);
    }, 1500);
  };

  return (
    <div className="flex justify-center mt-10 animate-fadeIn">
      <div className="backdrop-blur-lg bg-white/20 border border-white/30 p-6 rounded-2xl shadow-2xl w-96 text-white">

        <h2 className="text-xl font-bold mb-4 text-center">
          Register Here
        </h2>

        <form onSubmit={handleSubmit}>
          
          {/* Name */}
          <div className="flex items-center bg-white/30 rounded mb-3 px-2">
            <FaUser className="mr-2" />
            <input
              name="name"
              className="w-full p-2 bg-transparent outline-none placeholder-white"
              placeholder="Name"
              required
            />
          </div>

          {/* Email */}
          <div className="flex items-center bg-white/30 rounded mb-3 px-2">
            <FaEnvelope className="mr-2" />
            <input
              name="email"
              type="email"
              className="w-full p-2 bg-transparent outline-none placeholder-white"
              placeholder="Email"
              required
            />
          </div>

          {/* Type */}
          <select
            className="w-full p-2 rounded mb-3 text-black"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Patient</option>
            <option>Volunteer</option>
          </select>

          {/* Message */}
          <textarea
            name="message"
            className="w-full p-2 rounded mb-3 text-black"
            placeholder="Describe your issue / skills"
            required
          ></textarea>

          {/* Button */}
          <button className="w-full bg-blue-600 py-2 rounded hover:bg-blue-700 transition">
            {loading ? "Processing..." : "Submit"}
          </button>
        </form>

        {/* Summary */}
        {summary && (
          <p className="mt-4 text-green-400 text-center">
            {summary}
          </p>
        )}

        {/* Recent Requests */}
        <div className="mt-4">
          <h3 className="font-bold">Recent Requests</h3>
          {users.map((u, i) => (
            <div key={i} className="bg-white/30 p-2 rounded mt-2 text-sm">
              {u.name}: {u.message}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Form;