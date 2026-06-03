import { getTickets } from '../lib/storage';
import TicketList from '../components/TicketList';
import TicketForm from '../components/TicketForm';

export default async function HomePage() {
  // Aqui APENAS lemos os dados. Não podemos salvar nada aqui!
  const tickets = await getTickets();

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-8">
      <header className="border-b pb-4 border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Painel de Tickets de TI
        </h1>
        <p className="text-sm text-gray-500 mt-1">Meta Consultoria - Sistema Interno</p>
      </header>

      <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <TicketForm />
      </section>

      <section>
        <TicketList tickets={tickets} />
      </section>
    </main>
  );
}