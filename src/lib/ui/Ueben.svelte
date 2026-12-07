<script lang="ts">
  // Abwechslung zu den Lernkarten: Schnellquiz aus den Karten und Minispiele
  import { abkuerzungsSpiel, bandSpiel, buchstabierSpiel, dezibelSpiel, kartenQuiz, landeskennerSpiel, type Generator } from '../quiz';
  import { fragenDerKarte, kartenFuerZiel } from '../inhalt';
  import { fortschritt } from '../fortschritt.svelte';
  import { settings } from '../settings.svelte';

  let { starte }: { starte: (s: { id: string; titel: string; generator: Generator }) => void } = $props();

  const spiele = $derived([
    { id: 'quiz', titel: 'Schnellquiz', text: 'Begriffe und Fragen aus deinen Lernkarten zuordnen',
      generator: kartenQuiz(kartenFuerZiel(settings.ziel), (k) => fragenDerKarte(k, settings.ziel)[0]) },
    { id: 'buchstabieren', titel: 'Buchstabieren', text: 'Alfa, Bravo, Charlie … und Rufzeichen', generator: buchstabierSpiel },
    { id: 'abkuerzungen', titel: 'Q-Gruppen und Abkürzungen', text: 'QSY, QTH, 73 …', generator: abkuerzungsSpiel },
    { id: 'landeskenner', titel: 'Landeskenner', text: 'DL, HB9, OK … woher kommt die Station?', generator: landeskennerSpiel },
    { id: `baender-${settings.ziel === '3' ? '3' : '4'}`, titel: 'Bandgrenzen', text: `Darfst du hier mit Klasse ${settings.ziel === '3' ? '3' : '4'} senden?`, generator: bandSpiel(settings.ziel) },
    { id: 'dezibel', titel: 'Dezibel und ERP', text: '3 dB = ×2 und Strahlungsleistung rechnen', generator: dezibelSpiel },
  ]);
</script>

<section class="card">
  <h2>Üben und spielen</h2>
  <p class="hint">Zur Abwechslung: je 10 kurze Aufgaben. Das ersetzt nicht das Lernen mit den Karten, festigt aber den Stoff.</p>
  <div class="liste">
    {#each spiele as s (s.id)}
      <button class="spiel" onclick={() => starte(s)}>
        <strong>{s.titel}</strong>
        <span>{s.text}</span>
        {#if fortschritt.spiele[s.id]}<span class="best">Bestwert {fortschritt.spiele[s.id]}/10</span>{/if}
      </button>
    {/each}
  </div>
</section>

<style>
  .liste { display: grid; gap: 0.5rem; }
  .spiel { display: grid; gap: 0.15rem; text-align: left; padding: 0.7em 0.9em; min-height: 56px; }
  .spiel strong { color: var(--text); }
  .spiel span { color: var(--muted); font-size: 0.85em; }
  .spiel .best { color: var(--accent); }
  @media (min-width: 620px) { .liste { grid-template-columns: 1fr 1fr; } }
</style>
