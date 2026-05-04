import { useEffect, useState, useRef } from "react";
import { api } from "../services/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useReactToPrint } from "react-to-print";
import Header from "../components/Header";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const ref = useRef(null);

  const handlePrint = useReactToPrint({
    content: () => ref.current,
  });

  useEffect(() => {
    load();
    const interval = setInterval(load, 5000); // menos agressivo que 3s
    return () => clearInterval(interval);
  }, []);

  async function load() {
    try {
      setLoading(true);
      const res = await api.get("/dashboard");
      setData(res);
    } catch (err) {
      console.log("Erro ao carregar dashboard", err);
    } finally {
      setLoading(false);
    }
  }

  if (!data) {
    return (
      <div className="p-6 text-center text-gray-500">
        Carregando dashboard...
      </div>
    );
  }

  const chartData = [
    { name: "Total", value: data.total },
    { name: "Confirmados", value: data.checked_in },
    { name: "Pendentes", value: data.pending },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-amber-100 p-4">

     <Header page="painel geral" />

      {/* BOTÃO */}
      <button
        onClick={handlePrint}
        className="w-full bg-gray-800 text-white py-3 rounded-xl mb-4 shadow"
      >
        Exportar relatório
      </button>

      {/* ÁREA DE IMPRESSÃO */}
      <div ref={ref} className="space-y-6">

        {/* CARDS */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <Card title="Total" value={data.total} />
          <Card
            title="Confirmados"
            value={data.checked_in}
            variant="green"
          />
          <Card
            title="Pendentes"
            value={data.pending}
            variant="yellow"
          />
        </div>

        {/* GRÁFICO */}
         {/* GRÁFICO */}
        <div className="bg-white/60 backdrop-blur-md border border-rose-100 rounded-2xl p-4 shadow-sm">
          <p className="text-xs text-gray-400 mb-3 tracking-wide">
            visão geral
          </p>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#c4b5fd" />
                <YAxis stroke="#d6d3d1" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255,255,255,0.8)",
                    border: "1px solid #fbcfe8",
                    borderRadius: "12px",
                  }}
                />
                <Bar dataKey="value" fill="#fda4af" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* LOADING OVERLAY (opcional leve) */}
        {loading && (
          <p className="text-center text-sm text-gray-500">
            Atualizando dados...
          </p>
        )}
      </div>
    </div>
  );
}

/* CARD COMPONENT */
function Card({ title, value, variant = "default" }) {
  const styles = {
    default: "bg-white",
    green: "bg-green-100",
    yellow: "bg-yellow-100",
  };

  const textColor = {
    default: "text-gray-800",
    green: "text-green-700",
    yellow: "text-yellow-700",
  };

  return (
    <div className={`${styles[variant]} p-3 rounded-xl shadow`}>
      <p className="text-xs text-gray-500">{title}</p>
      <h2 className={`text-xl font-bold ${textColor[variant]}`}>
        {value}
      </h2>
    </div>
  );
}