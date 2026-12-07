<script lang="ts">
  import Platzhalter from './Platzhalter.svelte';
  import { gegenstaendeFuer } from '../katalog';
  import { settings } from '../settings.svelte';
</script>

<Platzhalter titel="Prüfungssimulation" schritt="M4">
  <p>Wie beim Fernmeldebüro: je 3 Fragen aus {gegenstaendeFuer(settings.ziel).length === 1 ? 'dem Prüfungsgegenstand' : `${gegenstaendeFuer(settings.ziel).length} Prüfungsgegenständen`},
    zufällig aus dem Katalog deiner Klasse.</p>
</Platzhalter>
