export function matches(name, query) {
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  return normalize(name).includes(normalize(query))
}
