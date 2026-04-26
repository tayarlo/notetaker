"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { User } from "@supabase/supabase-js";
import type { Note } from "@/types";
import {
  Search,
  Plus,
  ChevronRight,
  ChevronDown,
  Settings,
  Trash2,
  MoreHorizontal,
  FileText,
  BookOpen,
  Target,
  CalendarDays,
  Users,
  Bookmark,
  PanelLeftClose,
  MessageSquareText,
  FilePlus,
  Loader2,
  ChevronsUpDown,
} from "lucide-react";
import {
  getNotes,
  createNote as createNoteDb,
  deleteNote as deleteNoteDb,
} from "@/lib/supabase/queries";

interface AppShellProps {
  children: React.ReactNode;
}

interface PageItem {
  id: string;
  title: string;
  icon: string;
  isExpanded?: boolean;
  children?: PageItem[];
  isNote?: boolean;
}

export function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notes, setNotes] = useState<Note[]>([]);
  const [activePage, setActivePage] = useState<string | null>(null);
  const [isCreatingNote, setIsCreatingNote] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (user) {
        const fetchedNotes = await getNotes();
        setNotes(fetchedNotes);
        if (fetchedNotes.length > 0) {
          setActivePage(fetchedNotes[0].id);
        }
      }
      setIsLoading(false);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        router.push("/login");
      }
    });

    return () => subscription.unsubscribe();
  }, [router, supabase]);

  const handleCreateNote = useCallback(async () => {
    setIsCreatingNote(true);
    const newNote = await createNoteDb("Untitled");
    if (newNote) {
      setNotes((prev) => [newNote, ...prev]);
      setActivePage(newNote.id);
      router.push(`/app/${newNote.id}`);
    }
    setIsCreatingNote(false);
  }, [router]);

  const handleDeleteNote = useCallback(async (noteId: string) => {
    const success = await deleteNoteDb(noteId);
    if (success) {
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
      if (activePage === noteId) {
        const remaining = notes.filter((n) => n.id !== noteId);
        setActivePage(remaining.length > 0 ? remaining[0].id : null);
      }
    }
  }, [activePage, notes]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const getIcon = (iconName: string, className?: string) => {
    const iconProps = { size: 16, className };
    switch (iconName) {
      case "file-text":
        return <FileText {...iconProps} />;
      case "book-open":
        return <BookOpen {...iconProps} />;
      case "rocket":
        return <RocketIcon {...iconProps} />;
      case "target":
        return <Target {...iconProps} />;
      case "calendar":
        return <CalendarDays {...iconProps} />;
      case "users":
        return <Users {...iconProps} />;
      case "bookmark":
        return <Bookmark {...iconProps} />;
      default:
        return <FileText {...iconProps} />;
    }
  };

  const renderPageItem = (page: PageItem, depth = 0) => {
    const isActive = activePage === page.id;
    const hasChildren = page.children && page.children.length > 0;

    return (
      <div key={page.id}>
        <button
          onClick={() => {
            if (page.isNote) {
              setActivePage(page.id);
              router.push(`/app/${page.id}`);
            } else {
              const updated = mockPages.map((p) => {
                if (p.id === page.id) {
                  return { ...p, isExpanded: !p.isExpanded };
                }
                return p;
              });
              setMockPages(updated);
            }
          }}
          className={cn(
            "w-full flex items-center gap-1.5 rounded text-sm transition-colors group",
            isActive && page.isNote
              ? "bg-[var(--hover-surface)] border-l-[3px] border-[var(--accent)] text-[var(--ink-primary)] font-medium"
              : isActive
              ? "bg-[var(--hover-surface)] text-[var(--ink-primary)] font-medium"
              : "text-[var(--ink-primary)] hover:bg-[var(--hover-surface)]"
          )}
          style={{
            height: 32,
            paddingLeft: depth === 0 ? 8 : 28,
            paddingRight: 8,
          }}
        >
          {hasChildren ? (
            page.isExpanded ? (
              <ChevronDown size={16} className="text-[var(--ink-secondary)]" />
            ) : (
              <ChevronRight size={16} className="text-[var(--ink-tertiary)]" />
            )
          ) : (
            <span className="w-4" />
          )}
          {getIcon(page.icon, isActive ? "text-[var(--ink-primary)]" : "text-[var(--ink-secondary)]")}
          <span className="flex-1 text-left truncate">{page.title}</span>
        </button>
        {hasChildren && page.isExpanded && (
          <div className="mt-0.5">
            {page.children!.map((child) => renderPageItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const [mockPages, setMockPages] = useState<PageItem[]>([
    { id: "getting-started", title: "Getting Started", icon: "book-open" },
    {
      id: "project-roadmap",
      title: "Project Roadmap",
      icon: "book-open",
      isExpanded: true,
      children: [
        { id: "q1-planning", title: "Q1 Planning", icon: "file-text" },
        { id: "sprint-notes", title: "Sprint Notes", icon: "file-text" },
        { id: "milestones", title: "Milestones", icon: "file-text" },
      ],
    },
    { id: "meeting-notes", title: "Meeting Notes", icon: "users" },
    { id: "q2-goals", title: "Q2 Goals", icon: "target" },
    { id: "reading-list", title: "Reading List", icon: "bookmark" },
    { id: "daily-journal", title: "Daily Journal", icon: "calendar" },
  ]);

  const notePages: PageItem[] = notes.map((note) => ({
    id: note.id,
    title: note.title || "Untitled",
    icon: "file-text",
    isNote: true,
  }));

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--canvas)]">
        <Loader2 size={24} className="animate-spin text-[var(--ink-tertiary)]" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const userInitials = user.email?.slice(0, 2).toUpperCase() || "U";
  const userName = user.user_metadata?.display_name || user.email?.split("@")[0] || "User";

  return (
    <div className="min-h-screen bg-[var(--canvas)] flex">
      <aside
        className="w-[240px] bg-[var(--surface)] border-r border-[var(--border)] flex flex-col"
        style={{ padding: 12 }}
      >
        <div className="flex flex-col gap-1 mb-4">
          <button className="w-full flex items-center gap-2 rounded px-2 py-1.5 hover:bg-[var(--hover-surface)] transition-colors">
            <div
              className="w-5 h-5 rounded flex items-center justify-center"
              style={{ backgroundColor: "var(--ink-primary)" }}
            >
              <span className="text-[10px] text-[var(--canvas)] font-semibold">
                {userInitials[0]}
              </span>
            </div>
            <span className="flex-1 text-sm font-medium text-[var(--ink-primary)] text-left truncate">
              {userName}&apos;s Workspace
            </span>
            <ChevronsUpDown size={14} className="text-[var(--ink-tertiary)]" />
          </button>

          <button className="w-full flex items-center gap-2 rounded px-2 py-1.5 bg-[var(--hover-surface)] text-sm text-[var(--ink-secondary)]">
            <Search size={16} />
            <span>Search</span>
            <span
              className="ml-auto text-xs px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: "var(--canvas)",
                border: "1px solid var(--border)",
              }}
            >
              ⌘K
            </span>
          </button>

          <button
            onClick={handleCreateNote}
            disabled={isCreatingNote}
            className="w-full flex items-center gap-2 rounded px-2 py-1.5 text-sm text-[var(--ink-secondary)] hover:bg-[var(--hover-surface)] transition-colors disabled:opacity-50"
          >
            {isCreatingNote ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <FilePlus size={16} />
            )}
            <span>New page</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="mb-4">
            <div className="px-2 py-1">
              <span className="text-[11px] font-semibold text-[var(--ink-tertiary)] tracking-wide">
                PAGES
              </span>
            </div>
            <div className="mt-0.5 space-y-0.5">
              {notePages.map((page) => renderPageItem(page))}
            </div>
          </div>

          <div>
            <div className="px-2 py-1">
              <span className="text-[11px] font-semibold text-[var(--ink-tertiary)] tracking-wide">
                PRIVATE
              </span>
            </div>
            <div className="mt-0.5 space-y-0.5">
              {mockPages.map((page) => renderPageItem(page))}
            </div>
            <button className="w-full flex items-center gap-2 rounded px-2 py-1.5 text-sm text-[var(--ink-tertiary)] hover:bg-[var(--hover-surface)] transition-colors mt-1">
              <Plus size={16} />
              <span>Add a page</span>
            </button>
          </div>
        </div>

        <div
          className="border-t border-[var(--border)] mt-2 pt-2"
          style={{ paddingTop: 8 }}
        >
          <button className="w-full flex items-center gap-2 rounded px-2 py-1.5 text-sm text-[var(--ink-secondary)] hover:bg-[var(--hover-surface)] transition-colors">
            <Trash2 size={16} />
            <span>Trash</span>
          </button>
          <button className="w-full flex items-center gap-2 rounded px-2 py-1.5 text-sm text-[var(--ink-secondary)] hover:bg-[var(--hover-surface)] transition-colors">
            <Settings size={16} />
            <span>Settings</span>
          </button>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-[var(--hover-surface)] transition-colors"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "var(--accent)" }}
            >
              <span className="text-[10px] text-[var(--canvas)] font-semibold">
                {userInitials}
              </span>
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-[var(--ink-primary)]">{userName}</p>
              <p className="text-xs text-[var(--ink-secondary)] truncate">{user.email}</p>
            </div>
            <MoreHorizontal size={16} className="text-[var(--ink-tertiary)]" />
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <header
          className="h-11 border-b border-[var(--border)] flex items-center justify-between px-4"
          style={{ borderBottomWidth: 1 }}
        >
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-[var(--hover-surface)] rounded transition-colors">
              <PanelLeftClose size={16} className="text-[var(--ink-secondary)]" />
            </button>
            <span className="text-sm text-[var(--ink-secondary)]">Workspace</span>
            <span className="text-sm text-[var(--ink-tertiary)]">/</span>
            <span className="text-sm text-[var(--ink-primary)] font-medium">
              {notes.find((n) => n.id === activePage)?.title || "Page"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--ink-tertiary)]">Edited 2 min ago</span>
            <button
              className="px-2.5 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--hover-surface)] rounded transition-colors"
              style={{ borderRadius: 6 }}
            >
              Share
            </button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-[var(--hover-surface)] rounded transition-colors">
              <MessageSquareText size={16} className="text-[var(--ink-secondary)]" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-[var(--hover-surface)] rounded transition-colors">
              <MoreHorizontal size={16} className="text-[var(--ink-secondary)]" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">{children}</div>
      </main>
    </div>
  );
}

function RocketIcon({ size, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}