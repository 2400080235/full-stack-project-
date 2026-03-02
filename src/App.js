import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [role, setRole] = useState("");
  const [workshops, setWorkshops] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [material, setMaterial] = useState("");
  const [registered, setRegistered] = useState([]);

  // ✅ Load data and create default workshop if empty
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("workshops"));
    const savedReg = JSON.parse(localStorage.getItem("registered")) || [];

    if (!saved || saved.length === 0) {
      const defaultWorkshop = [
        {
          id: 1,
          title: "React Basics Workshop",
          date: "2026-03-10",
          material: "https://react.dev"
        }
      ];

      localStorage.setItem("workshops", JSON.stringify(defaultWorkshop));
      setWorkshops(defaultWorkshop);
    } else {
      setWorkshops(saved);
    }

    setRegistered(savedReg);
  }, []);

  // ✅ Add new workshop (Admin)
  const addWorkshop = () => {
    if (!title || !date) return alert("Fill all fields");

    const newWorkshop = {
      id: Date.now(),
      title,
      date,
      material
    };

    const updated = [...workshops, newWorkshop];

    setWorkshops(updated);
    localStorage.setItem("workshops", JSON.stringify(updated));

    setTitle("");
    setDate("");
    setMaterial("");
  };

  // ✅ Register user
  const register = (id) => {
    if (registered.includes(id)) return alert("Already Registered");

    const updated = [...registered, id];
    setRegistered(updated);
    localStorage.setItem("registered", JSON.stringify(updated));
    alert("Registered Successfully");
  };

  return (
    <div className="container">
      <h1>Workshop Management Platform</h1>

      {!role && (
        <div>
          <button onClick={() => setRole("admin")}>Admin</button>
          <button onClick={() => setRole("user")}>User</button>
        </div>
      )}

      {role === "admin" && (
        <div>
          <h2>Admin Panel</h2>

          <input
            type="text"
            placeholder="Workshop Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="text"
            placeholder="Material Link"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
          />

          <button onClick={addWorkshop}>Add Workshop</button>

          {workshops.map((w) => (
            <div key={w.id} className="card">
              <p><b>{w.title}</b></p>
              <p>Date: {w.date}</p>
              <p>Material: {w.material}</p>
            </div>
          ))}
        </div>
      )}

      {role === "user" && (
        <div>
          <h2>User Panel</h2>

          {workshops.map((w) => (
            <div key={w.id} className="card">
              <p><b>{w.title}</b></p>
              <p>Date: {w.date}</p>

              <button onClick={() => register(w.id)}>
                Register
              </button>

              {registered.includes(w.id) && (
                <p>
                  <a href={w.material} target="_blank" rel="noreferrer">
                    Access Material
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;