<script lang="ts">
  // Prüfungssimulation: je Prüfungsgegenstand 3 zufällige Katalogfragen, selbst bewerten wie ein Prüfer.
  import Lernkarte from './Lernkarte.svelte';
  import Lernrunde from './Lernrunde.svelte';
  import { kartenFuerZiel } from '../inhalt';
  import { fragenFuer } from '../fragen';
  import { GEGENSTAENDE, gegenstaendeFuer, ZIELE, type Gegenstand } from '../katalog';
  import { bewerte, tag, type Bewertung } from '../lernen';
  import { auswerten, einschaetzung, FRAGEN_JE_GEGENSTAND, ziehePruefung, type PruefBewertung, type PruefFrage } from '../pruefung';
  import { XP } from '../spiel';
  import { fortschritt, gibXp, neueQsl, zaehleHeute } from '../fortschritt.svelte';
  import { settings } from '../settings.svelte';

  const ZEIT_JE_FRAGE = 120;
  const ALS: Record<PruefBewertung, Bewertung> = { richtig: 'gewusst', teilweise: 'teilweise', falsch: 'nicht' };
  const KURZ: Record<Gegenstand, string> = { recht: 'Recht', betrieb: 'Betrieb', technik: 'Technik' };
  const TEXT = { gut: 'gut vorbereitet', knapp: 'knapp – noch festigen', ueben: 'noch üben' } as const;

  let modus = $state<'start' | 'laeuft' | 'ergebnis' | 'wiederholen'>('start');
  let mitZeit = $state(false);
  let fragen = $state<PruefFrage[]>([]);
  let bewertungen = $state<PruefBewertung[]>([]);
  let i = $state(0);
  let aufgedeckt = $state(false);
  let rest = $state(ZEIT_JE_FRAGE);

  const karten = $derived(kartenFuerZiel(settings.ziel));
  const gegenstaende = $derived(gegenstaendeFuer(settings.ziel));
  const verlauf = $derived(fortschritt.pruefungen.filter((p) => p.ziel === settings.ziel));
  const punkte = $derived(auswerten(fragen, bewertungen));
  const wiederholen = $derived([...new Map(
    fragen.filter((_, n) => bewertungen[n] !== 'richtig').map((f) => [f.karte.id, f.karte]),
  ).values()]);

  // Uhr: läuft nur während der Frage noch zugedeckt ist
  $effect(() => {
    if (modus !== 'laeuft' || !mitZeit || aufgedeckt) return;
    const t = setInterval(() => { if (rest > 0) rest--; }, 1000);
    return () => clearInterval(t);
  });

  function starten() {
    fragen = ziehePruefung(settings.ziel, fragenFuer(settings.ziel), karten);
    bewertungen = [];
    i = 0;
    aufgedeckt = false;
    rest = ZEIT_JE_FRAGE;
    modus = 'laeuft';
    window.scrollTo({ top: 0 });
  }

  function bewerten(b: PruefBewertung) {
    const k = fragen[i].karte;
    fortschritt.stand[k.id] = bewerte(fortschritt.stand[k.id], ALS[b], tag(new Date()));
    zaehleHeute();
    gibXp(XP.einstufung);
    bewertungen.push(b);
    aufgedeckt = false;
    rest = ZEIT_JE_FRAGE;
    window.scrollTo({ top: 0 });
    if (i + 1 < fragen.length) { i++; return; }
    fortschritt.pruefungen = [{ datum: tag(new Date()), ziel: settings.ziel, punkte: $state.snapshot(punkte) }, ...fortschritt.pruefungen].slice(0, 20);
    gibXp(XP.pruefung);
    neueQsl(karten);
    modus = 'ergebnis';
  }

  const zahl = (n: number) => String(n).replace('.', ',');
  const datum = (d: string) => d.split('-').reverse().join('.');
  const uhr = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
</script>

