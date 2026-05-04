import { Mail, Phone, MapPin } from "lucide-react";

export default function GuestCard({ guest, children }) {
  const initials = guest.name
    ?.split(" ")
    .map(n => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center justify-between bg-white p-4 mb-3 rounded-2xl shadow-md">

      {/* ESQUERDA */}
      <div className="flex items-center gap-3 w-full">

        {/* Avatar */}
        <div className="w-12 h-12 rounded-full bg-rose-200 flex items-center justify-center font-bold text-rose-700">
          {initials}
        </div>

        {/* Infos */}
        <div className="flex flex-col gap-1 w-full">

          {/* NOME + MESA */}
          <div className="flex items-center gap-3">
            <p className="font-semibold text-gray-800">
              {guest.name}
            </p>

            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin size={14} />
              <span>Mesa {guest.table_number}</span>
            </div>
          </div>

          {/* EMAIL + TELEFONE */}
          <div className="flex items-center gap-3 text-xs text-gray-500">
            
            <div className="flex items-center gap-1">
              <Mail size={14} />
              <span>{guest.email}</span>
            </div>

            <div className="flex items-center gap-1">
              <Phone size={14} />
              <span>{guest.phone}</span>
            </div>
          </div>

          {/* STATUS */}
          <p className={`text-xs ${
            guest.checkin ? "text-green-600" : "text-gray-400"
          }`}>
            {guest.checkin ? "✓ Check-in realizado" : "Pendente"}
          </p>

        </div>
      </div>

      {/* AÇÕES (DINÂMICO) */}
      <div className="ml-4 flex gap-2">
        {children}
      </div>
    </div>
  );
}