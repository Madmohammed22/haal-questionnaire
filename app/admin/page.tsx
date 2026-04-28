export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import AdminLogoutButton from '@/components/AdminLogoutButton'

const PROF: Record<string, string> = {
  SALARIE: 'Salarié(e)', CADRE_MANAGER: 'Cadre / manager',
  DIRIGEANT: 'Dirigeant(e)', CONSULTANT: 'Consultant(e)', AUTRE: 'Autre',
}
const AGE: Record<string, string> = {
  AGE_18_25: '18–25', AGE_26_35: '26–35', AGE_36_45: '36–45',
  AGE_46_55: '46–55', AGE_55_PLUS: '55+',
}
const TISANE: Record<string, string> = {
  OUI_REGULIEREMENT: 'Oui, régulièrement', PARFOIS: 'Parfois',
  RAREMENT: 'Rarement', JAMAIS: 'Jamais',
}
const ODEUR: Record<string, string> = {
  LAVANDE_BERGAMOTE: 'Lavande + Bergamote', SANTAL_VETIVER: 'Santal + Vétiver',
  CITRUS_MENTHE: 'Citrus + Menthe', CANNELLE_VANILLE: 'Cannelle + Vanille',
  EUCALYPTUS_PIN: 'Eucalyptus + Pin', ROSE_JASMIN: 'Rose + Jasmin',
}
const ACCUEIL: Record<string, string> = {
  DISCRET: 'Discret', GUIDE: 'Guidé', RITUEL: 'Rituel', CHALEUREUX: 'Chaleureux',
}
const BUDGET: Record<string, string> = {
  MOINS_50_MAD: '< 50 MAD', MAD_50_80: '50–80 MAD', MAD_80_120: '80–120 MAD',
  MAD_120_200: '120–200 MAD', MAD_200_PLUS: '200 MAD+',
}
const FORMULE: Record<string, string> = {
  A_LA_SESSION: 'À la session', CARNET_10_SESSIONS: 'Carnet 10 sessions',
  ABONNEMENT_MENSUEL: 'Abonnement mensuel', CORPORATE: 'Corporate',
}

function tally(values: string[]): [string, number][] {
  const m: Record<string, number> = {}
  values.forEach(v => { m[v] = (m[v] || 0) + 1 })
  return Object.entries(m).sort((a, b) => b[1] - a[1])
}

function avg(nums: number[]): string {
  if (!nums.length) return '0'
  return (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1)
}

function Bar({ label, n, total }: { label: string; n: number; total: number }) {
  const pct = total > 0 ? Math.round((n / total) * 100) : 0
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#3D2E1E', marginBottom: '3px' }}>
        <span>{label}</span>
        <span style={{ color: '#A89070' }}>{n} · {pct}%</span>
      </div>
      <div style={{ height: '3px', background: '#F0EAE0', borderRadius: '2px' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: '#8B7355', borderRadius: '2px' }} />
      </div>
    </div>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ border: '0.5px solid #C4A882', borderRadius: '8px', padding: '1.2rem 1.4rem', background: '#FAFAF8' }}>
      <div style={{ fontSize: '10px', letterSpacing: '3px', color: '#A89070', marginBottom: '1rem', borderLeft: '2px solid #C4A882', paddingLeft: '8px' }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '26px', letterSpacing: '2px', color: '#3D2E1E', fontFamily: 'Georgia, serif' }}>{value}</div>
      <div style={{ fontSize: '10px', letterSpacing: '2px', color: '#A89070', marginTop: '4px' }}>{label}</div>
    </div>
  )
}

