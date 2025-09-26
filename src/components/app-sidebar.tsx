import Link from 'next/link';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Home, Plus, Tag, StickyNote } from 'lucide-react';
import { getUniqueTags } from '@/lib/data';

export async function AppSidebar() {
  const tags = await getUniqueTags();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/notes" className="flex items-center gap-2">
          <StickyNote className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold font-headline">Quick Jot</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <div className="p-2">
          <Button asChild className="w-full">
            <Link href="/notes/new">
              <Plus className="mr-2 h-4 w-4" />
              New Note
            </Link>
          </Button>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/notes">
                <Home />
                <span>All Notes</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center">
            <Tag className="mr-2" />
            Tags
          </SidebarGroupLabel>
          <SidebarMenu>
            {tags.map(tag => (
              <SidebarMenuItem key={tag}>
                <SidebarMenuButton asChild variant="ghost">
                  <Link href={`/notes?tag=${encodeURIComponent(tag)}`}>
                    <span className="truncate">{tag}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
