<script lang="ts">
  // Prüfungstermin: ohne Termin Empfehlung zur Vorbereitungszeit und Links zum Fernmeldebüro,
  // mit Termin ein Lernpensum bis zum Prüfungstag.
  import { einheitenFuer } from '../inhalt';
  import { FB_ANMELDUNG, FB_TERMINE, fragenAnzahl, geschafftLink, SPENDEN_AKTIV, SPENDEN_URL, ZIELE, type Ziel } from '../katalog';
  import { tag } from '../lernen';
  import { empfohleneWochen, lernplan, passendesTagesziel } from '../plan';
  import { fortschritt } from '../fortschritt.svelte';
  import { settings, TAGESZIELE } from '../settings.svelte';

  /** neue Fragen je Lernrunde (wie in Lernen.svelte) */
  const NEU_JE_RUNDE = 10;

  const heute = tag(new Date());
  let aendern = $state(false);
  let eingabe = $state(settings.termin || '');

  const klasse = $derived(ZIELE[settings.ziel].titel);
  const wochen = $derived(empfohleneWochen(fragenAnzahl(settings.ziel)));
  const plan = $derived(settings.termin ? lernplan(einheitenFuer(settings.ziel).map((e) => e.id), fortschritt.stand, heute, settings.termin) : null);
  const runden = $derived(plan ? Math.max(1, Math.ceil(plan.neuProTag / NEU_JE_RUNDE)) : 1);
  const vorschlag = $derived(plan ? passendesTagesziel(plan.neuProTag, TAGESZIELE) : settings.tagesziel);
  const ALLE: Ziel[] = ['4', '3', '3to4'];

  const lang = (t: string) => { const [j, m, d] = t.split('-').map(Number); return new Date(j, m - 1, d).toLocaleDateString('de-AT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); };
  const kurz = (t: string) => t.split('-').reverse().join('.');

  function speichern(e: Event) {
    e.preventDefault();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eingabe)) return;
    settings.termin = eingabe;
    aendern = false;
  }

  function loeschen() {
    settings.termin = '';
    eingabe = '';
    aendern = false;
  }
</script>

