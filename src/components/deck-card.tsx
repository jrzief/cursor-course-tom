'use client';

import { useState } from 'react';
import { useActionState } from 'react';
import { deleteDeckAction, updateDeckAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MoreVertical, Edit, Trash2, Play, Calendar } from 'lucide-react';
import type { UpdateDeckInput } from '@/lib/schemas';

interface Deck {
  id: number;
  title: string;
  description: string | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

interface DeckCardProps {
  deck: Deck;
}

interface FormState {
  success: boolean;
  error: string | null;
}

export function DeckCard({ deck }: DeckCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const [deleteState, deleteAction, deletePending] = useActionState(
    async (prevState: FormState): Promise<FormState> => {
      try {
        await deleteDeckAction({ id: deck.id });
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

  const [updateState, updateAction, updatePending] = useActionState(
    async (prevState: FormState, formData: FormData): Promise<FormState> => {
      const input: UpdateDeckInput = {
        id: deck.id,
        title: formData.get('title') as string,
        description: (formData.get('description') as string) || undefined,
      };
      
      try {
        await updateDeckAction(input);
        setIsEditing(false);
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

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  };

  if (isEditing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Edit Deck</CardTitle>
        </CardHeader>
        <CardContent>
          <form id={`edit-form-${deck.id}`} action={updateAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor={`title-${deck.id}`}>Title</Label>
              <Input
                id={`title-${deck.id}`}
                name="title"
                defaultValue={deck.title}
                required
                disabled={updatePending}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor={`description-${deck.id}`}>Description</Label>
              <Textarea
                id={`description-${deck.id}`}
                name="description"
                defaultValue={deck.description || ''}
                disabled={updatePending}
                rows={3}
              />
            </div>

            {updateState.error && (
              <p className="text-sm text-destructive">{updateState.error}</p>
            )}
          </form>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button 
            type="submit"
            form={`edit-form-${deck.id}`}
            disabled={updatePending}
            size="sm"
          >
            {updatePending ? 'Saving...' : 'Save'}
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setIsEditing(false)}
            disabled={updatePending}
            size="sm"
          >
            Cancel
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <>
      <Card className="group hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg line-clamp-2">{deck.title}</CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setShowDeleteDialog(true)}
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          {deck.description && (
            <p className="text-sm text-muted-foreground line-clamp-3 mt-2">
              {deck.description}
            </p>
          )}
        </CardHeader>

        <CardContent className="pt-0">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>Updated {formatDate(deck.updatedAt)}</span>
          </div>
        </CardContent>

        <CardFooter className="pt-3">
          <Button asChild className="w-full">
            <a href={`/deck/${deck.id}`}>
              <Play className="h-4 w-4 mr-2" />
              Study Deck
            </a>
          </Button>
        </CardFooter>
      </Card>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Deck</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deck.title}"? This action cannot be undone
              and will also delete all cards in this deck.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletePending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteAction()}
              disabled={deletePending}
              className="bg-destructive hover:bg-destructive/90"
            >
              {deletePending ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
          {deleteState.error && (
            <p className="text-sm text-destructive mt-2">{deleteState.error}</p>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
