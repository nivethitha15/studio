'use client';

import { useEffect, useState, useTransition } from 'react';
import { useFormState } from 'react-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { saveNoteAction, generateTagsAction } from '@/lib/actions';
import type { Note } from '@/lib/types';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { SubmitButton } from '@/components/submit-button';
import { Badge } from '@/components/ui/badge';
import { WandSparkles, LoaderCircle, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from './ui/card';

const NoteFormSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required.'),
  content: z.string().min(1, 'Content is required.'),
  tags: z.string(),
});

type NoteFormValues = z.infer<typeof NoteFormSchema>;

export function NoteEditor({ note }: { note?: Note }) {
  const [initialState, action] = useFormState(saveNoteAction, { message: '' });
  const [formState, setFormState] = useState(initialState);
  const { toast } = useToast();

  const [isAiPending, startAiTransition] = useTransition();
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);

  const form = useForm<NoteFormValues>({
    resolver: zodResolver(NoteFormSchema),
    defaultValues: {
      id: note?.id || '',
      title: note?.title || '',
      content: note?.content || '',
      tags: note?.tags?.join(', ') || '',
    },
  });

  const currentTags = form.watch('tags').split(',').map(t => t.trim()).filter(Boolean);

  useEffect(() => {
    setFormState(initialState);
    if (initialState?.errors) {
      // Manually set form errors from server action
    }
    if (initialState?.message && !initialState.errors) {
       toast({
        title: "Error",
        description: initialState.message,
        variant: "destructive",
      });
    }
  }, [initialState, toast]);

  const handleSuggestTags = () => {
    const content = form.getValues('content');
    startAiTransition(async () => {
      const tags = await generateTagsAction(content);
      setSuggestedTags(tags);
    });
  };

  const addTag = (tagToAdd: string) => {
    const currentTagSet = new Set(currentTags);
    if (!currentTagSet.has(tagToAdd)) {
        const newTags = [...currentTags, tagToAdd].join(', ');
        form.setValue('tags', newTags, { shouldValidate: true });
    }
  };

  const removeTag = (tagToRemove: string) => {
    const newTags = currentTags.filter(t => t !== tagToRemove).join(', ');
    form.setValue('tags', newTags, { shouldValidate: true });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form action={action} className="space-y-8">
            <input type="hidden" name="id" value={form.getValues('id')} />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Note title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Write your note here..."
                      className="min-h-[300px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Tags</FormLabel>
                  <FormControl>
                    <Input placeholder="Add tags, separated by commas" {...field} />
                  </FormControl>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {currentTags.map(tag => (
                        <Badge key={tag} variant="secondary" className="group">
                           {tag}
                           <button type="button" onClick={() => removeTag(tag)} className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2">
                              <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                           </button>
                        </Badge>
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Button type="button" variant="outline" onClick={handleSuggestTags} disabled={isAiPending}>
                  {isAiPending ? (
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <WandSparkles className="mr-2 h-4 w-4" />
                  )}
                  Suggest Tags
                </Button>
              </div>

              {suggestedTags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    <p className="text-sm text-muted-foreground w-full">Suggestions:</p>
                    {suggestedTags.map(tag => (
                        <Button key={tag} type="button" size="sm" variant="outline" onClick={() => addTag(tag)} disabled={currentTags.includes(tag)}>
                            {tag}
                        </Button>
                    ))}
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <SubmitButton pendingText="Saving...">
                Save Note
              </SubmitButton>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
