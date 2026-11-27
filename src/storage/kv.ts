/**
 * Minimaler Schlüssel-Wert-Speicher auf Basis von IndexedDB.
 * Fällt auf localStorage bzw. Arbeitsspeicher zurück, falls IndexedDB fehlt
 * (z. B. privater Modus in manchen Browsern).
 */
export interface KV {
  get<T>(key: string): Promise<T | undefined>;
  set<T>(key: string, value: T): Promise<void>;
  del(key: string): Promise<void>;
  keys(): Promise<string[]>;
  readonly kind: 'indexeddb' | 'localstorage' | 'memory';
}

const DB_NAME = 'nachtfuchs';
const STORE = 'kv';

function req<T>(r: IDBRequest<T>): Promise<T> {
  return new Promise((res, rej) => {
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

export async function openIdbKV(): Promise<KV> {
  const db = await new Promise<IDBDatabase>((res, rej) => {
    const open = indexedDB.open(DB_NAME, 1);
    open.onupgradeneeded = () => open.result.createObjectStore(STORE);
    open.onsuccess = () => res(open.result);
    open.onerror = () => rej(open.error);
  });
  const tx = (mode: IDBTransactionMode) => db.transaction(STORE, mode).objectStore(STORE);
  return {
    kind: 'indexeddb',
    get: <T>(key: string) => req(tx('readonly').get(key)) as Promise<T | undefined>,
    set: async (key, value) => {
      await req(tx('readwrite').put(structuredCloneSafe(value), key));
    },
    del: async (key) => {
      await req(tx('readwrite').delete(key));
    },
    keys: async () => (await req(tx('readonly').getAllKeys())).map(String),
  };
}

function structuredCloneSafe<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

export function localStorageKV(): KV {
  const prefix = 'nachtfuchs:';
  return {
    kind: 'localstorage',
    get: async <T>(key: string) => {
      const raw = localStorage.getItem(prefix + key);
      return raw === null ? undefined : (JSON.parse(raw) as T);
    },
    set: async (key, value) => localStorage.setItem(prefix + key, JSON.stringify(value)),
    del: async (key) => localStorage.removeItem(prefix + key),
    keys: async () => Object.keys(localStorage).filter((k) => k.startsWith(prefix)).map((k) => k.slice(prefix.length)),
  };
}

export function memoryKV(): KV {
  const m = new Map<string, string>();
  return {
    kind: 'memory',
    get: async <T>(key: string) => (m.has(key) ? (JSON.parse(m.get(key)!) as T) : undefined),
    set: async (key, value) => void m.set(key, JSON.stringify(value)),
    del: async (key) => void m.delete(key),
    keys: async () => [...m.keys()],
  };
}

export async function openBestKV(): Promise<KV> {
  try {
    if (typeof indexedDB !== 'undefined') return await openIdbKV();
  } catch {
    /* weiter mit Fallback */
  }
  try {
    localStorage.setItem('nachtfuchs:probe', '1');
    localStorage.removeItem('nachtfuchs:probe');
    return localStorageKV();
  } catch {
    return memoryKV();
  }
}
