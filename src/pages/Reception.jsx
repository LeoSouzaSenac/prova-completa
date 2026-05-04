import { useEffect, useState, useRef } from "react";
import { api } from "../services/api";
import { useReactToPrint } from "react-to-print";
import GuestCard from "../components/GuestCard";

export default function Reception() {
  const [guests, setGuests] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const ref = useRef();

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      setLoading(true);
      const res = await api.get("/guests");

      setGuests(res);

    } finally {
      setLoading(false);
    }
  }

  async function checkin(id) {
    try {
      await api.post(`/guests/${id}/checkin`);
      load();
    } catch {
      alert("Check-in já realizado");
    }
  }

  const handlePrint = useReactToPrint({
    content: () => ref.current
  });

  const filtered = guests.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = guests.length;
  const confirmados = guests.filter(g => g.checkin).length;
  const pendentes = total - confirmados;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-amber-100 p-4">

      {/* HEADER */}
      <div className="mb-4 text-center">
        <h1 className="text-2xl font-serif text-gray-800">
          Wedding Pass
        </h1>
        <p className="text-sm text-gray-500">
          Recepção — Entrada
        </p>
      </div>

      {/* BUSCA */}
      <input
        className="w-full p-4 rounded-full border border-gray-300 text-lg mb-4 focus:outline-none focus:ring-2 focus:ring-rose-300"
        placeholder="🔎 Buscar convidado..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* DASHBOARD */}
      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        <div className="bg-white p-3 rounded-xl shadow">
          <p className="text-xs text-gray-500">Total</p>
          <p className="text-lg font-bold">{total}</p>
        </div>

        <div className="bg-green-100 p-3 rounded-xl shadow">
          <p className="text-xs text-gray-600">Confirmados</p>
          <p className="text-lg font-bold text-green-600">{confirmados}</p>
        </div>

        <div className="bg-yellow-100 p-3 rounded-xl shadow">
          <p className="text-xs text-gray-600">Pendentes</p>
          <p className="text-lg font-bold text-yellow-600">{pendentes}</p>
        </div>
      </div>

      {/* BOTÃO PRINT */}
      <button
        onClick={handlePrint}
        className="w-full bg-gray-800 text-white py-3 rounded-xl mb-4"
      >
        Exportar Lista
      </button>

      {/* LISTA */}
      <div ref={ref}>
        {loading && <p className="text-center">Carregando...</p>}

        {filtered.map(g => (
          <GuestCard guest={g}>
            <button
              disabled={g.checkin}
              onClick={() => checkin(g.id)}
              className={`px-5 py-2 rounded-xl text-white ${g.checkin ? "bg-green-500" : "bg-rose-400"
                }`}
            >
              {g.checkin ? "✓ Feito" : "Check-in"}
            </button>
          </GuestCard>
        ))}
      </div>
    </div>
  );
}