import { NoteEditor } from '@/components/note-editor';

export default function NewNotePage() {
  return (
    <main className="flex-1 p-4 md:p-6">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold font-headline">New Note</h1>
      </div>
      <NoteEditor />
    </main>
  );
}
