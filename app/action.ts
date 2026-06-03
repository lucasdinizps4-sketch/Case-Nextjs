'use server';

import { saveTicket } from '../lib/storage';
import { revalidatePath } from 'next/cache';

export async function createTicketAction(formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;

  if (!title || !description) return;

  await saveTicket({ title, description });

  // Revalida o cache da página inicial [cite: 26]
  revalidatePath('/');
}