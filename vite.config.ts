import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig, type Plugin } from 'vite'
import { readFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))

// version.json für die Update-Prüfung (src/lib/update.svelte.ts): Dateiname des Einstiegsskripts, der einen
// Inhalts-Hash trägt – er ändert sich mit Programm und Lerninhalten.
const versionFile = (): Plugin => ({
  name: 'afu-version-file',
  apply: 'build',
  generateBundle(_, bundle) {
    const entry = Object.values(bundle).find((c) => c.type === 'chunk' && c.isEntry)
    if (!entry) this.error('no entry chunk')
    this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version, entry: entry.fileName.split('/').pop() }) })
  },
})

export default defineConfig({
  // relative Pfade: läuft unter trainer.oe2pdr.org und unter jedem Unterpfad
  base: './',
  plugins: [svelte(), versionFile()],
  define: { __APP_VERSION__: JSON.stringify(version) },
})
