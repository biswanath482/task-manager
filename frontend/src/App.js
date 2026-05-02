import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const token = localStorage.getItem("token");

  const [showLogin, setShowLogin] = useState(true);

  if (token) return <Dashboard />;

  return (
    <div className="container mt-5">
      {showLogin ? <Login /> : <Register />}

      <button className="btn btn-link" onClick={() => setShowLogin(!showLogin)}>
        {showLogin ? "Create Account" : "Login"}
      </button>
    </div>
  );
}

export default App;
