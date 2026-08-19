import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", { email, password });
      login(response.data.token);
      navigate("/tasks");
    } catch (err) {
      setError(err?.response?.data?.message || "Login Failed");
    }
  }

  return (
    <div className="max-w-sm mx-auto p-6 mt-20 bg-gray-50 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          value={email}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="border-2 p-1 rounded"
        />
        <input
          type="password"
          value={password}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="border-2 p-1 rounded"
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" className="bg-blue-300 p-2 rounded hover:bg-amber-500">Login</button>
      </form>
    </div>
  );
}

export default Login;