import { useState } from "react";
import { api } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin() {
    try {
      const res = await api.post("/login", { email, password });

      localStorage.setItem("token", res.token);
      localStorage.setItem("role", res.user.role);

      if (res.user.role === "admin") {
        window.location.href = "/dashboard";
      } else {
        window.location.href = "/reception";
      }

    } catch (e) {
      setError("Login inválido");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-rose-100 via-white to-amber-100">
      
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl w-80 border border-gray-200">
        
        <h1 className="text-2xl font-serif text-center mb-1 text-gray-800">
          Wedding Pass
        </h1>

        <p className="text-center text-sm text-gray-500 mb-6">
          Acesso da equipe
        </p>

        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {error}
          </p>
        )}

        <input
          className="w-full border border-gray-300 p-3 mb-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          className="w-full border border-gray-300 p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-300 transition"
          type="password"
          placeholder="Senha"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-linear-to-r from-rose-400 to-pink-500 text-white w-full py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Entrar
        </button>

        <p className="text-xs text-gray-400 text-center mt-6">
          Sistema de recepção do evento
        </p>
      </div>
    </div>
  );
}