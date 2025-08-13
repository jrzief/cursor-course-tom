import { db } from '@/db';
import { decksTable } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';

export async function getUserDecks(userId: string) {
  return await db
    .select()
    .from(decksTable)
    .where(eq(decksTable.userId, userId))
    .orderBy(desc(decksTable.updatedAt));
}

export async function getDeckById(deckId: number, userId: string) {
  const [deck] = await db
    .select()
    .from(decksTable)
    .where(and(
      eq(decksTable.id, deckId),
      eq(decksTable.userId, userId)
    ))
    .limit(1);
  
  return deck;
}

export async function createDeck(data: { title: string; description?: string; userId: string }) {
  const [deck] = await db
    .insert(decksTable)
    .values({
      ...data,
      updatedAt: new Date(),
    })
    .returning();
  
  return deck;
}

export async function updateDeck(data: { id: number; title?: string; description?: string; userId: string }) {
  const { id, userId, ...updates } = data;
  
  const [deck] = await db
    .update(decksTable)
    .set({ 
      ...updates, 
      updatedAt: new Date() 
    })
    .where(and(
      eq(decksTable.id, id),
      eq(decksTable.userId, userId)
    ))
    .returning();
  
  return deck;
}

export async function deleteDeck(deckId: number, userId: string) {
  await db
    .delete(decksTable)
    .where(and(
      eq(decksTable.id, deckId),
      eq(decksTable.userId, userId)
    ));
}

export async function verifyDeckOwnership(deckId: number, userId: string): Promise<boolean> {
  const deck = await getDeckById(deckId, userId);
  return !!deck;
}
