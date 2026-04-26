"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { getNote, updateNote } from "@/lib/supabase/queries";
import type { Note } from "@/types";
import { Loader2, ArrowLeft } from "lucide-react";

export default function NotePage() {
  const params = useParams();
  const router = useRouter();
  const noteId = params.noteId as string;
  const supabase = createClient();

  const [note, setNote] = useState<Note | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    const loadNote = async () => {
      const fetchedNote = await getNote(noteId);
      if (fetchedNote) {
        setNote(fetchedNote);
        setTitle(fetchedNote.title);
        setContent(fetchedNote.content || "");
      }
      setIsLoading(false);
    };

    if (noteId) {
      loadNote();
    }
  }, [noteId]);

  const saveNote = useCallback(async () => {
    if (!note || (!title && !content)) return;

    setIsSaving(true);
    const updated = await updateNote(note.id, { title, content });
    if (updated) {
      setNote(updated);
      setLastSaved(new Date());
    }
    setIsSaving(false);
  }, [note, title, content]);

  useEffect(() => {
    if (!note) return;

    const timer = setTimeout(() => {
      saveNote();
    }, 1000);

    return () => clearTimeout(timer);
  }, [title, content, note, saveNote]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 size={24} className="animate-spin text-ink-tertiary" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-ink-secondary">Note not found</p>
          <button
            onClick={() => router.push("/app")}
            className="mt-4 text-sm text-accent hover:underline"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <button
        onClick={() => router.push("/app")}
        className="flex items-center gap-1 text-sm text-ink-secondary hover:text-ink-primary mb-6"
      >
        <ArrowLeft size={14} />
        Back to pages
      </button>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Untitled"
        className="w-full text-3xl font-semibold text-ink-primary bg-transparent border-none outline-none placeholder:text-ink-tertiary mb-4"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start writing..."
        className="w-full min-h-[400px] text-base text-ink-primary bg-transparent border-none outline-none resize-none placeholder:text-ink-tertiary leading-relaxed"
      />

      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
        {isSaving ? (
          <span className="text-xs text-ink-tertiary">Saving...</span>
        ) : lastSaved ? (
          <span className="text-xs text-ink-tertiary">
            Saved {lastSaved.toLocaleTimeString()}
          </span>
        ) : null}
      </div>
    </div>
  );
}