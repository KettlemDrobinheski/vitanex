import Campaigns from './pages/Campaigns'
import Planner from './pages/Planner'
import Guide from './pages/Guide'
import { guides } from './services/guides'
import SexualHealth, { Chlamydia, GenitalHerpes, Gonorrhea, HivAids, Hpv, Syphilis, ViralHepatitis } from './pages/SexualHealth'
import { AdultVaccination, PregnancyVaccination, SeniorVaccination } from './pages/VaccinationSchedules'
import AdolescentVaccination from './pages/AdolescentVaccination'
import ChildVaccination from './pages/ChildVaccination'
import NewAppointment from './pages/NewAppointment'
import Access from './pages/Access'
import Profile from './pages/Profile'
import Landing from './pages/Landing'
import Notifications from './pages/Notifications'
import Dashboard from './pages/Dashboard'
import Appointments from './pages/Appointments'
import WaitingQueue from './pages/WaitingQueue'
import HealthUnits from './pages/HealthUnits'
import Medications from './pages/Medications'
import Vaccination from './pages/Vaccination'
import MentalHealth from './pages/MentalHealth'
import Diversity from './pages/Diversity'

export const groups = [
  {
    title: 'Principal',
    items: [
      {
        hash: '#/meu-painel',
        label: 'Meu painel',
        Page: Dashboard,
        portal: true,
        path: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
      },
      {
        hash: '#/consultas-e-exames',
        label: 'Consultas e exames',
        Page: Appointments,
        portal: true,
        path: 'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4',
      },
      {
        hash: '#/filas-de-espera',
        label: 'Filas de espera',
        Page: WaitingQueue,
        portal: true,
        path: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
      },
      {
        hash: '#/unidades-de-saude',
        label: 'Unidades de saúde',
        Page: HealthUnits,
        path: 'M4 21V3h16v18M2 21h20M12 6v6m-3-3h6m-5 12v-5h4v5',
      },
      {
        hash: '#/medicamentos',
        label: 'Medicamentos',
        Page: Medications,
        path: 'M4 12 12 4a5.66 5.66 0 0 1 8 8l-8 8a5.66 5.66 0 0 1-8-8ZM8 8l8 8',
      },
    ],
  },
  {
    title: 'Organizar cuidados',
    items: [
      {
        hash: '#/calendario', label: 'Calendário de saúde', Page: Planner, portal: true,
        path: 'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M9 15h6',
      },
      {
        hash: '#/campanhas', label: 'Campanhas', Page: Campaigns, portal: true,
        path: 'M3 9h5l12-5v16L8 15H3zM8 9v6l2 6H6l-2-6',
      },
      {
        hash: '#/saude-da-familia', label: 'Saúde da família', slug: 'saude-da-familia', Page: Planner, portal: true,
        path: 'M8 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M1 21a7 7 0 0 1 14 0M17 6v6m-3-3h6M17 15q5 0 5 6',
      },
    ],
  },
  {
    title: 'Minha conta',
    items: [
      {
        hash: '#/meu-perfil',
        label: 'Meu perfil',
        Page: Profile,
        portal: true,
        path: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a9 7 0 0 1 18 0Z',
      },
    ],
  },
  {
    title: 'Cuidado e inclusão',
    items: [
      {
        hash: '#/central-de-vacinacao',
        label: 'Central de Vacinação',
        Page: Vaccination,
        path: 'M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5ZM8 12l3 3 5-6',
      },
      {
        hash: '#/saude-sexual-e-ists',
        label: 'Central de Saúde Sexual e ISTs',
        Page: SexualHealth,
        path: 'M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12ZM12 15l-3.5-3.5a2.5 2.5 0 0 1 3.5-3.6 2.5 2.5 0 0 1 3.5 3.6Z',
      },
      {
        hash: '#/saude-mental',
        label: 'Saúde mental',
        Page: MentalHealth,
        portal: true,
        path: 'M12 21 4 13C-2 7 6 0 12 6c6-6 14 1 8 7ZM6 12h3l2-3 2 6 2-3h3',
      },
      {
        hash: '#/diversidade-e-inclusao',
        label: 'Diversidade e inclusão',
        Page: Diversity,
        portal: true,
        path: 'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21a7 6 0 0 1 14 0M17 5a4 4 0 0 1 0 7m1 4q4 1 4 5',
      },
    ],
  },
]

groups.push({
  title: 'Guias de saúde',
  items: guides.filter(item => item.slug !== 'diversidade-e-inclusao').map(({ slug, label }) => ({
    hash: '#/' + slug, label, slug, Page: Guide, portal: true,
    path: 'M12 6Q7 3 3 5v14q4-2 9 1 5-3 9-1V5q-4-2-9 1v14',
  })),
})

const routes = [
  { hash: '#/saude-sexual-e-ists/herpes-genital', label: 'Herpes genital', Page: GenitalHerpes },
  { hash: '#/saude-sexual-e-ists/hepatites-virais', label: 'Hepatites virais', Page: ViralHepatitis },
  { hash: '#/saude-sexual-e-ists/hpv', label: 'HPV', Page: Hpv },
  { hash: '#/saude-sexual-e-ists/gonorreia', label: 'Gonorreia', Page: Gonorrhea },
  { hash: '#/saude-sexual-e-ists/clamidia', label: 'Clamídia', Page: Chlamydia },
  { hash: '#/saude-sexual-e-ists/hiv-e-aids', label: 'HIV e AIDS', Page: HivAids },
  { hash: '#/saude-sexual-e-ists/sifilis', label: 'Sífilis', Page: Syphilis },
  { hash: '#/central-de-vacinacao/adultos', label: 'Vacinação de jovens e adultos', Page: AdultVaccination, portal: true },
  { hash: '#/central-de-vacinacao/gestantes', label: 'Vacinação de gestantes', Page: PregnancyVaccination, portal: true },
  { hash: '#/central-de-vacinacao/idosos', label: 'Vacinação de idosos', Page: SeniorVaccination, portal: true },
  { hash: '#/central-de-vacinacao/adolescentes', label: 'Vacinação de adolescentes', Page: AdolescentVaccination, portal: true },
  { hash: '#/central-de-vacinacao/infantil', label: 'Calendário de vacinação infantil', Page: ChildVaccination, portal: true },
  { hash: '#/novo-agendamento', label: 'Novo agendamento', Page: NewAppointment, portal: true },
  ...groups.flatMap(group => group.items),
  { hash: '#/notificacoes', label: 'Notificações', Page: Notifications, portal: true },
]

export function getCurrentRoute() {
  const hash = window.location.hash
  if (hash === '#/login' || hash === '#/cadastro') {
    return { hash, area: 'access', mode: hash.slice(2), Page: Access,
      label: hash === '#/login' ? 'Entrar' : 'Criar conta demonstrativa' }
  }
  const booking = /^#\/novo-agendamento\/([1-9]\d*)$/.exec(hash)
  if (booking) return { hash, area: 'citizen', label: 'Novo agendamento', Page: NewAppointment,
    portal: true, serviceId: Number(booking[1]) }
  const citizenPage = routes.find(route => route.hash === hash)
  if (citizenPage) return { ...citizenPage, area: 'citizen' }
  return { hash, area: 'home', label: 'Tecnologia que conecta. Saúde que acolhe.', Page: Landing }
}
