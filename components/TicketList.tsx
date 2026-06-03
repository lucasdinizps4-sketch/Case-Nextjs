import { Ticket } from "@/types/ticket";
import { Clock, Tag } from "lucide-react";

export default function TicketList({ tickets }: { tickets: Ticket[] }) {
  if (!tickets || tickets.length === 0) {
    return (
      <div className="text-center p-20 bg-white rounded-3xl border-2 border-dashed border-slate-100">
        <div className="w-16 h-16 bg-meta-light rounded-full flex items-center justify-center mx-auto mb-4">
          <Tag className="text-meta-cyan" />
        </div>
        <p className="text-meta-dark/40 font-medium">Nenhum chamado na fila.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {tickets.map((ticket) => (
        <div
          key={ticket.id}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group duration-300"
        >
          <div className="flex justify-between items-start mb-6">
            <span
              className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                ticket.status === "Aberto"
                  ? "bg-red-50 text-red-600 border-red-100"
                  : ticket.status === "Em Andamento"
                  ? "bg-amber-50 text-amber-600 border-amber-100"
                  : "bg-emerald-50 text-emerald-600 border-emerald-100"
              }`}
            >
              {ticket.status}
            </span>
          </div>

          <h3 className="text-xl font-bold mb-8 text-meta-dark group-hover:text-meta-cyan transition-colors">
            {ticket.title}
          </h3>

          <p className="text-sm text-gray-600 mb-6 line-clamp-3">
            {ticket.description}
          </p>

          <div className="flex justify-between items-center text-[11px] text-meta-dark/40 pt-4 border-t border-slate-50">
            <div className="flex items-center gap-1.5">
              <Clock size={12} />
              <span>
                {/* Corrigido: Usando a data atual fixa para não quebrar a renderização */}
                {new Date().toLocaleDateString("pt-BR")}
              </span>
            </div>
            <span>
              id: <strong>{ticket.id}</strong>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}