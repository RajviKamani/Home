import { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "../supabase";

const POLL_INTERVAL = 5000; // refresh every 5 seconds

// Fetch rows from a table — polls every 5s instead of realtime subscription
export function useSupabaseTable(table) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);

  const fetchData = useCallback(async () => {
    const { data: rows, error } = await supabase
      .from(table)
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && mountedRef.current) {
      setData(rows);
      setLoading(false);
    }
  }, [table]);

  useEffect(() => {
    mountedRef.current = true;
    fetchData();
    const timer = setInterval(fetchData, POLL_INTERVAL);
    return () => {
      mountedRef.current = false;
      clearInterval(timer);
    };
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
}

// Insert a row
export async function insertRow(table, row) {
  const { data, error } = await supabase.from(table).insert(row).select();
  if (error) throw error;
  return data;
}

// Update rows matching a filter
export async function updateRow(table, match, updates) {
  const { data, error } = await supabase
    .from(table)
    .update(updates)
    .match(match)
    .select();
  if (error) throw error;
  return data;
}

// Upsert (insert or update)
export async function upsertRow(table, row, onConflict) {
  const { data, error } = await supabase
    .from(table)
    .upsert(row, { onConflict })
    .select();
  if (error) throw error;
  return data;
}

// Delete rows matching a filter
export async function deleteRow(table, match) {
  const { error } = await supabase.from(table).delete().match(match);
  if (error) throw error;
}
