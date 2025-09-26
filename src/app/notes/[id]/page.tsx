import { notFound } from 'next/navigation';
import { getNoteById } from '@/lib/data';
import { NoteEditor } from '@/components/note-editor';

export default async function EditNotePage({ params }: { params: { id: string } }) {
  const { id } = params;
  const note = await getNoteById(id);

  if (!note) {
    notFound();
  }

  return (
    <main className="flex-1 p-4 md:p-6">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold font-headline">Edit Note</h1>
      </div>
      <NoteEditor note={note} />
    </main>
  );
}
