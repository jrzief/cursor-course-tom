import { SignInButton, SignUpButton, SignedOut, SignedIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AuthRedirect } from "@/components/auth-redirect";

export default async function Home() {
  const { userId } = await auth();
  
  // Redirect logged-in users to dashboard
  if (userId) {
    redirect('/dashboard');
  }
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <AuthRedirect />
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-bold">
          Italian Flashcards
        </h1>
        <p className="text-2xl text-muted-foreground">
          Your personal flashcard platform
        </p>
        
        <SignedOut>
          <div className="flex gap-4 items-center justify-center mt-8">
            <SignInButton mode="modal">
              <Button size="lg">
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button variant="secondary" size="lg">
                Sign Up
              </Button>
            </SignUpButton>
          </div>
        </SignedOut>
        
        <SignedIn>
          <div className="flex flex-col items-center justify-center mt-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
            <p className="text-muted-foreground">Redirecting to your dashboard...</p>
          </div>
        </SignedIn>
      </div>
    </div>
  );
}
