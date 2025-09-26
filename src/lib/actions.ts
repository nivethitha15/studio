'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { saveNote } from '@/lib/data';
import { suggestTags } from '@/ai/flows/suggest-tags';
import type { Note } from './types';

const NoteSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required.'),
  content: z.string().min(1, 'Content is required.'),
  tags: z.string().optional(),
});

export type FormState = {
  errors?: {
    title?: string[];
    content?: string[];
    tags?: string[];
  };
  message?: string;
};

export async function saveNoteAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = NoteSchema.safeParse({
    id: formData.get('id') as string | undefined,
    title: formData.get('title'),
    content: formData.get('content'),
    tags: formData.get('tags'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to save note. Please check the fields.',
    };
  }

  const { id, title, content, tags } = validatedFields.data;
  const tagsArray = tags ? tags.split(',').map(tag => tag.trim()).filter(Boolean) : [];

  try {
    const savedNote = await saveNote({ id, title, content, tags: tagsArray });
    revalidatePath('/notes');
    redirect(`/notes/${savedNote.id}`);
  } catch (error) {
    return { message: 'Database Error: Failed to save note.' };
  }
}

export async function generateTagsAction(noteContent: string): Promise<string[]> {
  if (!noteContent.trim()) {
    return [];
  }

  try {
    const result = await suggestTags({ noteContent });
    return result.tags;
  } catch (error) {
    console.error('Error suggesting tags:', error);
    return [];
  }
}
