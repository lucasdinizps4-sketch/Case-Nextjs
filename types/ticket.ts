export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'Aberto' | 'Em Andamento' | 'Resolvido';
}