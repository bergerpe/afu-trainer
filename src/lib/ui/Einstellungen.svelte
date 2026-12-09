<script lang="ts">
  import ZielWahl from './ZielWahl.svelte';
  import { settings, TAGESZIELE, type Theme } from '../settings.svelte';
  import { clearAll } from '../storage';
  import { leseSicherung, sicherung, uebernehme } from '../fortschritt.svelte';
  import { exportDaten, freischalten, rueckmeldung } from '../rueckmeldung.svelte';
  import { einheit } from '../inhalt';
  import { fragenFuer, FRAGEN } from '../fragen';
  import { geschafftLink, KONTAKT, SPENDEN_AKTIV, SPENDEN_URL, ZIELE } from '../katalog';

  // Versteckter Durchsicht-Modus: Tippen auf die Versionszeile öffnet das Kennwortfeld
  let kennwortOffen = $state(false);
  let kennwort = $state('');
  let kennwortFalsch = $state(false);
  let rmMeldung = $state('');
  const anzahl = $derived(Object.keys(rueckmeldung.eintraege).length);
  const mitKommentar = $derived(Object.values(rueckmeldung.eintraege).filter((e) => e.kommentar.trim()).length);
  const katalogAnzahl = $derived(fragenFuer(settings.ziel).length);

  function pruefeKennwort(e: Event) {
    e.preventDefault();
    if (freischalten(kennwort)) {
      kennwortOffen = false;
      kennwort = '';
      kennwortFalsch = false;
      rmMeldung = 'Durchsicht-Modus ist eingeschaltet.';
    } else kennwortFalsch = true;
  }

  function rmDatei() {
    const daten = exportDaten(rueckmeldung, __APP_VERSION__, (id) => FRAGEN.find((f) => f.id === id)?.frage ?? einheit(id)?.frage.frage ?? '', FRAGEN.map((f) => f.id));
    const name = `afu-trainer-rueckmeldung-${(daten.tester || 'tester').replace(/[^\w-]+/g, '_')}-${daten.erstellt.slice(0, 10)}.json`;
    return { daten, name, text: JSON.stringify(daten, null, 1) };
  }

  function speichereDatei(name: string, text: string) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /** Die Datei kommt immer als Anhang. Wo das Teilen-Menü Dateien kann (Handy, Windows, macOS), hängt die Mail-App sie an.
   *  Sonst (z. B. Linux, Firefox): Datei speichern und eine Mail öffnen, an die man sie selbst anhängt –
   *  ein Mail-Link kann keine Anhänge mitgeben. */
  async function rmSenden() {
    const { daten, name, text } = rmDatei();
    const betreff = `AFU-Trainer Rückmeldungen${daten.tester ? ` von ${daten.tester}` : ''} (${daten.anzahl} Fragen)`;
    const datei = new File([text], name, { type: 'application/json' });
    if (navigator.canShare?.({ files: [datei] })) {
      try {
        await navigator.share({ files: [datei], title: betreff, text: `${betreff} – bitte an ${KONTAKT} senden.` });
        rmMeldung = `Geteilt. Bitte die Datei an ${KONTAKT} schicken, falls noch nicht geschehen.`;
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }
    speichereDatei(name, text);
    const inhalt = `Hallo Peter,\n\nim Anhang meine Rückmeldungen zum AFU-Trainer (${daten.anzahl} Fragen).\n\n[Bitte die Datei ${name} aus dem Ordner „Downloads“ anhängen.]\n\n73`;
    location.href = `mailto:${KONTAKT}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(inhalt)}`;
    rmMeldung = `Datei ${name} ist gespeichert (Downloads) und die Mail ist geöffnet – bitte die Datei dort anhängen.`;
  }

  function rmLoeschen() {
    if (!confirm(`Alle ${anzahl} Rückmeldungen auf diesem Gerät löschen? Vorher senden!`)) return;
    rueckmeldung.eintraege = {};
    rmMeldung = 'Rückmeldungen gelöscht.';
  }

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
    const rm = Object.keys(rueckmeldung.eintraege).length;
    if (!confirm(`Wirklich den gesamten Lernfortschritt und alle Einstellungen${rm ? ` sowie ${rm} Rückmeldungen` : ''} auf diesem Gerät löschen?`)) return;
    clearAll();
    location.reload();
  }
</script>

