"use client";
import { useCallback, useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { useAuth } from "@/contexts/AuthContext";

export type Fav = { item_id: string; title: string; href: string };
export function useFavorites() {
  const { user } = useAuth();
  const [items, setItems] = useState<Fav[]>([]);
  const load = useCallback(async () => {
    if (!user) return setItems([]);
    setItems(((await getBrowserClient().from("favorites").select("item_id,title,href")).data ?? []) as Fav[]);
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { void load(); }, [load]);
  const remove = async (id: string) => { await getBrowserClient().from("favorites").delete().eq("item_id", id); await load(); };
  return { items, remove };
}
