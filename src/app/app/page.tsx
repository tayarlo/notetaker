"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { getNotes, createNote as createNoteDb } from "@/lib/supabase/queries";
import type { Note } from "@/types";
import { FilePlus, Loader2, FileText } from "lucide-react";

export default function AppPage() {
  const router = useRouter();
  const supabase = createClient();
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    const loadNotes = async () => {
      const fetchedNotes = await getNotes();
      setNotes(fetchedNotes);
      setIsLoading(false);
    };
    loadNotes();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        router.push("/login");
      }
    });

    return () => subscription.unsubscribe();
  }, [router, supabase]);

  const handleCreateNote = async () => {
    setIsCreating(true);
    const newNote = await createNoteDb("Untitled");
    if (newNote) {
      router.push(`/app/${newNote.id}`);
    }
    setIsCreating(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 size={24} className="animate-spin text-ink-tertiary" />
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-surface rounded-xl flex items-center justify-center mx-auto mb-4 border border-border">
            <FilePlus size={32} className="text-ink-tertiary" />
          </div>
          <h2 className="text-lg font-semibold text-ink-primary mb-2">
            Create your first page
          </h2>
          <p className="text-sm text-ink-secondary max-w-xs mx-auto mb-6">
            Pages are where your notes, ideas, and plans live. Get started by creating one.
          </p>
          <button
            onClick={handleCreateNote}
            disabled={isCreating}
            className="inline-flex items-center gap-2 h-10 px-4 bg-ink-primary text-canvas rounded-md font-medium text-sm hover:bg-ink-secondary transition-colors disabled:opacity-50"
          >
            {isCreating ? <Loader2 size={16} className="animate-spin" /> : <FilePlus size={16} />}
            New page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold text-ink-primary">All Pages</h1>
          <button
            onClick={handleCreateNote}
            disabled={isCreating}
            className="inline-flex items-center gap-2 h-10 px-4 bg-ink-primary text-canvas rounded-md font-medium text-sm hover:bg-ink-secondary transition-colors disabled:opacity-50"
          >
            {isCreating ? <Loader2 size={16} className="animate-spin" /> : <FilePlus size={16} />}
            New page
          </button>
        </div>

        <div className="grid gap-3">
          {notes.map((note) => (
            <button
              key={note.id}
              onClick={() => router.push(`/app/${note.id}`)}
              className="flex items-center gap-3 p-4 bg-surface rounded-lg border border-border hover:border-ink-tertiary transition-colors text-left"
            >
              <div className="w-10 h-10 bg-hover-surface rounded-md flex items-center justify-center">
                <FileText size={20} className="text-ink-secondary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink-primary truncate">
                  {note.title || "Untitled"}
                </p>
                <p className="text-xs text-ink-tertiary truncate">
                  {note.content?.slice(0, 60) || "No content"}...
                </p>
              </div>
              <div className="text-xs text-ink-tertiary">
                {new Date(note.updated_at).toLocaleDateString()}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}