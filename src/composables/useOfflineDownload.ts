import { useGesangbuchlied } from "./useGesangbuchlied";

import { onMounted, readonly, ref } from "vue";

import type { FreiesMusikstueck } from "@/gql/extra-types";
import type { Gesangbuchlied } from "@/gql/graphql";

import { fetchAsset } from "@/composables/directusAssets";
import {
  fetchFreieMusikstuecke,
  fetchSoundfontId as fetchSoundfontIdFromSettings,
} from "@/composables/directusQueries";

export interface DownloadProgress {
  current: number;
  total: number;
  percentage: number;
  currentItem?: string;
  isComplete: boolean;
}

export interface OfflineContent {
  songs: Gesangbuchlied[];
  pieces: FreiesMusikstueck[];
  lastUpdated: string;
  version: string;
}

export interface OfflineMeta {
  count?: number;
  pieceCount?: number;
  lastUpdated?: string;
  version: string;
  // False from the moment the songs are stored until every referenced asset
  // has been written. The record is written before the (multi-hundred-MB)
  // asset phase so the router guard can already treat the app as offline-
  // capable; without this flag an interrupted or quota-killed run reported
  // "ready offline" and every hymn opened with lyrics and no sheet music.
  // Absent on records written before the flag existed — treated as complete.
  assetsComplete?: boolean;
}

// Add interface for asset precaching progress (images and audio)
export interface AssetPrecacheProgress {
  current: number;
  total: number;
  percentage: number;
  currentAsset?: string;
}

// IndexedDB setup
//
// v1 → v2: added the `pieces` store for `freie_musikstuecke` (Vor-/Nachspiele).
//          Existing data in `songs` and `metadata` is preserved.
// v2 → v3: added the `assets` store — Blob payloads for every Directus file we
//          want playable/displayable offline (MIDI, MusicXML, images, audio,
//          soundfont). Owns asset storage outright; the SW `/assets/*` runtime
//          cache rule has been removed so there's only ONE source of truth.
const DB_NAME = "GesangbuchOfflineDB";
const DB_VERSION = 3;
const SONGS_STORE = "songs";
const PIECES_STORE = "pieces";
const ASSETS_STORE = "assets";
const META_STORE = "metadata";

// Shape of a row in the `assets` store. The blob is the raw bytes returned by
// Directus for that asset id — we never transform (no width/height query
// params), so the same blob serves thumbnails and full-size renders.
//
// `size` is the blob's byte length, persisted at write time so getStorageInfo()
// can report what the hymnal occupies without reading the media library back.
export interface OfflineAsset {
  id: string;
  type?: string;
  blob: Blob;
  size?: number;
}

// Bytes one asset row occupies. Rows written before `size` existed still carry
// their Blob, and `Blob.size` is metadata — reading it does not read the bytes.
function assetByteSize(row: OfflineAsset): number {
  return row.size ?? row.blob?.size ?? 0;
}

interface IndexedDBStore {
  put(storeName: string, data: unknown, key?: string): Promise<void>;
  get(storeName: string, key: string): Promise<unknown>;
  delete(storeName: string, key: IDBValidKey): Promise<void>;
  clear(storeName: string): Promise<void>;
}

class IndexedDBManager implements IndexedDBStore {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      // Another tab (the installed PWA next to a browser tab) still holds the
      // previous schema version open; without this the promise never settles.
      request.onblocked = () => reject(new Error(`${DB_NAME} upgrade blocked by another tab`));
      request.onsuccess = () => {
        this.db = request.result;
        // Let a newer deploy in another tab upgrade the schema instead of
        // blocking it — this connection reopens lazily on the next call.
        this.db.onversionchange = () => {
          this.db?.close();
          this.db = null;
        };
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create songs store
        if (!db.objectStoreNames.contains(SONGS_STORE)) {
          db.createObjectStore(SONGS_STORE, { keyPath: "id" });
        }

        // Create pieces store (freie_musikstuecke — Vor-/Nachspiele)
        if (!db.objectStoreNames.contains(PIECES_STORE)) {
          db.createObjectStore(PIECES_STORE, { keyPath: "id" });
        }

        // Create assets store (Blob payloads, keyed by Directus file id)
        if (!db.objectStoreNames.contains(ASSETS_STORE)) {
          db.createObjectStore(ASSETS_STORE, { keyPath: "id" });
        }

        // Create metadata store
        if (!db.objectStoreNames.contains(META_STORE)) {
          db.createObjectStore(META_STORE);
        }
      };
    });
  }

  async put(storeName: string, data: unknown, key?: string): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readwrite");
      const store = transaction.objectStore(storeName);
      const request = key ? store.put(data, key) : store.put(data);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  async get(storeName: string, key: string): Promise<unknown> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readonly");
      const store = transaction.objectStore(storeName);
      const request = store.get(key);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  async delete(storeName: string, key: IDBValidKey): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readwrite");
      const store = transaction.objectStore(storeName);
      const request = store.delete(key);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  async clear(storeName: string): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readwrite");
      const store = transaction.objectStore(storeName);
      const request = store.clear();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  async getAllFromStore(storeName: string): Promise<unknown[]> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readonly");
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  async count(storeName: string): Promise<number> {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readonly");
      const store = transaction.objectStore(storeName);
      const request = store.count();
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }
}

