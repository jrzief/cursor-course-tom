import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { getDecks } from '@/lib/actions';
import { CreateDeckForm } from '@/components/create-deck-form';
import { DeckCard } from '@/components/deck-card';

export default async function Dashboard() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/');
  }

  const decks = await getDecks();

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="flex flex-col space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Your Flashcard Decks</h1>
            <p className="text-muted-foreground">
              Manage your flashcard collections and practice your learning.
            </p>
          </div>
        </header>

        <section aria-label="Create new deck">
          <CreateDeckForm />
        </section>

        <section aria-label="Your deck collection">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {decks.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-muted-foreground">
                    No decks yet
                  </h3>
                  <p className="text-muted-foreground">
                    Create your first flashcard deck to get started!
                  </p>
                </div>
              </div>
            ) : (
              decks.map((deck) => (
                <DeckCard key={deck.id} deck={deck} />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
