export function queryChoice(key: string, choices: readonly string[], fallback: string): string {
  const value = new URLSearchParams(location.search).get(key)
  return value && choices.includes(value) ? value : fallback
}