export default async function AdminDashboard() {
  const responses = await prisma.response.findMany({ orderBy: { createdAt: 'desc' } })
  const total = responses.length

  if (total === 0) {
    return (
      <div style={{ maxWidth: 620, margin: '4rem auto', fontFamily: 'Georgia, serif', textAlign: 'center', color: '#A89070', fontSize: '13px' }}>
        Aucune réponse enregistrée.
      </div>
    )
  }

  const profTally     = tally(responses.map(r => r.situationProfessionnelle))
  const ageTally      = tally(responses.map(r => r.trancheAge))
  const stressAvg     = avg(responses.map(r => r.niveauStress))
  const stressTally   = tally(responses.map(r => String(r.niveauStress)))
  const etatsTally    = tally(responses.flatMap(r => r.etatsRessentis))
  const tisaneTally   = tally(responses.map(r => r.consommationTisanes))
  const theTally      = tally(responses.flatMap(r => r.preferencesThe))
  const saveurTally   = tally(responses.flatMap(r => r.profilSaveur))
  const odeurTally    = tally(responses.map(r => r.odeurAttractive))
  const smellAvg      = avg(responses.map(r => r.intensiteOlfactive))
  const repulsTally   = tally(responses.flatMap(r => r.odeursRepulsives))
  const ambianceTally = tally(responses.flatMap(r => r.ambianceVisuelle))
  const accueilTally  = tally(responses.map(r => r.typeAccueil))
  const budgetTally   = tally(responses.map(r => r.budgetSession))
  const formuleTally  = tally(responses.map(r => r.formulePreferee))

  const topBudget  = budgetTally[0]?.[0]
  const topTea     = theTally[0]?.[0]
  const topScent   = odeurTally[0]?.[0]
  const topAccueil = accueilTally[0]?.[0]
  const topFormule = formuleTally[0]?.[0]

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '2rem 1rem', fontFamily: 'Georgia, serif' }}>
      <style>{`
        .admin-kpi  { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .admin-rec  { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; font-size: 12px; }
        .admin-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .admin-tea  { display: grid; grid-template-columns: 1fr 1fr; gap: 0 2rem; }
        @media (max-width: 640px) {
          .admin-kpi  { grid-template-columns: repeat(2, 1fr); }
          .admin-rec  { grid-template-columns: 1fr; }
          .admin-grid { grid-template-columns: 1fr; }
          .admin-tea  { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: '2rem', borderBottom: '0.5px solid #C4A882', paddingBottom: '1rem' }}>
        <span style={{ fontSize: '22px', letterSpacing: '8px', color: '#3D2E1E' }}>HĀAL</span>
        <span style={{ fontSize: '11px', letterSpacing: '3px', color: '#A89070', fontStyle: 'italic' }}>analytics · tableau de bord</span>
        <span style={{ fontSize: '10px', letterSpacing: '2px', color: '#C4A882', marginLeft: 'auto' }}>ADMIN</span>
        <AdminLogoutButton />
      </div>

      {/* KPI row */}
      <div className="admin-kpi">
        <Card title="RÉPONSES"><Stat label="TOTAL" value={total} /></Card>
        <Card title="STRESS MOY."><Stat label="/ 10" value={stressAvg} /></Card>
        <Card title="INTENSITÉ OLFACTIVE"><Stat label="/ 5 MOY." value={smellAvg} /></Card>
        <Card title="BUDGET DOMINANT"><Stat label="MODE" value={topBudget ? (BUDGET[topBudget] ?? topBudget) : '—'} /></Card>
      </div>

      {/* Recommendations */}
      <Card title="RECOMMANDATIONS CLÉS">
        <div className="admin-rec">
          {([
            ['Thé vedette', topTea ?? '—'],
            ['Signature olfactive', topScent ? (ODEUR[topScent] ?? topScent) : '—'],
            ['Style accueil', topAccueil ? (ACCUEIL[topAccueil] ?? topAccueil) : '—'],
            ['Formule à privilégier', topFormule ? (FORMULE[topFormule] ?? topFormule) : '—'],
          ] as [string, string][]).map(([k, v]) => (
            <div key={k} style={{ borderLeft: '2px solid #C4A882', paddingLeft: '8px' }}>
              <div style={{ color: '#A89070', fontSize: '10px', letterSpacing: '1px', marginBottom: '2px' }}>{k.toUpperCase()}</div>
              <div style={{ color: '#3D2E1E' }}>{v}</div>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ height: '1.5rem' }} />

      {/* 2-col grid */}
      <div className="admin-grid">

        <Card title="SITUATION PROFESSIONNELLE">
          {profTally.map(([k, n]) => <Bar key={k} label={PROF[k] ?? k} n={n} total={total} />)}
        </Card>

        <Card title="TRANCHE D'ÂGE">
          {ageTally.map(([k, n]) => <Bar key={k} label={AGE[k] ?? k} n={n} total={total} />)}
        </Card>

        <Card title="NIVEAU DE STRESS — DISTRIBUTION">
          {Array.from({ length: 10 }, (_, i) => String(i + 1)).map(v => {
            const n = stressTally.find(([k]) => k === v)?.[1] ?? 0
            return <Bar key={v} label={`Niveau ${v}`} n={n} total={total} />
          })}
        </Card>

        <Card title="ÉTATS RESSENTIS">
          {etatsTally.map(([k, n]) => <Bar key={k} label={k} n={n} total={total} />)}
        </Card>

        <Card title="CONSOMMATION TISANES">
          {tisaneTally.map(([k, n]) => <Bar key={k} label={TISANE[k] ?? k} n={n} total={total} />)}
        </Card>

        <Card title="PROFIL SAVEUR">
          {saveurTally.map(([k, n]) => <Bar key={k} label={k} n={n} total={total} />)}
        </Card>

      </div>

      <div style={{ height: '1rem' }} />

      <Card title="THÉS PRÉFÉRÉS — CLASSEMENT COMPLET">
        <div className="admin-tea">
          {theTally.map(([k, n]) => <Bar key={k} label={k} n={n} total={total} />)}
        </div>
      </Card>

      <div style={{ height: '1rem' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

        <Card title="SIGNATURE OLFACTIVE — PRÉFÉRENCE">
          {odeurTally.map(([k, n]) => <Bar key={k} label={ODEUR[k] ?? k} n={n} total={total} />)}
        </Card>

        <Card title="ODEURS RÉPULSIVES">
          {repulsTally.length === 0
            ? <div style={{ fontSize: '12px', color: '#A89070' }}>Aucune réponse.</div>
            : repulsTally.map(([k, n]) => <Bar key={k} label={k} n={n} total={total} />)}
        </Card>

        <Card title="AMBIANCE VISUELLE">
          {ambianceTally.map(([k, n]) => <Bar key={k} label={k} n={n} total={total} />)}
        </Card>

        <Card title="STYLE D'ACCUEIL PRATICIEN">
          {accueilTally.map(([k, n]) => <Bar key={k} label={ACCUEIL[k] ?? k} n={n} total={total} />)}
        </Card>

        <Card title="BUDGET SESSION — DISTRIBUTION">
          {budgetTally.map(([k, n]) => <Bar key={k} label={BUDGET[k] ?? k} n={n} total={total} />)}
        </Card>

        <Card title="FORMULE PRÉFÉRÉE">
          {formuleTally.map(([k, n]) => <Bar key={k} label={FORMULE[k] ?? k} n={n} total={total} />)}
        </Card>

      </div>

      {/* Verbatims */}
      <div style={{ height: '1rem' }} />
      <Card title="DERNIÈRES RÉPONSES LIBRES — Q15">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {responses
            .filter(r => r.attentePrincipale?.trim())
            .slice(0, 10)
            .map(r => (
              <div key={r.id} style={{ borderLeft: '2px solid #F0EAE0', paddingLeft: '10px' }}>
                <div style={{ fontSize: '13px', color: '#3D2E1E', lineHeight: 1.6, fontStyle: 'italic' }}>
                  &ldquo;{r.attentePrincipale}&rdquo;
                </div>
                <div style={{ fontSize: '10px', color: '#C4A882', marginTop: '3px', letterSpacing: '1px' }}>
                  {new Date(r.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                </div>
              </div>
            ))}
        </div>
      </Card>

      <div style={{ textAlign: 'center', marginTop: '3rem', marginBottom: '2rem', fontSize: '10px', letterSpacing: '3px', color: '#C4A882' }}>
        HĀAL · ANALYTICS · CFC CASABLANCA
      </div>
    </div>
  )
}
