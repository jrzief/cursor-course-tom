import { z } from 'zod';

// Deck schemas
export const CreateDeckSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title too long'),
  description: z.string().optional(),
});

export const UpdateDeckSchema = z.object({
  id: z.number().positive(),
  title: z.string().min(1).max(255).optional(),
  description: z.string().optional(),
});

export const DeleteDeckSchema = z.object({
  id: z.number().positive(),
});

// Card schemas
export const CreateCardSchema = z.object({
  deckId: z.number().positive(),
  front: z.string().min(1, 'Front text is required'),
  back: z.string().min(1, 'Back text is required'),
});

export const UpdateCardSchema = z.object({
  id: z.number().positive(),
  front: z.string().min(1).optional(),
  back: z.string().min(1).optional(),
});

export const DeleteCardSchema = z.object({
  id: z.number().positive(),
});

// Export TypeScript types
export type CreateDeckInput = z.infer<typeof CreateDeckSchema>;
export type UpdateDeckInput = z.infer<typeof UpdateDeckSchema>;
export type DeleteDeckInput = z.infer<typeof DeleteDeckSchema>;
export type CreateCardInput = z.infer<typeof CreateCardSchema>;
export type UpdateCardInput = z.infer<typeof UpdateCardSchema>;
export type DeleteCardInput = z.infer<typeof DeleteCardSchema>;
