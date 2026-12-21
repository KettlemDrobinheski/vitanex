// Datas civis no formato ISO, sem converter o dia de aplicação para outro fuso.
export function currentDay() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' }).format(new Date())
}

export function validDay(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value
}

export function monthsOld(birth, today) {
  const [year, month, day] = birth.split('-').map(Number)
  const [y, m, d] = today.split('-').map(Number)
  const anniversary = Math.min(day, new Date(Date.UTC(y, m, 0)).getUTCDate())
  return (y - year) * 12 + m - month - Number(d < anniversary)
}

export function ageLabel(months) {
  const years = Math.floor(months / 12)
  const rest = months % 12
  if (!months) return 'Menos de 1 mês'
  return [years && years + (years === 1 ? ' ano' : ' anos'),
    rest && rest + (rest === 1 ? ' mês' : ' meses')].filter(Boolean).join(' e ')
}

function addMonths(day, months) {
  const date = new Date(day)
  const original = date.getUTCDate()
  date.setUTCDate(1)
  date.setUTCMonth(date.getUTCMonth() + months)
  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0))
  date.setUTCDate(Math.min(original, last.getUTCDate()))
  return date.toISOString().slice(0, 10)
}

export function summary(groups, { birth, records }, today) {
  const routine = []
  for (const dose of groups.flatMap(group => group.doses)) {
    if (dose.conditional) continue
    let reference = addMonths(birth, dose.month)
    let age = dose.age
    if (dose.after) {
      const first = records[dose.after]
      if (!first || first < reference) continue
      reference = addMonths(first, dose.interval)
      if (reference >= addMonths(birth, dose.until)) continue
      age = reference.split('-').reverse().join('/')
    }
    routine.push({ ...dose, reference, age })
  }
  const expected = routine.filter(dose => dose.reference <= today)
  const registered = expected.filter(dose => records[dose.id]).length
  const future = routine.filter(dose => dose.reference > today && !records[dose.id])
    .sort((a, b) => a.reference.localeCompare(b.reference))
  const next = future.filter(dose => dose.reference === future[0].reference)
  return { expected: expected.length, registered, next }
}

export const periods = ['Antes da 20ª semana', 'Da 20ª à 27ª semana', 'A partir da 28ª semana']

export function entriesFor(item, records) {
  return Object.keys(records).filter(id => id === item.id || (item.repeat && id.startsWith(item.id + ':')))
    .sort((a, b) => records[b].localeCompare(records[a]))
}

// O histórico deriva dos mesmos registros da carteira, sem uma segunda cópia no navegador.
export function vaccinationHistory(groups, records) {
  return groups.flatMap(({ age, doses }) => doses.flatMap(item =>
    entriesFor(item, records).map(id => ({ id, date: records[id], item, age }))
  )).sort((a, b) => b.date.localeCompare(a.date))
}

function validReminders(items = []) {
  return Array.isArray(items) && items.every(item =>
    typeof item?.id === 'string' && typeof item.vaccine === 'string' &&
    validDay(item.date) && typeof item.done === 'boolean')
}

export function loadWallet(key, pregnancy = false) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return { profiles: [], selected: '' }
    const wallet = JSON.parse(raw)
    if (!Array.isArray(wallet.profiles) || !wallet.profiles.every(p =>
      typeof p.id === 'string' && typeof p.name === 'string' &&
      (pregnancy ? periods.includes(p.period) : validDay(p.birth)) &&
      validReminders(p.reminders) && p.records && !Array.isArray(p.records) && typeof p.records === 'object' &&
      Object.values(p.records).every(date => validDay(date) && (pregnancy || date >= p.birth)))) return null
    return wallet
  } catch {
    return null
  }
}
