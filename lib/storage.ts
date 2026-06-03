import fs from 'fs/promises';
import path from 'path';
import { Ticket } from '../types/ticket';

const filePath = path.join(process.cwd(), 'data', 'tickets.json');

export async function getTickets(): Promise<Ticket[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // Mantém o delay do loading

  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

export async function saveTicket(ticket: Omit<Ticket, 'id' | 'status'>): Promise<void> {
  let tickets: Ticket[] = [];
  
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    tickets = JSON.parse(data);
  } catch (e) {
    tickets = [];
  }

  // 🚨 TRAVA ANTI-LOOP: Se o último ticket criado for idêntico ao atual, ignora o salvamento
  if (tickets.length > 0) {
    const lastTicket = tickets[tickets.length - 1];
    if (lastTicket.title === ticket.title && lastTicket.description === ticket.description) {
      console.log('Ticket duplicado ignorado para evitar loop.');
      return; 
    }
  }

  const newTicket: Ticket = {
    id: `t-${Math.floor(1000 + Math.random() * 9000)}`,
    title: ticket.title,
    description: ticket.description,
    status: 'Aberto',
  };

  tickets.push(newTicket);
  await fs.writeFile(filePath, JSON.stringify(tickets, null, 2), 'utf-8');
}