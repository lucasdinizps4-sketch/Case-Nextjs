import { createTicketAction } from '../app/action';

export default function TicketForm() {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Abrir novo chamado</h2>
      
      {/* O correto é passar apenas a referência da action, sem parênteses executando ela! */}
      <form action={createTicketAction} className="mt-6 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="title" className="text-sm font-medium text-meta-dark/80">
            Título do problema
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Ex: Teclado não funciona"
            required
            className="px-4 py-3 bg-meta-light/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-meta-cyan focus:border-meta-cyan outline-none transition"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="description" className="text-sm font-medium text-meta-dark/80">
            Descrição do problema
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Descreva detalhadamente o problema técnico..."
            required
            rows={4}
            className="px-4 py-3 bg-meta-light/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-meta-cyan focus:border-meta-cyan outline-none transition resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-meta-gradient text-white font-semibold py-3 px-4 rounded-xl shadow-md hover:opacity-90 transition-opacity focus:ring-4 focus:ring-meta-cyan/30 mt-2"
        >
          enviar chamado
        </button>
      </form>
    </div>
  );
}