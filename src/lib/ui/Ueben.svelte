<script lang="ts">
  // Abwechslung zu den Lernkarten: Schnellquiz aus den Karten und Minispiele
  import { abkuerzungsSpiel, bandSpiel, buchstabierSpiel, dezibelSpiel, kartenQuiz, landeskennerSpiel, type Generator } from '../quiz';
  import type { Gebiet, Lerneinheit } from '../inhalt';
  import { KURZ } from '../katalog';
  import { fortschritt } from '../fortschritt.svelte';
  import { settings } from '../settings.svelte';

  /** einheiten/gebiet: wie oben bei „Fragen aus“ gewählt – das Schnellquiz fragt nur daraus */
  let { starte, einheiten, gebiet }: {
    starte: (s: { id: string; titel: string; generator: Generator }) => void; einheiten: Lerneinheit[]; gebiet: Gebiet;
  } = $props();

  const quizFragen = $derived([...new Set(einheiten.map((e) => e.karte))].reduce((n, k) => n + k.quiz.length, 0));

  const spiele = $derived([
    { id: 'quiz', titel: 'Schnellquiz', text: gebiet === 'alle' ? 'Kurze Wissensfragen zum ganzen Prüfungsstoff' : `Kurze Wissensfragen zu ${KURZ[gebiet]}`,
      generator: kartenQuiz(einheiten), leer: !quizFragen },
    { id: 'buchstabieren', titel: 'Buchstabieren', text: 'Buchstaben, Rufzeichen, Locator und Ortsnamen', generator: buchstabierSpiel },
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
    {#each spiele.filter((s) => !('leer' in s && s.leer)) as s (s.id)}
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