<div class="stack">
  {#if rueckmeldung.aktiv}
    <section class="card durchsicht">
      <h2>Durchsicht</h2>
      <p>Unter jeder aufgedeckten Lernkarte kannst du sie bewerten und kommentieren. Zum Durchklicken öffne im
        Fragenkatalog (Lernen) die erste Frage und blättere mit „Nächste ›“ – am Laptop auch mit den Pfeiltasten.</p>
      <p><strong>{anzahl}</strong> von {katalogAnzahl} Fragen mit Rückmeldung, davon {mitKommentar} mit Kommentar.</p>
      <label class="feld">
        <span class="label">Dein Name oder Rufzeichen</span>
        <input type="text" bind:value={rueckmeldung.tester} autocomplete="nickname" />
      </label>
      <div class="knoepfe">
        <button class="primary" onclick={rmSenden} disabled={!anzahl}>Per Mail an Peter senden</button>
        <button onclick={() => { const d = rmDatei(); speichereDatei(d.name, d.text); rmMeldung = `Datei ${d.name} gespeichert.`; }} disabled={!anzahl}>Als Datei speichern</button>
      </div>
      {#if rmMeldung}<p class="note" role="status">{rmMeldung}</p>{/if}
      <div class="knoepfe">
        <button class="leise" onclick={rmLoeschen} disabled={!anzahl}>Rückmeldungen löschen</button>
        <button class="leise" onclick={() => { rueckmeldung.aktiv = false; rmMeldung = ''; }}>Durchsicht-Modus beenden</button>
      </div>
      <p class="hint">Rückmeldungen bleiben beim Beenden gespeichert und sind beim nächsten Einschalten wieder da.</p>
    </section>
  {/if}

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
      <legend class="label">Tagesziel: Fragen je Tag</legend>
      <div class="seg vier" role="radiogroup">
        {#each TAGESZIELE as n (n)}
          <label class:aktiv={settings.tagesziel === n}>
            <input type="radio" name="tagesziel" value={n} bind:group={settings.tagesziel} />{n}
          </label>
        {/each}
      </div>
    </fieldset>
    <p class="hint">Zählt jede eingestufte Frage, auch in der Prüfungssimulation.</p>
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
      Hinweise auf Fehler nehme ich gern über die <a href="https://www.oe2pdr.org/kontakt/" rel="noopener">Kontaktseite</a> entgegen.</p>
    <p>Prüfung geschafft? Ich freue mich über eine <a href={geschafftLink(ZIELE[settings.ziel].titel)}>kurze Mail</a>!</p>
    {#if SPENDEN_AKTIV}
      <p><a class="spenden" href={SPENDEN_URL} rel="noopener">♥ Projekt unterstützen (GitHub Sponsors)</a></p>
    {/if}
    <p class="hint"><button class="geheim" onclick={() => { kennwortOffen = !kennwortOffen; kennwortFalsch = false; }}>AFU-Trainer {__APP_VERSION__}</button>
      · © 2026 Peter Berger, OE2PDR · <a href="https://oe2pdr.org" rel="noopener">oe2pdr.org</a></p>
    {#if kennwortOffen && !rueckmeldung.aktiv}
      <form class="kennwort" onsubmit={pruefeKennwort}>
        <!-- svelte-ignore a11y_autofocus -->
        <input type="password" inputmode="numeric" autocomplete="off" aria-label="Kennwort" bind:value={kennwort} autofocus />
        <button type="submit">OK</button>
        {#if kennwortFalsch}<span class="hint">Falsch.</span>{/if}
      </form>
    {/if}
    {#if !rueckmeldung.aktiv && rmMeldung}<p class="hint">{rmMeldung}</p>{/if}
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
  .durchsicht { border-color: var(--accent-line); }
  .spenden { display: inline-flex; align-items: center; min-height: 44px; padding: 0.45em 1em; border: 1px solid var(--accent-line); border-radius: var(--radius); text-decoration: none; }
  .feld { display: grid; gap: 0.3rem; margin-bottom: 0.8rem; max-width: 22rem; }
  .leise { color: var(--muted); }
  /* sieht aus wie Text: nur wer davon weiß, tippt darauf */
  .geheim { all: unset; cursor: default; }
  .geheim:focus-visible { outline: 1px dotted var(--muted); }
  .kennwort { display: flex; gap: 0.5rem; align-items: center; margin-top: 0.4rem; }
  .kennwort input { width: 7em; }
  .fehler { border-left-color: var(--bad); }
  .loeschen { margin-top: 0.8rem; color: var(--muted); }
  fieldset { border: 0; padding: 0; margin: 0; }
  legend { margin-bottom: 0.6rem; }
</style>
