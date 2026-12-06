import type { ComponentType } from 'react'
import catalog from './experiment-catalog.json'

const modules = import.meta.glob<{ default: ComponentType }>('./experiments/*.tsx', { eager: true })

export const experiments = catalog.map((entry) => {
  const module = modules[`./experiments/${entry.slug}.tsx`]
  if (!module) throw new Error(`Missing experiment component: ${entry.slug}`)
  return { ...entry, Component: module.default }
})
