import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';
import { loadLocal, saveLocal } from '../lib/storage';

interface Row {
  id: string;
}

/**
 * Shared CRUD + realtime + offline logic for every Supabase table this app
 * uses (itinerary_events, packing_list, expenses). All three follow the same
 * shape — id-keyed rows, optimistic local writes, realtime fan-out — so one
 * generic hook replaces three near-identical copies.
 *
 * Writes apply to local state (and localStorage) immediately, then fire to
 * Supabase in the background. If Supabase isn't configured, or the device is
 * offline, the local copy is the source of truth and nothing else happens —
 * the UI never blocks on the network.
 */
export function useSyncedTable<T extends Row>(table: string, storageKey: string, seed: T[]) {
  const [rows, setRows] = useState<T[]>(() => loadLocal<T[]>(storageKey) ?? seed);
  const [online, setOnline] = useState(navigator.onLine);
  const hydrated = useRef(false);

  useEffect(() => {
    saveLocal(storageKey, rows);
  }, [rows, storageKey]);

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    if (!supabase) return;
    const client = supabase; // narrow once so the cleanup closure below keeps the non-null type

    let cancelled = false;

    client
      .from(table)
      .select('*')
      .then(({ data, error }) => {
        if (cancelled || error || !data) return;
        // First successful fetch replaces local/seed data with the shared source of truth.
        if (!hydrated.current) {
          hydrated.current = true;
          setRows(data as T[]);
        }
      });

    const channel = client
      .channel(`${table}-changes`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table },
        (payload) => {
          setRows((prev) => {
            if (payload.eventType === 'INSERT') {
              const next = payload.new as T;
              return prev.some((r) => r.id === next.id) ? prev : [...prev, next];
            }
            if (payload.eventType === 'UPDATE') {
              const next = payload.new as T;
              return prev.map((r) => (r.id === next.id ? next : r));
            }
            if (payload.eventType === 'DELETE') {
              const old = payload.old as Partial<Row>;
              return prev.filter((r) => r.id !== old.id);
            }
            return prev;
          });
        },
      )
      .subscribe();

    return () => {
      cancelled = true;
      client.removeChannel(channel);
    };
  }, [table]);

  const addRow = useCallback(
    (row: T) => {
      setRows((prev) => [...prev, row]);
      if (supabase) {
        supabase
          .from(table)
          .insert(row)
          .then(({ error }) => {
            if (error) console.error(`[${table}] insert failed`, error);
          });
      }
    },
    [table],
  );

  const updateRow = useCallback(
    (id: string, patch: Partial<T>) => {
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
      if (supabase) {
        // No generated Database type is wired up, so the client can't verify `table`
        // against a real row shape — cast the partial patch past that generic check.
        supabase
          .from(table)
          .update(patch as never)
          .eq('id', id)
          .then(({ error }) => {
            if (error) console.error(`[${table}] update failed`, error);
          });
      }
    },
    [table],
  );

  const deleteRow = useCallback(
    (id: string) => {
      setRows((prev) => prev.filter((r) => r.id !== id));
      if (supabase) {
        supabase
          .from(table)
          .delete()
          .eq('id', id)
          .then(({ error }) => {
            if (error) console.error(`[${table}] delete failed`, error);
          });
      }
    },
    [table],
  );

  return { rows, addRow, updateRow, deleteRow, isCloudConnected: supabase !== null && online };
}
