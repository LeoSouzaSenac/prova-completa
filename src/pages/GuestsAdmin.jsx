import { useEffect, useState, useRef } from "react";
import { api } from "../services/api";
import { useReactToPrint } from "react-to-print";
import GuestCard from "../components/GuestCard";
import Header from "../components/Header";

export default function GuestsAdmin() {
  const [guests, setGuests] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    cpf: "",
    email: "",
    phone: "",
    table_number: ""
  });

  const ref = useRef();

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      const res = await api.get("/guests");
      setGuests(res);
    } catch {
      setGuests([]);
    }
  }

  async function save() {
    try {
      if (!form.name || !form.cpf) {
        return alert("Nome e CPF são obrigatórios");
      }

      const payload = {
        ...form,
        table_number: Number(form.table_number)
      };

      if (editingId) {
        await api.put(`/guests/${editingId}`, payload);
      } else {
        await api.post("/guests", payload);
      }

      resetForm();
      load();
    } catch {
      alert("Erro ao salvar");
    }
  }

  function edit(g) {
    setEditingId(g.id);
    setForm({
      name: g.name || "",
      cpf: g.cpf || "",
      email: g.email || "",
      phone: g.phone || "",
      table_number: g.table_number || ""
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm({
      name: "",
      cpf: "",
      email: "",
      phone: "",
      table_number: ""
    });
  }

  async function remove(id) {
    if (!confirm("Deseja excluir?")) return;
    await api.del(`/guests/${id}`);
    load();
  }

  const handlePrint = useReactToPrint({
    content: () => ref.current
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-amber-100 p-4">

      <Header page="Painel Administrativo" />

      {/* BOTÃO PRINT */}
      <button
        onClick={handlePrint}
        className="w-full bg-gray-800 text-white py-3 rounded-xl mb-4"
      >
        Exportar Lista
      </button>

      {/* CONTEÚDO */}
      <div ref={ref} className="space-y-4">

        {/* FORM */}
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <p className="font-semibold text-gray-700 mb-3">
            {editingId ? "Editar convidado" : "Novo convidado"}
          </p>

          <div className="grid grid-cols-2 gap-2">

            <input
              value={form.name}
              placeholder="Nome"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border p-3 rounded-xl"
            />

            <input
              value={form.cpf}
              placeholder="CPF"
              onChange={(e) => setForm({ ...form, cpf: e.target.value })}
              className="border p-3 rounded-xl"
            />

            <input
              value={form.email}
              placeholder="Email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border p-3 rounded-xl col-span-2"
            />

            <input
              value={form.phone}
              placeholder="Telefone"
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="border p-3 rounded-xl"
            />

            <input
              value={form.table_number}
              placeholder="Mesa"
              onChange={(e) => setForm({ ...form, table_number: e.target.value })}
              className="border p-3 rounded-xl"
            />
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={save}
              className={`flex-1 text-white py-3 rounded-xl ${editingId ? "bg-yellow-500" : "bg-rose-400"
                }`}
            >
              {editingId ? "Atualizar" : "Cadastrar"}
            </button>

            {editingId && (
              <button
                onClick={resetForm}
                className="flex-1 bg-gray-400 text-white py-3 rounded-xl"
              >
                Cancelar
              </button>
            )}
          </div>
        </div>

        {/* LISTA */}
        {guests.map(g => (
          <GuestCard guest={g}>
            <button
              onClick={() => edit(g)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Editar
            </button>

            <button
              onClick={() => remove(g.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Excluir
            </button>
          </GuestCard>
        ))}

      </div>
    </div>
  );
}