<section class="card termin">
  <h2>Dein Prüfungstermin</h2>

  {#if plan && !aendern}
    <p class="datum"><strong>{lang(settings.termin)}</strong>
      {#if plan.tage > 1}<span class="hint"> · noch {plan.tage} Tage</span>{:else if plan.tage === 1}<span class="hint"> · morgen!</span>{/if}</p>

    {#if plan.status === 'gut'}
      <p>Gut machbar: Lerne bis {kurz(plan.neueBis)} täglich etwa <strong>{plan.neuProTag} neue Fragen</strong> – eine
        Lernrunde am Tag reicht. Danach nur noch wiederholen und Prüfungssimulationen machen.</p>
    {:else if plan.status === 'knapp'}
      <p>Knapp, aber machbar: täglich etwa <strong>{plan.neuProTag} neue Fragen</strong>, also {runden} Lernrunden am Tag.
        Ab {kurz(plan.neueBis)} nur noch wiederholen und Prüfungssimulationen machen.</p>
    {:else if plan.status === 'eng'}
      <p class="note warn">Sehr eng: Für {plan.neu} neue Fragen wären es {plan.neuProTag} am Tag. Lerne so viel du schaffst,
        zuerst die Gebiete, in denen du dich am wenigsten auskennst. Wenn möglich, wähle einen späteren
        <a href={FB_TERMINE} rel="noopener">Termin</a> – für {klasse} sind etwa {wochen} Wochen gut.</p>
    {:else if plan.status === 'fertig'}
      <p>Alle Fragen hast du schon einmal gelernt.{#if plan.offen} {plan.offen} sitzen noch nicht sicher –{/if} mach täglich die
        fälligen Wiederholungen und ab und zu eine Prüfungssimulation.</p>
    {:else if plan.status === 'heute'}
      <p class="note">Heute ist Prüfungstag – viel Erfolg! Nichts Neues mehr lernen, lieber in Ruhe ankommen.</p>
    {:else}
      {#if fortschritt.bestanden[settings.ziel]}
        <p class="note">Gratuliere zur bestandenen Prüfung – dein Rang ist jetzt <strong>QRV</strong>! Ich freue mich über
          eine <a href={geschafftLink(klasse)}>kurze Mail</a>. 73, Peter (OE2PDR)</p>
      {:else}
      <p>Wie ist es gelaufen?</p>
      <div class="knoepfe">
        <button class="primary" onclick={() => (fortschritt.bestanden[settings.ziel] = tag(new Date()))}>Bestanden!</button>
        <button onclick={() => (aendern = true)}>Neuen Termin eintragen</button>
      </div>
      <p class="hint">Nicht geschafft? Kein Drama – eine Wiederholungsprüfung ist nach drei Monaten möglich. Dein
        Lernstand bleibt erhalten.</p>
      {/if}
      {#if SPENDEN_AKTIV}
        <p class="hint">Hat dir der Trainer geholfen? <a href={SPENDEN_URL} rel="noopener">Unterstütze das Projekt über GitHub Sponsors</a>.</p>
      {/if}
    {/if}

    {#if plan.tage > 0 && plan.status !== 'fertig' && vorschlag !== settings.tagesziel}
      <p class="hint">Dein Tagesziel ist {settings.tagesziel} Fragen; für dieses Pensum passen etwa {vorschlag}
        (neue Fragen und Wiederholungen).
        <button class="klein" onclick={() => (settings.tagesziel = vorschlag)}>Tagesziel auf {vorschlag} setzen</button></p>
    {/if}

    {#if plan.status !== 'vorbei'}
      <div class="knoepfe">
        <button class="leise" onclick={() => { eingabe = settings.termin; aendern = true; }}>Termin ändern</button>
        <button class="leise" onclick={loeschen}>Termin löschen</button>
      </div>
    {/if}
  {:else}
    {#if !aendern}
      <p>Plane für <strong>{klasse}</strong> etwa <strong>{wochen} Wochen</strong> Vorbereitung ein – mit einer Lernrunde am
        Tag.</p>
      <p class="hint">{#each ALLE as z, n (z)}{ZIELE[z].titel}: {empfohleneWochen(fragenAnzahl(z))} Wochen{n < ALLE.length - 1 ? ' · ' : ''}{/each}</p>
    {/if}
    <form class="eingabe" onsubmit={speichern}>
      <label>
        <span class="label">Prüfungstag</span>
        <input type="date" min={heute} bind:value={eingabe} required />
      </label>
      <button class="primary" type="submit" disabled={!eingabe}>Termin speichern</button>
      {#if aendern}<button type="button" onclick={() => (aendern = false)}>Abbrechen</button>{/if}
    </form>
    {#if !settings.termin}
      <p class="hint">Noch keinen Termin? Die <a href={FB_TERMINE} rel="noopener">aktuellen Prüfungstermine</a> und die
        <a href={FB_ANMELDUNG} rel="noopener">Anmeldung zur Amateurfunkprüfung</a> findest du beim Fernmeldebüro. Vormerken
        kann man sich erst, wenn die Unterlagen eingereicht sind – spätestens 14 Werktage vor dem Termin.</p>
    {/if}
  {/if}

  {#if plan?.status !== 'vorbei'}
    <p class="hint freude">Prüfung geschafft? Ich freue mich über eine <a href={geschafftLink(klasse)}>kurze Mail</a>! – Peter, OE2PDR</p>
  {/if}
</section>

<style>
  .termin p { margin: 0 0 0.7rem; }
  .datum { font-size: 1.05rem; }
  .knoepfe { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.7rem; }
  .eingabe { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: end; margin-bottom: 0.8rem; }
  .eingabe label { display: grid; gap: 0.3rem; }
  .eingabe input { font: inherit; font-size: 16px; min-height: 44px; padding: 0.3em 0.6em; border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg); color: var(--text); }
  .klein { min-height: 36px; padding: 0.2em 0.7em; font-size: 0.85rem; margin-top: 0.3rem; display: block; }
  .leise { color: var(--muted); }
  .warn { border-left-color: var(--bad); }
  .freude { border-top: 1px solid var(--border); padding-top: 0.7rem; margin: 0.4rem 0 0 !important; }
</style>
