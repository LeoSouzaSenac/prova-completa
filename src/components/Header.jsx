import { Link } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Header({ page }) {
  const role = localStorage.getItem("role");

  function logout() {
    localStorage.clear();
    window.location.href = "/";
  }

  return (
    <div className="w-full mb-6">

      {/* HEADER PRINCIPAL */}
      <div className="relative flex items-center justify-center py-4">

        {/* CENTRO (IDENTIDADE) */}
        <div className="text-center">
          <h1 className="text-2xl font-serif text-gray-800">
            Wedding Pass
          </h1>
          <p className="text-sm text-gray-500">
            {page}
          </p>
        </div>

        {/* AÇÕES (DIREITA) */}
        <div className="absolute right-0 flex items-center gap-3">

          {role === "admin" && (
            <Link className="text-xs text-gray-500 hover:text-rose-400 transition" to="/dashboard">
              Dashboard
            </Link>
          )}

          <Link className="text-xs text-gray-500 hover:text-rose-400 transition" to="/reception">
            Recepção
          </Link>

          {role === "admin" && (
            <Link className="text-xs text-gray-500 hover:text-rose-400 transition" to="/admin">
              Admin
            </Link>
          )}

          <button
            onClick={logout}
            className="ml-2 flex items-center gap-1 text-xs
                       bg-white/60 backdrop-blur-md
                       border border-rose-100
                       px-3 py-1 rounded-full
                       text-gray-600 hover:text-red-400 transition"
          >
            <LogOut size={14} />
            sair
          </button>
        </div>
      </div>
    </div>
  );
}