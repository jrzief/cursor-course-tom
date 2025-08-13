import { db } from '@/db';
import { cardsTable, decksTable } from '@/db/schema';
import { eq, and, asc } from 'drizzle-orm';

export async function getCardsByDeckId(deckId: number) {
  return await db
    .select()
    .from(cardsTable)
    .where(eq(cardsTable.deckId, deckId))
    .orderBy(asc(cardsTable.createdAt));
}

export async function getCardById(cardId: number) {
  const [card] = await db
    .select()
    .from(cardsTable)
    .where(eq(cardsTable.id, cardId))
    .limit(1);
  
  return card;
}

export async function getCardWithDeckInfo(cardId: number) {
  const [result] = await db
    .select({
      card: cardsTable,
      deck: decksTable,
    })
    .from(cardsTable)
    .leftJoin(decksTable, eq(cardsTable.deckId, decksTable.id))
    .where(eq(cardsTable.id, cardId))
    .limit(1);
  
  return result;
}

export async function createCard(data: { deckId: number; front: string; back: string }) {
  const [card] = await db
    .insert(cardsTable)
    .values({
      ...data,
      updatedAt: new Date(),
    })
    .returning();
  
  return card;
}

export async function updateCard(data: { id: number; front?: string; back?: string; deckId?: number }) {
  const { id, ...updates } = data;
  
  const [card] = await db
    .update(cardsTable)
    .set({
      ...updates,
      updatedAt: new Date(),
    })
    .where(eq(cardsTable.id, id))
    .returning();
  
  return card;
}

export async function deleteCard(cardId: number) {
  await db
    .delete(cardsTable)
    .where(eq(cardsTable.id, cardId));
}

export async function verifyCardOwnership(cardId: number, userId: string): Promise<{ authorized: boolean; deckId?: number }> {
  const result = await getCardWithDeckInfo(cardId);
  
  if (!result || !result.deck || result.deck.userId !== userId) {
    return { authorized: false };
  }
  
  return { 
    authorized: true, 
    deckId: result.card.deckId 
  };
}
