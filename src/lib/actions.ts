'use server';

import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { createDeck, updateDeck, deleteDeck, getUserDecks, verifyDeckOwnership } from '@/db/queries/decks';
import { createCard, updateCard, deleteCard, getCardsByDeckId, verifyCardOwnership } from '@/db/queries/cards';
import {
  CreateDeckSchema,
  UpdateDeckSchema,
  DeleteDeckSchema,
  CreateCardSchema,
  UpdateCardSchema,
  DeleteCardSchema,
  type CreateDeckInput,
  type UpdateDeckInput,
  type DeleteDeckInput,
  type CreateCardInput,
  type UpdateCardInput,
  type DeleteCardInput,
} from './schemas';

// Deck Actions
export async function createDeckAction(input: CreateDeckInput) {
  const validatedInput = CreateDeckSchema.parse(input);
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  const deck = await createDeck({
    ...validatedInput,
    userId,
  });

  revalidatePath('/dashboard');
  return { success: true, deck };
}

export async function updateDeckAction(input: UpdateDeckInput) {
  const validatedInput = UpdateDeckSchema.parse(input);
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  const deck = await updateDeck({
    ...validatedInput,
    userId,
  });

  if (!deck) throw new Error('Deck not found or unauthorized');

  revalidatePath('/dashboard');
  return { success: true, deck };
}

export async function deleteDeckAction(input: DeleteDeckInput) {
  const { id } = DeleteDeckSchema.parse(input);
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  await deleteDeck(id, userId);

  revalidatePath('/dashboard');
  return { success: true };
}

export async function getDecks() {
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  return await getUserDecks(userId);
}

// Card Actions
export async function createCardAction(input: CreateCardInput) {
  const validatedInput = CreateCardSchema.parse(input);
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  // Verify deck ownership
  const isOwner = await verifyDeckOwnership(validatedInput.deckId, userId);
  if (!isOwner) throw new Error('Deck not found or unauthorized');

  const card = await createCard(validatedInput);

  revalidatePath('/dashboard');
  revalidatePath(`/deck/${validatedInput.deckId}`);
  return { success: true, card };
}

export async function updateCardAction(input: UpdateCardInput) {
  const validatedInput = UpdateCardSchema.parse(input);
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  // Verify card ownership
  const { authorized, deckId } = await verifyCardOwnership(validatedInput.id, userId);
  if (!authorized || !deckId) {
    throw new Error('Card not found or unauthorized');
  }

  const card = await updateCard(validatedInput);

  revalidatePath('/dashboard');
  revalidatePath(`/deck/${deckId}`);
  return { success: true, card };
}

export async function deleteCardAction(input: DeleteCardInput) {
  const { id } = DeleteCardSchema.parse(input);
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  // Verify card ownership
  const { authorized, deckId } = await verifyCardOwnership(id, userId);
  if (!authorized || !deckId) {
    throw new Error('Card not found or unauthorized');
  }

  await deleteCard(id);

  revalidatePath('/dashboard');
  revalidatePath(`/deck/${deckId}`);
  return { success: true };
}

export async function getDeckCards(deckId: number) {
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  // First verify the deck belongs to the user
  const isOwner = await verifyDeckOwnership(deckId, userId);
  if (!isOwner) throw new Error('Deck not found or unauthorized');

  // Then get cards for that deck
  return await getCardsByDeckId(deckId);
}
