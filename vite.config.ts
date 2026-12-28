import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

/** Writes sw.js: src/sw.js with the list of all files, so that the site opens without internet. */
const withoutInternet = (): Plugin => {
  let out = 'dist'
  return {
    name: 'without-internet',
    apply: 'build',
    configResolved(config) {
      out = config.build.outDir
    },
    async closeBundle() {
      const all = await readdir(out, { recursive: true, withFileTypes: true })
      const files = all.filter((f) => f.isFile() && f.name !== 'sw.js').map((f) => relative(out, join(f.parentPath, f.name)).replaceAll('\\', '/')).sort()
      // The version comes from the contents: a new picture under an old name is a new version too.
      const version = createHash('sha256')
      for (const file of files) version.update(file).update(await readFile(join(out, file)))
      const worker = (await readFile('src/sw.js', 'utf8'))
        .replace('__FILES__', JSON.stringify(files.map((f) => (f === 'index.html' ? './' : f))))
        .replace('__VERSION__', version.digest('hex').slice(0, 12))
      await writeFile(join(out, 'sw.js'), worker)
    },
  }
}

export default defineConfig({
  base: './', // The site lives in a folder of github.io, not at its root.
  plugins: [react(), tailwindcss(), withoutInternet()],
  build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
})
