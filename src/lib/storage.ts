// Alles, was die App sich merkt, liegt nur im Browser dieses Geräts (localStorage). Es gibt keinen Server.
// Jeder Bereich hat einen eigenen Schlüssel mit Versionsnummer, damit spätere Formatänderungen sauber migriert
// werden können. Alle Schlüssel beginnen mit PREFIX – so lässt sich „Alles löschen“ und der Export vollständig machen.
export const PREFIX = 'afu.';

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback; // Speicher gesperrt (privater Modus) oder kaputter Inhalt
  }
}

export function save(key: string, value: unknown): void {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* dann nur für diese Sitzung */ }
}

/** Alle Daten des Trainers auf diesem Gerät löschen. */
export function clearAll(): void {
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith(PREFIX)) localStorage.removeItem(k);
  } catch { /* nichts zu tun */ }
}
