import { createElement, useId, useState, type ReactNode } from 'react'

export function useReferences<T extends string | number>() {
  const id = useId()
  const [hover, setHover] = useState<T>()
  const [focus, setFocus] = useState<T>()
  const [pinned, setPinned] = useState<T>()
  const active = hover ?? focus ?? pinned
  function link(value: T, label: ReactNode) {
    return createElement('button', {
      type: 'button',
      className: 'reference',
      'aria-controls': id,
      'aria-pressed': pinned === value,
      onPointerEnter: event => { if (event.pointerType === 'mouse') setHover(value) },
      onPointerLeave: () => setHover(undefined),
      onFocus: event => { if (event.currentTarget.matches(':focus-visible')) setFocus(value) },
      onBlur: () => setFocus(undefined),
      onClick: () => { setPinned(previous => previous === value ? undefined : value); setFocus(undefined) },
    }, label)
  }
  return { id, active, link }
}
