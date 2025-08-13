'use client';

import { useActionState } from 'react';
import { createDeckAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { CreateDeckInput } from '@/lib/schemas';

interface FormState {
  success: boolean;
  error: string | null;
}

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(
    async (prevState: FormState, formData: FormData): Promise<FormState> => {
      const input: CreateDeckInput = {
        title: formData.get('title') as string,
        description: (formData.get('description') as string) || undefined,
      };
      
      try {
        await createDeckAction(input);
        return { success: true, error: null };
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'An error occurred' 
        };
      }
    },
    { success: false, error: null }
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Deck</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              placeholder="Enter deck title..."
              required
              disabled={pending}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Enter deck description..."
              disabled={pending}
              rows={3}
            />
          </div>

          <div className="flex items-center gap-4">
            <Button type="submit" disabled={pending}>
              {pending ? 'Creating...' : 'Create Deck'}
            </Button>
            
            {state.error && (
              <p className="text-sm text-destructive">{state.error}</p>
            )}
            
            {state.success && (
              <p className="text-sm text-emerald-600 dark:text-emerald-400">Deck created successfully!</p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
