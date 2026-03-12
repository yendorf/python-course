import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const courseRoot = path.resolve(__dirname, '../..')
const publicContent = path.resolve(__dirname, '../public/content')

const lessons = [
  { id: '01', name: '01-python-setup-and-mindset' },
  { id: '02', name: '02-types-and-collections' },
  { id: '03', name: '03-functions-and-decorators' },
  { id: '04', name: '04-oop-in-python' },
  { id: '05', name: '05-errors-and-context-managers' },
  { id: '06', name: '06-packaging-and-dependencies' },
  { id: '07', name: '07-testing' },
  { id: '08', name: '08-async-and-concurrency' },
  { id: '09', name: '09-data-and-type-hints' },
  { id: '10', name: '10-project-structure-and-config' },
  { id: '11', name: '11-logging-and-observability' },
  { id: '12', name: '12-design-patterns' },
  { id: '13', name: '13-building-a-service' },
  { id: '14', name: '14-deployment-and-production' },
]

if (!fs.existsSync(publicContent)) {
  fs.mkdirSync(publicContent, { recursive: true })
}

for (const { id, name } of lessons) {
  const src = path.join(courseRoot, name, 'README.md')
  const dest = path.join(publicContent, `${id}.md`)
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest)
    console.log(`Copied ${name} -> ${id}.md`)
  }
}

console.log('Content copy complete.')
