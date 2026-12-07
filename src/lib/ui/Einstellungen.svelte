<script lang="ts">
  import ZielWahl from './ZielWahl.svelte';
  import { settings, TAGESZIELE, type Theme } from '../settings.svelte';
  import { clearAll } from '../storage';
  import { leseSicherung, sicherung, uebernehme } from '../fortschritt.svelte';

  let meldung = $state<{ text: string; fehler?: boolean } | null>(null);

  function exportieren() {
    const blob = new Blob([JSON.stringify(sicherung(), null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `afu-trainer-sicherung-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    meldung = { text: 'Sicherung gespeichert. Auf dem anderen Gerät hier „Sicherung laden“ wählen.' };
  }

  async function importieren(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const datei = input.files?.[0];
    input.value = '';
    if (!datei) return;
    try {
      const s = leseSicherung(await datei.text());
      const n = Object.keys(s.stand).length;
      if (!confirm(`Sicherung vom ${s.exportiert.slice(0, 10) || 'unbekannten Datum'} mit ${n} gelernten Karten laden? Der Stand auf diesem Gerät wird ersetzt.`)) return;
      uebernehme(s);
      meldung = { text: `Sicherung geladen: ${n} Karten.` };
    } catch (err) {
      meldung = { text: (err as Error).message, fehler: true };
    }
  }

  const themes: { id: Theme; titel: string }[] = [
    { id: 'light', titel: 'Hell' },
    { id: 'dark', titel: 'Dunkel' },
    { id: 'system', titel: 'Wie das System' },
  ];

  function allesLoeschen() {
    if (!confirm('Wirklich den gesamten Lernfortschritt und alle Einstellungen auf diesem Gerät löschen?')) return;
    clearAll();
    location.reload();
  }
</script>

<div class="stack">
  <section class="card"><ZielWahl /></section>

  <section class="card">
    <fieldset>
      <legend class="label">Darstellung</legend>
      <div class="seg" role="radiogroup">
        {#each themes as t (t.id)}
          <label class:aktiv={settings.theme === t.id}>
            <input type="radio" name="theme" value={t.id} bind:group={settings.theme} />{t.titel}
          </label>
        {/each}
      </div>
    </fieldset>
  </section>

  <section class="card">
    <fieldset>
      <legend class="label">Tagesziel: Karten je Tag</legend>
      <div class="seg vier" role="radiogroup">
        {#each TAGESZIELE as n (n)}
          <label class:aktiv={settings.tagesziel === n}>
            <input type="radio" name="tagesziel" value={n} bind:group={settings.tagesziel} />{n}
          </label>
        {/each}
      </div>
    </fieldset>
    <p class="hint">Zählt jede eingestufte Karte, auch in der Prüfungssimulation.</p>
  </section>

  <section class="card">
    <h2>Deine Daten</h2>
    <p>Lernfortschritt und Einstellungen liegen <strong>nur im Browser dieses Geräts</strong>. Es gibt kein Konto und
      keinen Server, der etwas speichert; es werden keine Cookies und keine Statistikdienste verwendet.</p>
    <p>Zum Sichern oder Übertragen auf ein anderes Gerät speicherst du den Stand als Datei und lädst ihn dort wieder.</p>
    <p class="hint">Ausgeliefert wird die App über GitHub Pages; dabei verarbeitet GitHub technisch notwendige
      Verbindungsdaten wie die IP-Adresse. Details in der <a href="https://www.oe2pdr.org/datenschutz/" rel="noopener">Datenschutzerklärung</a>
      und im <a href="https://www.oe2pdr.org/impressum/" rel="noopener">Impressum</a>.</p>
    <div class="knoepfe">
      <button onclick={exportieren}>Sicherung speichern</button>
      <label class="knopf">Sicherung laden<input type="file" accept=".json,application/json" onchange={importieren} /></label>
    </div>
    {#if meldung}<p class="note" class:fehler={meldung.fehler} role="status">{meldung.text}</p>{/if}
    <button class="loeschen" onclick={allesLoeschen}>Alles auf diesem Gerät löschen</button>
  </section>

  <section class="card">
    <h2>Über den Trainer</h2>
    <p>Grundlage ist der <a href="https://www.fb.gv.at/Pruefungen/fragenkataloge.html" rel="noopener">Fragenkatalog
      Amateurfunk</a> des Fernmeldebüros. Antworten und Erklärungen sind eigene Texte, die Prüfer formulieren ihre
      Fragen frei.</p>
    <p>Die Lernkarten sind sorgfältig erstellt, aber ohne Gewähr. Karten mit dem Vermerk <em>Entwurf</em> sind noch
      nicht fachlich gegengelesen. Verbindlich sind die geltenden Rechtsvorschriften und die Prüfer des Fernmeldebüros.
      Fehler meldest du direkt über den Link unter jeder Karte.</p>
    <p class="hint">AFU-Trainer {__APP_VERSION__} · © 2026 Peter Berger, OE2PDR ·
      <a href="https://oe2pdr.org" rel="noopener">oe2pdr.org</a></p>
  </section>
</div>

<style>
  .knoepfe { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.6rem; }
  .knopf {
    display: inline-flex; align-items: center; min-height: 44px; padding: 0.45em 1em; cursor: pointer;
    border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg);
  }
  .knopf:hover { border-color: var(--accent-line); }
  .knopf:has(input:focus-visible) { outline: 2px solid var(--accent-line); outline-offset: 2px; }
  .knopf input { position: absolute; width: 1px; height: 1px; opacity: 0; }
  .fehler { border-left-color: var(--bad); }
  .loeschen { margin-top: 0.8rem; color: var(--muted); }
  fieldset { border: 0; padding: 0; margin: 0; }
  legend { margin-bottom: 0.6rem; }
  .seg { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
  .seg.vier { grid-template-columns: repeat(4, 1fr); }
  .seg label { display: flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 0.5rem; text-align: center; cursor: pointer; font-size: 0.9em; }
  .seg label + label { border-left: 1px solid var(--border); }
  .seg label.aktiv { background: var(--accent-soft); color: var(--accent); font-weight: 600; }
  .seg input { position: absolute; opacity: 0; pointer-events: none; }
  .seg label:has(input:focus-visible) { outline: 2px solid var(--accent-line); outline-offset: -2px; }
</style>
