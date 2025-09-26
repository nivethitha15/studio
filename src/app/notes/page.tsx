import { getNotes } from '@/lib/data';
import { NoteSearch } from '@/components/note-search';
import { NoteCard } from '@/components/note-card';

type NotesPageProps = {
  searchParams?: {
    q?: string;
    tag?: string;
  };
};

export default async function NotesPage({ searchParams }: NotesPageProps) {
  const allNotes = await getNotes();
  const query = searchParams?.q?.toLowerCase() || '';
  const tag = searchParams?.tag || '';

  const filteredNotes = allNotes.filter(note => {
    const matchesQuery =
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query);
    const matchesTag = tag ? note.tags.includes(tag) : true;
    return matchesQuery && matchesTag;
  });

  const pageTitle = tag ? `Notes tagged "${tag}"` : 'All Notes';

  return (
    <main className="flex-1 p-4 md:p-6">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold font-headline">{pageTitle}</h1>
      </div>
      <div className="mb-6">
        <NoteSearch />
      </div>
      {filteredNotes.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredNotes.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-xl font-semibold">No Notes Found</h2>
          <p className="text-muted-foreground mt-2">
            {query || tag
              ? 'Try adjusting your search or filter.'
              : 'Create your first note to get started!'}
          </p>
        </div>
      )}
    </main>
  );
}
