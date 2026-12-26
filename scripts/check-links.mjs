import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
const root = process.cwd()
const files = ['README.md', ...(await readdir('docs')).filter(x=>x.endsWith('.md')).map(x=>'docs/'+x), ...(await readdir('demo')).filter(x=>x.endsWith('.html')).map(x=>'demo/'+x)]
let checked=0
for(const file of files) {
  const content=await readFile(file,'utf8')
  const patterns=file.endsWith('.md') ? [/\]\(([^\s)]+)\)/g] : [/(?:href|src)="([^"]+)"/g]
  for(const pattern of patterns) for(const match of content.matchAll(pattern)) {
    const link=match[1]
    if(/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(link)) continue
    const target=path.resolve(root,path.dirname(file),decodeURIComponent(link.split('#')[0].split('?')[0]))
    assert.ok(target.startsWith(root+path.sep), 'Link escapes repository: '+file)
    assert.ok((await stat(target)).isFile(),'Missing file: '+file+' -> '+link)
    checked++
  }
}
console.log('Verified '+checked+' local links across '+files.length+' documentation and demo files.')