// Module-level singleton — one IndexedDB connection per tab is enough, and it
// lets us expose standalone helpers (`fetchAssetByUrl`, `getOfflineAssetBlob`)
// outside the Vue setup() context.
const dbManager = new IndexedDBManager();

// `${directusUrl}/assets/<uuid>?params...` → "<uuid>". Returns null when the
// URL doesn't point at a Directus asset (e.g. external URL, blob URL).
export function extractDirectusAssetId(url: string): string | null {
  const directusUrl = import.meta.env.VITE_PUBLIC_DIRECTUS_URL;
  if (!directusUrl || !url.startsWith(directusUrl)) return null;
  const path = url.slice(directusUrl.length);
  const match = /^\/assets\/([^?#/]+)/.exec(path);
  return match ? match[1] : null;
}

// Read a single asset Blob from IDB. Returns null when missing (caller falls
// back to network). Safe to call from anywhere — uses the shared DB manager.
export async function getOfflineAssetBlob(id: string): Promise<Blob | null> {
  try {
    const row = (await dbManager.get(ASSETS_STORE, id)) as OfflineAsset | undefined;
    return row?.blob ?? null;
  } catch (error) {
    console.error("Error reading offline asset:", error);
    return null;
  }
}

export async function hasOfflineAsset(id: string): Promise<boolean> {
  return (await getOfflineAssetBlob(id)) !== null;
}

// Cached answer to "has the user downloaded content for offline use?" so the
// router guard can decide instantly on most navigations instead of opening an
// IndexedDB transaction every time. Kept in sync by storeOfflineContent (→true)
// and clearOfflineContent (→false); `null` means "not checked yet".
let offlineContentAvailableCache: boolean | null = null;

// Module-level check used by the router guard / auth layer to enable a fully
// offline-capable mode once songs have been downloaded. Reads the offline-meta
// record written after a successful download.
export async function hasOfflineContentAvailable(): Promise<boolean> {
  if (offlineContentAvailableCache !== null) return offlineContentAvailableCache;
  try {
    const meta = (await dbManager.get(META_STORE, "offline-meta")) as
      | OfflineMeta
      | undefined;
    offlineContentAvailableCache = !!meta;
    return offlineContentAvailableCache;
  } catch (error) {
    console.error("Error checking offline content availability:", error);
    // Deliberately NOT cached. A transient IndexedDB failure (Safari private
    // mode, a locked DB, an eviction mid-read) must not permanently disable
    // offline mode: the router guard reads this to decide whether the app is
    // usable without a session, so a sticky `false` would strand a user at
    // /login with a fully downloaded hymnal. Leaving the cache `null` means
    // the next call retries.
    return false;
  }
}

// Count songs stored offline in IndexedDB. Module-level so it can be called
// from outside a Vue setup() context (e.g. the stats store) without spinning
// up the full composable and its onMounted hook. Returns 0 on error/empty.
export async function getOfflineSongCount(): Promise<number> {
  try {
    return await dbManager.count(SONGS_STORE);
  } catch (error) {
    console.error("Error counting offline songs:", error);
    return 0;
  }
}

// Read every downloaded song from IndexedDB. Module-level so non-setup contexts
// (e.g. the stats store deriving categories offline) can use it without the full
// composable. Returns [] on error/empty.
export async function getAllOfflineSongs(): Promise<Gesangbuchlied[]> {
  try {
    return (await dbManager.getAllFromStore(SONGS_STORE)) as Gesangbuchlied[];
  } catch (error) {
    console.error("Error reading offline songs:", error);
    return [];
  }
}

// The Directus file id of the configured soundfont, persisted at download time.
// Offline, the soundfont id otherwise only lives in the Directus `settings`
// singleton (unreachable without network) — so the synth couldn't locate its
// precached blob. We stash the id in localStorage so it can be resolved
// offline and the blob read straight from the `assets` store.
const SOUNDFONT_ID_KEY = "gb-pwa.offline.soundfontId";

export function getCachedSoundfontId(): string | null {
  if (typeof localStorage === "undefined") return null;
  try {
    return localStorage.getItem(SOUNDFONT_ID_KEY);
  } catch {
    return null;
  }
}

export function setCachedSoundfontId(id: string | null): void {
  if (typeof localStorage === "undefined") return;
  try {
    if (id) localStorage.setItem(SOUNDFONT_ID_KEY, id);
    else localStorage.removeItem(SOUNDFONT_ID_KEY);
  } catch {
    /* ignore quota / availability errors */
  }
}

/**
 * Fetch an asset by URL with an IndexedDB pre-check. Drop-in replacement for
 * the `fetch(url).then(r => r.arrayBuffer())` pattern used by MIDI/MusicXML
 * loaders. If the URL points at a cached Directus asset, the blob is read
 * from IDB; otherwise we hit the network.
 */
export async function fetchAssetByUrl(url: string): Promise<ArrayBuffer> {
  const id = extractDirectusAssetId(url);
  if (id) {
    const blob = await getOfflineAssetBlob(id);
    if (blob) return blob.arrayBuffer();
  }
  const res = await fetchAsset(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.arrayBuffer();
}

/**
 * Fetch a single Directus asset and persist it to the IDB `assets` store so
 * later reads via `getOfflineAssetBlob` / `fetchAssetByUrl` hit the cache.
 * Used by the Settings page to let users precache the soundfont on demand
 * without triggering a full content download.
 */
export async function cacheAssetById(id: string, type?: string): Promise<void> {
  const directusUrl = import.meta.env.VITE_PUBLIC_DIRECTUS_URL;
  if (!directusUrl) throw new Error("VITE_PUBLIC_DIRECTUS_URL is not configured");
  const res = await fetchAsset(`${directusUrl}/assets/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const blob = await res.blob();
  await dbManager.put(ASSETS_STORE, { id, type, blob, size: blob.size } satisfies OfflineAsset);
}

// Download state lives at module level, like `dbManager`: a download is a
// device-wide operation, not a per-component one. When it was per instance,
// navigating away from the Offline page and back showed no progress, reported
// no offline content, and re-enabled the button — a second tap started a
// second full download in parallel with the first. The Songs page's
// data-source panel likewise stayed hidden until a restart because the
// store's own instance was warmed exactly once.
const isDownloading = ref(false);
const downloadProgress = ref<DownloadProgress>({
  current: 0,
  total: 0,
  percentage: 0,
  isComplete: false,
});
const hasOfflineContent = ref(false);
const offlineContentInfo = ref<{
  count: number;
  pieceCount: number;
  lastUpdated: string;
} | null>(null);
// False while the offline-meta record says the asset phase never finished —
// see `OfflineMeta.assetsComplete`.
const isOfflineContentComplete = ref(true);

// Asset precaching state (images and audio)
const isPrecachingAssets = ref(false);
const assetPrecacheProgress = ref<AssetPrecacheProgress>({
  current: 0,
  total: 0,
  percentage: 0,
});
// True when the last run could not store what it downloaded. The song text
// lives in a different store written earlier, so without this the UI reports
// a successful download and the missing sheet music is only discovered in the
// service, offline, at the moment it is needed.
const assetPrecacheFailed = ref(false);

export const useOfflineDownload = () => {

  // Check if offline content exists
  const checkOfflineContent = async () => {
    try {
      if (typeof window === "undefined") return;

      const meta = (await dbManager.get(META_STORE, "offline-meta")) as OfflineMeta | undefined;
      if (meta) {
        hasOfflineContent.value = true;
        offlineContentInfo.value = {
          count: meta.count || 0,
          pieceCount: meta.pieceCount || 0,
          lastUpdated: meta.lastUpdated || "Unknown",
        };
        isOfflineContentComplete.value = meta.assetsComplete !== false;
      } else {
        hasOfflineContent.value = false;
        offlineContentInfo.value = null;
        isOfflineContentComplete.value = true;
      }
    } catch (error) {
      console.error("Error checking offline content:", error);
      hasOfflineContent.value = false;
    }
  };

  // Both reads go through the shared GraphQL transport (directusQueries.ts):
  // the pieces query is the same one the pieces store runs, and the soundfont
  // id comes from the Directus `settings` singleton. Neither requires a
  // session — the public role may read them — so they are sent anonymously
  // when there is none.
  const fetchAllPiecesFromApi = fetchFreieMusikstuecke;

  // Returns null when no soundfont is configured or the query fails: the
  // download continues without one.
  const fetchSoundfontId = async (): Promise<string | null> => {
    try {
      return await fetchSoundfontIdFromSettings();
    } catch (err) {
      console.warn("Failed to fetch soundfont id for offline precache:", err);
      return null;
    }
  };

  // Get offline content
  const getOfflineContent = async (): Promise<OfflineContent | null> => {
    try {
      if (typeof window === "undefined") return null;

      const songs = (await dbManager.getAllFromStore(SONGS_STORE)) as Gesangbuchlied[];
      const pieces = (await dbManager.getAllFromStore(PIECES_STORE)) as FreiesMusikstueck[];
      const meta = (await dbManager.get(META_STORE, "offline-meta")) as OfflineMeta | undefined;

      if (songs && meta) {
        return {
          songs,
          pieces: pieces ?? [],
          lastUpdated: meta.lastUpdated || "Unknown",
          version: meta.version,
        };
      }

      return null;
    } catch (error) {
      console.error("Error getting offline content:", error);
      return null;
    }
  };

  // Store offline content
  const storeOfflineContent = async (content: OfflineContent) => {
    try {
      if (typeof window === "undefined") return;

      // Store all songs individually for better performance
      for (const song of content.songs) {
        await dbManager.put(SONGS_STORE, song);
      }

      // Store all pieces individually as well
      for (const piece of content.pieces) {
        await dbManager.put(PIECES_STORE, piece);
      }

      // Drop rows the server no longer returns. Assets are already pruned at
      // the end of precacheAssets; letting songs and pieces accumulate meant a
      // withdrawn hymn stayed in the offline search and still opened, with the
      // sheet music and MIDI that the same run had just deleted.
      //
      // Runs after the puts, so a download that failed partway cannot empty the
      // hymnal — and is skipped entirely when the incoming set is empty, since
      // an empty result is far likelier to be a filter or transport failure
      // than a collection that really shrank to nothing. precacheAssets guards
      // itself the same way.
      if (content.songs.length > 0) {
        const keep = new Set(content.songs.map((song) => song.id));
        const stored = (await dbManager.getAllFromStore(SONGS_STORE)) as Gesangbuchlied[];
        for (const song of stored) {
          if (!keep.has(song.id)) await dbManager.delete(SONGS_STORE, song.id);
        }
      }
      if (content.pieces.length > 0) {
        const keep = new Set(content.pieces.map((piece) => piece.id));
        const stored = (await dbManager.getAllFromStore(PIECES_STORE)) as FreiesMusikstueck[];
        for (const piece of stored) {
          if (!keep.has(piece.id)) await dbManager.delete(PIECES_STORE, piece.id);
        }
      }

      // Store metadata. `assetsComplete` flips to true only once the asset
      // phase that follows has written everything — see `markAssetsComplete`.
      const meta: OfflineMeta = {
        count: content.songs.length,
        pieceCount: content.pieces.length,
        lastUpdated: content.lastUpdated,
        version: content.version,
        assetsComplete: false,
      };

      await dbManager.put(META_STORE, meta, "offline-meta");

      offlineContentAvailableCache = true;
      isOfflineContentComplete.value = false;
      hasOfflineContent.value = true;
      offlineContentInfo.value = {
        count: content.songs.length,
        pieceCount: content.pieces.length,
        lastUpdated: content.lastUpdated,
      };
    } catch (error) {
      console.error("Error storing offline content:", error);
      throw new Error("Failed to store offline content. Your device may be out of storage space.");
    }
  };

  // Flip the offline-meta record to "assets complete" after a clean precache.
  // A failure here leaves the record at `assetsComplete: false`, which reads
  // as an incomplete download — the honest state, since we cannot tell.
  const markAssetsComplete = async () => {
    try {
      const meta = (await dbManager.get(META_STORE, "offline-meta")) as OfflineMeta | undefined;
      if (!meta) return;
      await dbManager.put(META_STORE, { ...meta, assetsComplete: true }, "offline-meta");
      isOfflineContentComplete.value = true;
    } catch (error) {
      console.error("Could not mark the offline download as complete:", error);
    }
  };

  // Precache every Directus asset referenced by the downloaded songs/pieces.
  // Each asset is fetched once, converted to a Blob, and stored in the IDB
  // `assets` store. Consumers read from IDB via `useOfflineAsset(id)` (for
  // <img>/<audio> URLs) or `fetchAssetByUrl(url)` (for fetch-based loaders).
  //
  // Stale assets (in IDB but no longer referenced) are pruned at the end so
  // repeated downloads don't grow the store unboundedly.
  const precacheAssets = async (
    songs: Gesangbuchlied[],
    pieces: FreiesMusikstueck[] = [],
  ) => {
    try {
      if (typeof window === "undefined") return;
      // Same guard `storeOfflineContent` applies. An empty result is a symptom
      // (a permission filter, a malformed 200), not a hymnal with no songs —
      // and the prune at the end of this run would otherwise delete every
      // cached notation image, MusicXML, MIDI and recording, because the
      // soundfont alone keeps the desired set from being empty.
      if (songs.length === 0 && pieces.length === 0) return;

      isPrecachingAssets.value = true;
      assetPrecacheFailed.value = false;
      const directusUrl = import.meta.env.VITE_PUBLIC_DIRECTUS_URL;

      if (!directusUrl) {
        console.warn("Directus URL not configured, skipping asset precaching");
        return;
      }

      // Collect (id → file metadata) so we can dedupe by id and keep the
      // Directus type for later (helpful when picking blob MIME types).
      const desired = new Map<string, { id: string; type?: string }>();

      const note = (id?: string | null, type?: string | null) => {
        if (!id) return;
        if (!desired.has(id)) desired.set(id, { id, type: type ?? undefined });
      };

      for (const song of songs) {
        // Files in melodieId.noten (sheet music PDFs, PNGs, MP3 etc.)
        if (song.melodieId?.noten && Array.isArray(song.melodieId.noten)) {
          for (const n of song.melodieId.noten) {
            note(n?.directus_files_id?.id, n?.directus_files_id?.type);
          }
        }

        // Files in gesangbuchlied_satz_mit_melodie_und_text. The song query
        // does not select this field and the member roles may not read it, so
        // it is absent from the generated type and never set in practice;
        // kept so an older cached song shape is still handled.
        const satz = (
          song as Gesangbuchlied & {
            gesangbuchlied_satz_mit_melodie_und_text?: Array<{
              directus_files_id?: { id?: string; type?: string } | null;
            } | null> | null;
          }
        ).gesangbuchlied_satz_mit_melodie_und_text;
        if (satz && Array.isArray(satz)) {
          for (const f of satz) {
            note(f?.directus_files_id?.id, f?.directus_files_id?.type);
          }
        }

        // MIDI trio — fields not yet in codegen output, read via cast.
        const s = song as Gesangbuchlied & {
          midi_intro?: { id?: string; type?: string } | null;
          midi_main?: { id?: string; type?: string } | null;
          midi_outro?: { id?: string; type?: string } | null;
        };
        for (const midi of [s.midi_intro, s.midi_main, s.midi_outro]) {
          note(midi?.id, midi?.type);
        }
      }

      // Piece MIDI files (Vor-/Nachspiele).
      for (const piece of pieces) {
        note(piece.midi_file?.id, piece.midi_file?.type);
      }

      // Soundfont — referenced from `settings.soundfont`, fetched once here so
      // the browser synth has its bank available offline too. Persist the id so
      // the synth can locate the cached blob offline (settings is unreachable
      // without network).
      const sfId = await fetchSoundfontId();
      if (sfId) {
        note(sfId);
        setCachedSoundfontId(sfId);
      }

      const desiredList = Array.from(desired.values());
      const totalAssets = desiredList.length;

      if (totalAssets === 0) {
        return;
      }

      // What the store already holds, read once. It answers both questions this
      // run has of it: which assets can be skipped ("Inhalte aktualisieren"
      // otherwise re-transfers the whole media library over a phone tethered in
      // a parish hall), and which rows are no longer referenced and should be
      // pruned at the end. A failed read degrades to "the cache is empty",
      // which costs bandwidth but never correctness.
      let existing: OfflineAsset[] = [];
      try {
        existing = (await dbManager.getAllFromStore(ASSETS_STORE)) as OfflineAsset[];
      } catch (err) {
        console.warn("Could not read the cached assets, refetching all of them:", err);
      }
      const have = new Set(existing.map((row) => row.id));
      const toFetch = desiredList.filter(({ id }) => !have.has(id));
      const alreadyCached = totalAssets - toFetch.length;

      // Progress spans the full desired set, not just the missing ones, so the
      // bar reads as "how much of the hymnal is on this device".
      assetPrecacheProgress.value = {
        current: alreadyCached,
        total: totalAssets,
        percentage: Math.round((alreadyCached / totalAssets) * 100),
        currentAsset: "Starting asset precaching...",
      };

      // Writes that were rejected — quota exceeded, an evicted database, Safari
      // private mode. Counted separately from dropped downloads because a run
      // that stored nothing must not end up claiming it cached the hymnal.
      let failedWrites = 0;

      // Fetch in batches so the browser/Directus aren't slammed with a wave.
      const batchSize = 5;
      for (let i = 0; i < toFetch.length; i += batchSize) {
        const batch = toFetch.slice(i, i + batchSize);

        await Promise.allSettled(
          batch.map(async ({ id, type }) => {
            const assetUrl = `${directusUrl}/assets/${id}`;
            try {
              assetPrecacheProgress.value.currentAsset = `Precaching asset ${
                assetPrecacheProgress.value.current + 1
              }/${totalAssets}`;

              const response = await fetchAsset(assetUrl);
              if (!response.ok) {
                console.warn(`Failed to precache asset ${id}: HTTP ${response.status}`);
                return;
              }
              const blob = await response.blob();

              // The write gets its own catch: storage failing is a different
              // thing from a download failing, and the outer one exists to
              // tolerate the latter.
              try {
                await dbManager.put(ASSETS_STORE, {
                  id,
                  type,
                  blob,
                  size: blob.size,
                } satisfies OfflineAsset);
              } catch (error) {
                failedWrites++;
                console.warn(`Failed to store asset ${id}:`, error);
              }
            } catch (error) {
              console.warn(`Error precaching asset ${id}:`, error);
            } finally {
              assetPrecacheProgress.value.current++;
              assetPrecacheProgress.value.percentage = Math.round(
                (assetPrecacheProgress.value.current / totalAssets) * 100,
              );
            }
          }),
        );

        if (i + batchSize < toFetch.length) {
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      }

      // Prune stale entries — anything in IDB that's no longer referenced by
      // a song or piece is dead weight. The snapshot above is reused: every row
      // written by this run is desired by construction.
      try {
        for (const row of existing) {
          if (!desired.has(row.id)) {
            await dbManager.delete(ASSETS_STORE, row.id);
          }
        }
      } catch (err) {
        console.warn("Asset pruning failed:", err);
      }

      if (failedWrites > 0) {
        assetPrecacheFailed.value = true;
        assetPrecacheProgress.value.currentAsset = `Precaching incomplete — ${failedWrites}/${totalAssets} assets could not be stored`;
        console.warn(`${failedWrites}/${totalAssets} assets could not be stored in IndexedDB`);
        return;
      }

      assetPrecacheProgress.value.currentAsset = `Completed precaching ${totalAssets} assets`;
    } catch (error) {
      console.error("Error precaching assets:", error);
      assetPrecacheFailed.value = true;
      assetPrecacheProgress.value.currentAsset = "Asset precaching failed";
    } finally {
      isPrecachingAssets.value = false;
    }
  };

  // Download all content for offline usage
  const downloadAllContent = async () => {
    if (isDownloading.value) return;

    try {
      isDownloading.value = true;
      downloadProgress.value = {
        current: 0,
        total: 0,
        percentage: 0,
        currentItem: "Initializing...",
        isComplete: false,
      };

      // Ask the browser to promote storage to "persistent" — without this,
      // iOS Safari (and Chrome under heavy disk pressure) may evict the IDB
      // contents after a period of inactivity. Idempotent and silent on
      // browsers that don't support the API.
      if (navigator.storage?.persist) {
        try {
          await navigator.storage.persist();
        } catch (err) {
          console.warn("Failed to request persistent storage:", err);
        }
      }

      const { queryGesangbuchlied } = useGesangbuchlied();

      // First, get the total count
      downloadProgress.value.currentItem = "Fetching song list...";

      // Fetch all songs in batches to avoid overwhelming the API
      const batchSize = 100;
      let allSongs: Gesangbuchlied[] = [];
      let offset = 0;
      let hasMore = true;

      // Get total count first (rough estimate)
      await queryGesangbuchlied({
        limit: 1,
        offset: 0,
        filter: {
          bewertungKleinerKreis: { rangfolge: { _eq: 5 } },
        },
      });

      // Now fetch all songs in batches
      while (hasMore) {
        downloadProgress.value.currentItem = `Downloading songs ${
          offset + 1
        } to ${offset + batchSize}...`;

        const batch = await queryGesangbuchlied({
          limit: batchSize,
          offset,
          filter: {
            bewertungKleinerKreis: { rangfolge: { _eq: 5 } },
          },
        });

        if (batch.length === 0) {
          hasMore = false;
        } else {
          allSongs = [...allSongs, ...batch];
          offset += batchSize;

          // Update progress
          downloadProgress.value.current = allSongs.length;
          downloadProgress.value.total =
            allSongs.length + (batch.length === batchSize ? batchSize : 0);
          downloadProgress.value.percentage = Math.round(
            (allSongs.length / downloadProgress.value.total) * 100,
          );

          // If we got less than the batch size, we're done
          if (batch.length < batchSize) {
            hasMore = false;
          }

          // Small delay to prevent overwhelming the API
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      }

      // Pieces (freie_musikstuecke). Small collection — fetched in one shot.
      downloadProgress.value.currentItem = "Downloading pieces...";
      let allPieces: FreiesMusikstueck[] = [];
      try {
        allPieces = await fetchAllPiecesFromApi();
      } catch (err) {
        // Pieces failing shouldn't block the songs download — log and continue.
        console.warn("Failed to fetch pieces for offline use:", err);
      }

      // Update final progress
      downloadProgress.value.total = allSongs.length;
      downloadProgress.value.current = allSongs.length;
      downloadProgress.value.percentage = 100;
      downloadProgress.value.currentItem = "Saving to device...";

      // Store the content
      const offlineContent: OfflineContent = {
        songs: allSongs,
        pieces: allPieces,
        lastUpdated: new Date().toISOString(),
        version: "1.0",
      };

      await storeOfflineContent(offlineContent);

      // Start asset precaching after content is downloaded. The assets are the
      // bulk of the transfer, so `isComplete` stays false until they are in:
      // flipping it here would tell anything bound to it that the download had
      // finished while hundreds of MB were still on the wire.
      downloadProgress.value.currentItem = "Starting asset precaching...";
      await precacheAssets(allSongs, allPieces);
      if (!assetPrecacheFailed.value) await markAssetsComplete();

      // Final completion message
      downloadProgress.value.isComplete = true;
      downloadProgress.value.currentItem = `Download complete! ${allSongs.length} songs, ${allPieces.length} pieces and assets cached.`;

      return allSongs.length;
    } catch (error) {
      console.error("Error downloading content:", error);
      downloadProgress.value.currentItem = "Download failed";
      throw error;
    } finally {
      isDownloading.value = false;
    }
  };

  // Clear offline content
  const clearOfflineContent = async () => {
    try {
      if (typeof window === "undefined") return;

      await dbManager.clear(SONGS_STORE);
      await dbManager.clear(PIECES_STORE);
      await dbManager.clear(ASSETS_STORE);
      await dbManager.delete(META_STORE, "offline-meta");

      offlineContentAvailableCache = false;
      setCachedSoundfontId(null);
      hasOfflineContent.value = false;
      offlineContentInfo.value = null;
      isOfflineContentComplete.value = true;
    } catch (error) {
      console.error("Error clearing offline content:", error);
    }
  };

  // Get offline songs (for use when offline)
  const getOfflineSongs = async (
    searchQuery?: string,
    limit?: number,
  ): Promise<Gesangbuchlied[]> => {
    try {
      const songs = (await dbManager.getAllFromStore(SONGS_STORE)) as Gesangbuchlied[];
      if (!songs) return [];

      let filteredSongs = songs;

      // Apply search filter if provided
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredSongs = songs.filter(
          (song) =>
            song.titel?.toLowerCase().includes(query) ||
            song.textId?.strophenEinzeln?.some((strophe: unknown) => {
              if (strophe && typeof strophe === "object" && "strophe" in strophe) {
                const stropheText = (strophe as { strophe?: string }).strophe;
                return stropheText?.toLowerCase().includes(query);
              }
              return false;
            }),
        );
      }

      // Apply limit if provided
      if (limit) {
        filteredSongs = filteredSongs.slice(0, limit);
      }

      return filteredSongs;
    } catch (error) {
      console.error("Error getting offline songs:", error);
      return [];
    }
  };

  // Get a single song by ID from IndexedDB
  const getOfflineSongById = async (id: string | number): Promise<Gesangbuchlied | null> => {
    try {
      const song = (await dbManager.get(SONGS_STORE, id.toString())) as Gesangbuchlied | undefined;
      return song || null;
    } catch (error) {
      console.error("Error getting offline song by ID:", error);
      return null;
    }
  };

  // Get all pieces (freie_musikstuecke) from IndexedDB for offline use.
  const getOfflinePieces = async (): Promise<FreiesMusikstueck[]> => {
    try {
      const pieces = (await dbManager.getAllFromStore(PIECES_STORE)) as FreiesMusikstueck[];
      return pieces ?? [];
    } catch (error) {
      console.error("Error getting offline pieces:", error);
      return [];
    }
  };

  const getOfflinePieceById = async (id: string): Promise<FreiesMusikstueck | null> => {
    try {
      const piece = (await dbManager.get(PIECES_STORE, id)) as FreiesMusikstueck | undefined;
      return piece || null;
    } catch (error) {
      console.error("Error getting offline piece by ID:", error);
      return null;
    }
  };

  // Get storage usage info — the size of the *hymnal*: the stored songs and
  // pieces plus the bytes of their asset blobs.
  //
  // `navigator.storage.estimate().usage` is deliberately not used here. It
  // reports what the whole origin occupies — the service worker's precached app
  // shell, every Cache Storage entry, localStorage, any other database — so it
  // reads as the download's footprint under a label that says IndexedDB, and it
  // does not drop to zero after clearing offline content. StorageInformation.vue
  // calls estimate() itself for the quota tiles, where that number belongs.
  //
  // Reading the asset rows does not read their bytes: IndexedDB hands back a
  // Blob referencing its backing store, and `size` is metadata.
  const getStorageInfo = async () => {
    try {
      if (typeof window === "undefined") return null;

      const songs = (await dbManager.getAllFromStore(SONGS_STORE)) as Gesangbuchlied[];
      const pieces = (await dbManager.getAllFromStore(PIECES_STORE)) as FreiesMusikstueck[];
      const assets = (await dbManager.getAllFromStore(ASSETS_STORE)) as OfflineAsset[];

      const sizeInBytes =
        JSON.stringify(songs).length +
        JSON.stringify(pieces).length +
        assets.reduce((total, row) => total + assetByteSize(row), 0);
      const sizeInMB = (sizeInBytes / (1024 * 1024)).toFixed(2);

      return {
        sizeInBytes,
        sizeInMB,
        itemCount: songs.length,
        pieceCount: pieces.length,
        assetCount: assets.length,
      };
    } catch (error) {
      console.error("Error getting storage info:", error);
      return null;
    }
  };

  // Initialize on mount
  if (typeof window !== "undefined") {
    onMounted(async () => {
      await dbManager.init();
      await checkOfflineContent();
    });
  }

  return {
    // State
    isDownloading: readonly(isDownloading),
    downloadProgress: readonly(downloadProgress),
    hasOfflineContent: readonly(hasOfflineContent),
    offlineContentInfo: readonly(offlineContentInfo),
    isOfflineContentComplete: readonly(isOfflineContentComplete),
    isPrecachingAssets: readonly(isPrecachingAssets),
    assetPrecacheProgress: readonly(assetPrecacheProgress),
    assetPrecacheFailed: readonly(assetPrecacheFailed),

    // Actions
    downloadAllContent,
    clearOfflineContent,
    checkOfflineContent,
    getOfflineSongs,
    getOfflineSongById,
    getOfflinePieces,
    getOfflinePieceById,
    getOfflineContent,
    getStorageInfo,
    precacheAssets,
  };
};
