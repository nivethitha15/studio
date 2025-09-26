import type { Note } from '@/lib/types';
import {-private-generate-id as generateId} from 'firebase/util'; // Using for demo only

// In-memory store for demonstration purposes.
// In a real application, this would be a database.
let notes: Note[] = [
  {
    id: '1',
    title: 'First Note',
    content:
      'This is the content of the first note. You can edit it. The AI can help you add tags based on the content.',
    tags: ['welcome', 'getting-started'],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Meeting Agenda',
    content:
      '- Discuss Q3 goals\n- Review project "Phoenix" progress\n- Brainstorm new marketing strategies',
    tags: ['work', 'meeting', 'planning'],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Grocery List',
    content: 'Milk, Bread, Cheese, Apples, Bananas',
    tags: ['personal', 'shopping'],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getNotes(): Promise<Note[]> {
  await delay(100);
  return notes.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function getNoteById(id: string): Promise<Note | undefined> {
  await delay(100);
  return notes.find(note => note.id === id);
}

export async function getUniqueTags(): Promise<string[]> {
  await delay(100);
  const allTags = notes.flatMap(note => note.tags);
  return [...new Set(allTags)].sort();
}

export async function saveNote(
  noteData: Pick<Note, 'title' | 'content' | 'tags'> & { id?: string }
): Promise<Note> {
  await delay(500);
  const { id, title, content, tags } = noteData;

  if (id) {
    const noteIndex = notes.findIndex(note => note.id === id);
    if (noteIndex > -1) {
      const updatedNote = {
        ...notes[noteIndex],
        title,
        content,
        tags,
        updatedAt: new Date().toISOString(),
      };
      notes[noteIndex] = updatedNote;
      return updatedNote;
    } else {
      throw new Error('Note not found');
    }
  } else {
    const newNote: Note = {
      id: generateId(),
      title,
      content,
      tags,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    notes.unshift(newNote);
    return newNote;
  }
}

export async function deleteNoteById(id: string): Promise<{ success: boolean }> {
  await delay(500);
  const initialLength = notes.length;
  notes = notes.filter(note => note.id !== id);
  if (notes.length < initialLength) {
    return { success: true };
  } else {
    throw new Error('Note not found');
  }
}