{#if modus === 'laeuft'}
  {@const f = fragen[i]}
  <div class="runde">
    <div class="kopf">
      <span class="label">Frage {i + 1} von {fragen.length} · {GEGENSTAENDE[f.gegenstand]}</span>
      {#if mitZeit}<span class="label uhr" class:knapp={rest <= 20}>{rest ? uhr(rest) : 'Zeit um'}</span>{/if}
    </div>
    <div class="balken"><i style:width={`${(i / fragen.length) * 100}%`}></i></div>
    {#key i}
      <Lernkarte karte={f.karte} frage={f.frage} {aufgedeckt} />
    {/key}
    <div class="aktionen">
      {#if !aufgedeckt}
        <button class="primary breit" onclick={() => (aufgedeckt = true)}>Antwort aufdecken</button>
      {:else}
        <span class="label mitte">Wie würde der Prüfer deine Antwort werten?</span>
        <div class="drei">
          <button class="falsch" onclick={() => bewerten('falsch')}>Falsch</button>
          <button class="teil" onclick={() => bewerten('teilweise')}>Teil&shy;weise</button>
          <button class="richtig" onclick={() => bewerten('richtig')}>Richtig</button>
        </div>
      {/if}
    </div>
  </div>
{:else if modus === 'wiederholen'}
  <Lernrunde karten={wiederholen} fertig={() => { neueQsl(karten); modus = 'start'; window.scrollTo({ top: 0 }); }} />
{:else}
  <div class="stack">
    {#if modus === 'ergebnis'}
      <section class="card ergebnis">
        <h2>Ergebnis</h2>
        {#each gegenstaende as g (g)}
          {@const p = punkte[g] ?? 0}
          <div class="zeile">
            <span>{GEGENSTAENDE[g]}</span>
            <strong class={einschaetzung(p)}>{zahl(p)} / {FRAGEN_JE_GEGENSTAND}</strong>
            <span class="hint">{TEXT[einschaetzung(p)]}</span>
          </div>
        {/each}
        <p class="hint">Richtig zählt 1 Punkt, teilweise ½. Eine offizielle Bestehensgrenze ist nicht veröffentlicht –
          die Einschätzung ist nur ein Anhaltspunkt. +{XP.pruefung} XP für die Simulation.</p>
        {#if wiederholen.length}
          <h3>Noch einmal ansehen</h3>
          <ul class="liste">
            {#each fragen as f, n (f.frage.id)}
              {#if bewertungen[n] !== 'richtig'}<li><span class="id">{f.frage.id}</span> {f.frage.frage}</li>{/if}
            {/each}
          </ul>
          <button class="primary breit" onclick={() => { modus = 'wiederholen'; window.scrollTo({ top: 0 }); }}>
            {wiederholen.length} {wiederholen.length === 1 ? 'Karte' : 'Karten'} jetzt wiederholen</button>
        {:else}
          <p class="note">Alles richtig – stark!</p>
        {/if}
      </section>
    {/if}

    <section class="card">
      <h2>Prüfungssimulation</h2>
      <p>Wie beim Fernmeldebüro: je {FRAGEN_JE_GEGENSTAND} Fragen aus
        {gegenstaende.length === 1 ? 'dem Prüfungsgegenstand' : `den ${gegenstaende.length} Prüfungsgegenständen`}
        {gegenstaende.map((g) => GEGENSTAENDE[g]).join(', ')}, zufällig aus dem Katalog für {ZIELE[settings.ziel].titel}.</p>
      <p class="hint">Die Prüfung ist mündlich. Beantworte jede Frage laut und vollständig, decke dann auf und bewerte dich
        so streng wie ein Prüfer. Die Bewertung fließt auch in deinen Lernstand ein.</p>
      <label class="schalter"><input type="checkbox" bind:checked={mitZeit} /> Mit Uhr: 2 Minuten je Frage</label>
      <button class="primary breit" onclick={starten}>Simulation starten · {gegenstaende.length * FRAGEN_JE_GEGENSTAND} Fragen</button>
    </section>

    {#if verlauf.length}
      <section class="card">
        <h2>Bisherige Simulationen</h2>
        <table class="verlauf">
          <thead><tr><th>Datum</th>{#each gegenstaende as g (g)}<th>{KURZ[g]}</th>{/each}</tr></thead>
          <tbody>
            {#each verlauf.slice(0, 10) as p, n (n)}
              <tr><td>{datum(p.datum)}</td>
                {#each gegenstaende as g (g)}<td class={einschaetzung(p.punkte[g] ?? 0)}>{zahl(p.punkte[g] ?? 0)}</td>{/each}</tr>
            {/each}
          </tbody>
        </table>
      </section>
    {/if}
  </div>
{/if}

<style>
  .runde { display: grid; gap: 0.6rem; }
  .kopf { display: flex; justify-content: space-between; gap: 1rem; }
  .uhr { font-variant-numeric: tabular-nums; color: var(--accent); }
  .uhr.knapp { color: var(--bad); }
  .balken { height: 6px; background: var(--border); border-radius: 3px; overflow: hidden; }
  .balken i { display: block; height: 100%; background: var(--accent-line); transition: width 0.2s; }
  .aktionen {
    position: sticky; bottom: calc(var(--nav-h) + env(safe-area-inset-bottom));
    background: var(--bg); padding: 0.7rem 0 0.4rem; border-top: 1px solid var(--border); display: grid; gap: 0.4rem;
  }
  .mitte { text-align: center; }
  .breit { width: 100%; min-height: 52px; font-size: 1rem; }
  .drei { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
  .drei button { min-height: 56px; font-weight: 600; }
  .falsch { border-color: color-mix(in srgb, var(--bad) 50%, var(--border)); }
  .teil { border-color: var(--accent-line); }
  .richtig { border-color: color-mix(in srgb, var(--ok) 60%, var(--border)); color: var(--ok); }
  .ergebnis { border-color: var(--accent-line); }
  .zeile { display: grid; grid-template-columns: 1fr auto; gap: 0 1rem; padding: 0.5rem 0; border-bottom: 1px solid var(--border); }
  .zeile .hint { grid-column: 1 / -1; margin: 0; }
  .zeile strong { font-size: 1.2rem; }
  .gut { color: var(--ok); }
  .knapp { color: var(--accent); }
  .ueben { color: var(--bad); }
  h3 { font-size: 1rem; margin: 1rem 0 0.4rem; }
  .liste { margin: 0 0 1rem; padding-left: 1.1rem; display: grid; gap: 0.35rem; }
  .id { color: var(--accent); font-size: 0.85em; }
  .schalter { display: flex; align-items: center; gap: 0.6rem; min-height: 44px; margin-bottom: 0.6rem; cursor: pointer; }
  .schalter input { width: 1.2rem; height: 1.2rem; accent-color: var(--accent); }
  .verlauf { width: 100%; border-collapse: collapse; text-align: center; }
  .verlauf th { font-size: 0.8rem; letter-spacing: 0; text-transform: none; color: var(--muted); font-weight: 600; padding: 0.3rem; }
  .verlauf td { padding: 0.4rem 0.3rem; border-top: 1px solid var(--border); font-weight: 600; }
  .verlauf td:first-child, .verlauf th:first-child { text-align: left; font-weight: 400; }
</style>
