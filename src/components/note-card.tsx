import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Note } from '@/lib/types';
import { FilePenLine } from 'lucide-react';

export function NoteCard({ note }: { note: Note }) {
  const timeAgo = formatDistanceToNow(new Date(note.updatedAt), {
    addSuffix: true,
  });

  return (
    <Link href={`/notes/${note.id}`} className="block">
      <Card className="h-full flex flex-col hover:shadow-md transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="flex justify-between items-start">
            <span className="truncate pr-4">{note.title}</span>
            <FilePenLine className="h-4 w-4 text-muted-foreground shrink-0" />
          </CardTitle>
          <p className="text-xs text-muted-foreground pt-1">{`Edited ${timeAgo}`}</p>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-3">
            {note.content}
          </p>
        </CardContent>
        <CardFooter>
          <div className="flex flex-wrap gap-2">
            {note.tags.map(tag => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
