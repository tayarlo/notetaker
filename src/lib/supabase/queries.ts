import { createClient } from "@/lib/supabase/client";
import type { Note } from "@/types";

export async function getNotes(): Promise<Note[]> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("Error fetching notes:", error);
    return [];
  }

  return data || [];
}

export async function getNote(id: string): Promise<Note | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching note:", error);
    return null;
  }

  return data;
}

export async function createNote(title: string, content: string = ""): Promise<Note | null> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("notes")
    .insert({
      title,
      content,
      user_id: user.id,
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating note:", error);
    return null;
  }

  return data;
}

export async function updateNote(id: string, updates: { title?: string; content?: string }): Promise<Note | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("notes")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating note:", error);
    return null;
  }

  return data;
}

export async function deleteNote(id: string): Promise<boolean> {
  const supabase = createClient();
  const { error } = await supabase
    .from("notes")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting note:", error);
    return false;
  }

  return true;
}