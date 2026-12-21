import { matches } from '../services/matches'
import { useState } from 'react'
import Card from '../components/Card'
import Input from '../components/Input'
import Catalog, { CatalogTitle, Search, Select } from '../components/Catalog'

const purposes = {
  UBS: 'Unidade Básica de Saúde · Porta de entrada para atenção primária, prevenção e acompanhamento contínuo.',
  CAPS: 'Centro de Atenção Psicossocial · Oferece acolhimento e acompanhamento em saúde mental na comunidade.',
  UPA: 'Unidade de Pronto Atendimento · Atende urgências. Em uma emergência real, procure atendimento imediato. Não aguarde uma vaga nesta plataforma.',
  Hospital: 'Hospital · Reúne serviços especializados, exames e atendimento hospitalar.',
}

function Geography() {
  const [state, setState] = useState('')
  const [query, setQuery] = useState('')
  return (
    <details className="space-y-4 rounded-2xl border border-highlight/30 p-5">
      <summary className="cursor-pointer py-2 font-bold text-brand">Consultar municípios brasileiros · IBGE</summary>
      <p>Lista local do IBGE, sem atualização automática. Os municípios acima são fictícios. Esta pesquisa é independente dos filtros de unidades.</p>
      <Select label="Estado ou Distrito Federal" value={state} empty="Escolha a UF"
        options={'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ')}
        onChange={value => { setState(value); setQuery('') }} />
      {state && <Catalog key={state} path={'/municipios/' + state}>{cities => {
        const results = cities.filter(city => matches(city.nome, query))
        return (
          <>
            <Input label="Pesquisar município do IBGE" type="search" value={query} onChange={e => setQuery(e.target.value)} />
            <p role="status">{results.length ? 'Municípios encontrados · ' + results.length : 'Nenhum município encontrado.'}</p>
            <ul tabIndex={0} aria-label="Municípios do IBGE" className="max-h-56 overflow-y-auto rounded-xl bg-surface p-4">
              {results.map(city => <li key={city.id}>{city.nome}</li>)}
            </ul>
          </>
        )
      }}</Catalog>}
    </details>
  )
}

function Unit({ unit }) {
  return (
    <Card className="space-y-4">
      <CatalogTitle>{unit.nome}</CatalogTitle>
      <p className="font-semibold text-highlight">{unit.tipo} · {unit.municipio}</p>
      <p>{purposes[unit.tipo]}</p>
      <h3 className="font-bold">Especialidades e serviços</h3>
      {!unit.servicos.length && <p>Sem serviços cadastrados.</p>}
      {unit.servicos.map(service => (
        <div key={service.id} className="rounded-xl bg-canvas/70 p-4">
          <strong>{service.especialidade}</strong>
          {service.tipo && <p>{service.tipo === 'exame' ? 'Exame demonstrativo' : 'Consulta demonstrativa'}</p>}
          {service.exige && <p className="mt-1 text-sm">Exige encaminhamento fictício autorizado.</p>}
          {service.tipo && <a href={'#/novo-agendamento/' + service.id}
            aria-label={'Ver agenda de ' + service.especialidade + ' em ' + unit.nome}
            className="mt-2 inline-block py-3 font-bold text-brand hover:underline">Ver agenda e fila →</a>}
        </div>
      ))}
    </Card>
  )
}

export default function HealthUnits() {
  const [filters, setFilters] = useState({})
  const { query = '', city, type, specialty } = filters
  const update = key => value => setFilters(previous => ({ ...previous, [key]: value }))
  return (
    <div className="space-y-6">
      <p>Conheça as unidades fictícias da demonstração. Nenhum serviço aqui representa atendimento real do SUS.</p>
      <Catalog path="/unidades">{units => {
        const results = units.filter(unit => matches(unit.nome, query) && (!city || city === unit.municipio) &&
          (!type || type === unit.tipo) && (!specialty || unit.servicos.some(s => s.especialidade === specialty)))
        return (
          <>
            <Search label="Pesquisar unidade por nome" query={query} onChange={update('query')}
              clear={() => setFilters({})} count={results.length}>
              <div className="grid gap-4 md:grid-cols-3">
                <Select label="Município" value={city || ''} options={units.map(u => u.municipio)} onChange={update('city')} />
                <Select label="Especialidade" value={specialty || ''} empty="Todas"
                  options={units.flatMap(u => u.servicos.map(s => s.especialidade))} onChange={update('specialty')} />
                <Select label="Tipo de unidade" value={type || ''} options={units.map(u => u.tipo)} onChange={update('type')} />
              </div>
            </Search>
            <div className="grid items-start gap-5 xl:grid-cols-2">
              {results.map(unit => <Unit key={unit.id} unit={unit} />)}
            </div>
          </>
        )
      }}</Catalog>
      <Geography />
    </div>
  )
}
