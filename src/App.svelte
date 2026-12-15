<script lang="ts">
  import Begruessung from './lib/ui/Begruessung.svelte';
  import Lernen from './lib/ui/Lernen.svelte';
  import Pruefung from './lib/ui/Pruefung.svelte';
  import Fortschritt from './lib/ui/Fortschritt.svelte';
  import Einstellungen from './lib/ui/Einstellungen.svelte';
  import { persistSettings, settings } from './lib/settings.svelte';
  import { persistFortschritt } from './lib/fortschritt.svelte';
  import { persistRueckmeldung } from './lib/rueckmeldung.svelte';
  import { ZIELE } from './lib/katalog';
  import { update } from './lib/update.svelte';

  persistSettings();
  persistFortschritt();
  persistRueckmeldung();

  type Page = 'lernen' | 'pruefung' | 'fortschritt' | 'einstellungen';
  let page = $state<Page>('lernen');
  // Tippt man auf den Bereich, in dem man schon ist, beginnt er neu (z. B. aus einer Lernrunde zurück zur Übersicht)
  let besuch = $state(0);

  // Symbole: einfache Linien, 24×24, Farbe vom Text
  const pages: { id: Page; label: string; icon: string }[] = [
    { id: 'lernen', label: 'Lernen', icon: 'M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3zM4 16a3 3 0 0 1 3-3h11M8 8h6' },
    { id: 'pruefung', label: 'Prüfung', icon: 'M9 4h6v3H9zM7 5.5H5.5V20h13V5.5H17M8.5 12l2 2 4-4.5M8.5 17h7' },
    { id: 'fortschritt', label: 'Fortschritt', icon: 'M4 20h16M6 16v-3M10 16V9M14 16v-5M18 16V5' },
    { id: 'einstellungen', label: 'Einstellungen', icon: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7' },
  ];

  function go(p: Page) {
    page = p;
    besuch++;
    window.scrollTo({ top: 0 });
  }
</script>

<div class="shell">
  <header>
    <div class="brand">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path d="M16 9v16M10 25h12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
        <path d="M11 6.5a7 7 0 0 0 0 9M21 6.5a7 7 0 0 1 0 9" fill="none" stroke="var(--accent-line)" stroke-width="2" stroke-linecap="round" />
        <circle cx="16" cy="11" r="2.2" fill="var(--accent-line)" />
      </svg>
      <div>
        <h1>AFU-Trainer</h1>
        <span class="label">{settings.begruesst ? ZIELE[settings.ziel].titel : 'Amateurfunkprüfung'}</span>
      </div>
      <span class="alpha" title="Testversion: Inhalte und Funktionen können sich noch ändern. Fehler bitte melden.">Alpha-Test</span>
    </div>
  </header>

  {#if settings.begruesst}
    <nav aria-label="Bereiche">
      {#each pages as p (p.id)}
        <button class:active={page === p.id} aria-current={page === p.id ? 'page' : undefined} onclick={() => go(p.id)}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={p.icon} /></svg>
          <span>{p.label}</span>
        </button>
      {/each}
    </nav>
  {/if}

  <main>
    {#if update.available}
      <p class="note">Eine neue Version{update.version ? ` (${update.version})` : ''} ist verfügbar.
        <button class="primary" onclick={() => location.reload()}>Jetzt laden</button>
        <span class="hint">Dein Lernfortschritt bleibt erhalten.</span></p>
    {/if}

    {#if !settings.begruesst}
      <Begruessung />
    {:else}
      {#key besuch}
        {#if page === 'lernen'}
          <Lernen />
        {:else if page === 'pruefung'}
          <Pruefung />
        {:else if page === 'fortschritt'}
          <Fortschritt />
        {:else}
          <Einstellungen />
        {/if}
      {/key}
    {/if}
  </main>
</div>

<style>
  /* Handy zuerst: Kopf oben, Inhalt, Navigation fest am unteren Rand (im Daumenbereich) */
  .shell { min-height: 100dvh; }

  header {
    position: sticky;
    top: 0;
    z-index: 2;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    padding: 0.6rem 1rem;
    padding-top: max(0.6rem, env(safe-area-inset-top));
  }
  .brand { display: flex; gap: 0.6rem; align-items: center; }
  .brand h1 { display: block; margin: 0; font-size: 1.1rem; line-height: 1.15; letter-spacing: 0.02em; }
  .brand .label { font-size: 0.66rem; letter-spacing: 0.18em; }
  .alpha {
    margin-left: auto;
    padding: 0.2rem 0.55rem;
    border: 1px solid var(--accent);
    border-radius: 999px;
    color: var(--accent);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  main {
    width: 100%;
    max-width: 720px;
    margin: 0 auto;
    padding: 1rem;
    padding-bottom: calc(var(--nav-h) + 1.5rem + env(safe-area-inset-bottom));
  }

  nav {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background: var(--panel);
    border-top: 1px solid var(--border);
    padding-bottom: env(safe-area-inset-bottom);
  }
  nav button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.15rem;
    height: var(--nav-h);
    border: 0;
    border-top: 3px solid transparent;
    border-radius: 0;
    background: none;
    color: var(--muted);
    font-size: 0.7rem;
    padding: 0 0.2rem;
  }
  nav button svg { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  nav button.active { color: var(--accent); border-top-color: var(--accent-line); font-weight: 600; }

  /* Ab Tablet-Breite: Navigation links wie bei Anyway. Navigation und Inhalt bilden zusammen eine Spalte von
     höchstens --app-b, die in der Mitte steht; der Kopf reicht über die ganze Breite, sein Inhalt fluchtet mit der Spalte. */
  @media (min-width: 900px) {
    .shell {
      --app-b: 960px;
      display: grid;
      grid-template-columns: 1fr 220px minmax(0, calc(var(--app-b) - 220px)) 1fr;
      grid-template-rows: auto 1fr;
    }
    header { grid-column: 1 / -1; padding: 0.8rem max(1.4rem, calc((100% - var(--app-b)) / 2 + 0.9rem)); }
    nav {
      grid-column: 2;
      grid-row: 2;
      position: sticky;
      top: 4rem;
      align-self: start;
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      border: 0;
      background: none;
      padding: 1.2rem 0.9rem;
    }
    nav button {
      flex-direction: row;
      justify-content: flex-start;
      gap: 0.6rem;
      height: auto;
      min-height: 44px;
      border-top: 0;
      border-left: 3px solid transparent;
      border-radius: 0 var(--radius) var(--radius) 0;
      font-size: 0.95rem;
      padding: 0.45em 0.75em;
      color: var(--text);
    }
    nav button:hover { background: var(--panel); }
    nav button.active { border-left-color: var(--accent-line); background: var(--panel); }
    main { grid-column: 3; grid-row: 2; max-width: none; margin: 0; padding: 1.5rem; }
  }
</style>
