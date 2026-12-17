import { matches } from '../services/matches'
import { useState } from 'react'
import Card from '../components/Card'
import Catalog, { CatalogTitle, Search } from '../components/Catalog'

const colors = {
  'Disponível': 'bg-brand/10 text-brand',
  'Estoque baixo': 'bg-highlight/10 text-highlight',
  'Indisponível': 'bg-error/10 text-feedback',
}

export default function Medications() {
  const [query, setQuery] = useState('')
  return (
    <Catalog path="/medicamentos">{items => {
      const results = items.filter(item => matches(item.nome, query))
      return (
        <div className="space-y-6">
          <p>Estoque fictício para demonstração. As informações não representam estoques reais do SUS.</p>
          <Search label="Pesquisar medicamento por nome" query={query} onChange={setQuery}
            clear={() => setQuery('')} count={results.length} />
          <div className="grid items-start gap-5 xl:grid-cols-2">
            {results.map(item => (
              <Card key={item.id}>
                <CatalogTitle medicine>{item.nome}</CatalogTitle>
                {!item.locais.length && <p className="mt-4">Sem registros de estoque.</p>}
                <ul className="mt-4 divide-y divide-highlight/20">
                  {item.locais.map(place => (
                    <li key={place.unidade} className="flex flex-wrap items-center justify-between gap-3 py-4">
                      <div><strong>{place.unidade}</strong><p>{place.municipio}</p></div>
                      <span className={'rounded-xl px-3 py-2 text-sm font-bold ' + colors[place.situacao]}>{place.situacao}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          <p className="text-sm">Critério demonstrativo por unidade · 0 indisponível · 1 a 5 estoque baixo · 6 ou mais disponível.</p>
        </div>
      )
    }}</Catalog>
  )
}
