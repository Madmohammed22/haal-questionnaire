'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { responseSchema, ResponseFormData } from '@/lib/validations'

type MultiField = 'etatsRessentis' | 'preferencesThe' | 'profilSaveur' | 'odeursRepulsives' | 'ambianceVisuelle'

export default function QuestionnaireForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const { handleSubmit, watch, setValue, formState: { errors } } = useForm<ResponseFormData>({
    resolver: zodResolver(responseSchema),
    defaultValues: {
      niveauStress: 5,
      intensiteOlfactive: 2,
      etatsRessentis: [],
      preferencesThe: [],
      profilSaveur: [],
      odeursRepulsives: [],
      ambianceVisuelle: [],
    },
  })

  const values = watch()

  const progress = [
    values.situationProfessionnelle,
    values.trancheAge,
    values.niveauStress,
    (values.etatsRessentis?.length ?? 0) > 0,
    values.consommationTisanes,
    (values.preferencesThe?.length ?? 0) > 0,
    (values.profilSaveur?.length ?? 0) > 0,
    values.odeurAttractive,
    values.intensiteOlfactive,
    (values.odeursRepulsives?.length ?? 0) > 0,
    (values.ambianceVisuelle?.length ?? 0) > 0,
    values.typeAccueil,
    values.budgetSession,
    values.formulePreferee,
    (values.attentePrincipale?.trim().length ?? 0) > 0,
  ].filter(Boolean).length

  const sel = (field: keyof ResponseFormData, value: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setValue(field, value as any, { shouldValidate: true })
  }

  const selM = (field: MultiField, value: string) => {
    const current = (values[field] as string[]) ?? []
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    setValue(field, updated, { shouldValidate: true })
  }

  const isSel = (field: keyof ResponseFormData, value: string): boolean => {
    const v = values[field]
    return Array.isArray(v) ? v.includes(value) : v === value
  }

  const onSubmit = async (data: ResponseFormData) => {
    setLoading(true)
    setSubmitError(null)
    try {
      const res = await fetch('/api/responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error ?? "Erreur lors de l'envoi")
      }
      setSubmitted(true)
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : 'Erreur inconnue')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="wrap">
        <div className="thank-you">
          <h2>HĀAL</h2>
          <p>
            Merci pour votre réponse.<br /><br />
            Chaque voix nourrit cet espace en construction.<br /><br />
            <span style={{ fontSize: '10px', letterSpacing: '3px', color: '#C4A882' }}>
              CFC · CASABLANCA · 2025
            </span>
          </p>
        </div>
      </div>
    )
  }

  const pct = Math.round((progress / 15) * 100)

  return (
    <>
      {/* Fixed progress bar — follows scroll */}
      <div className="progress-sticky">
        <div className="progress-sticky-track">
          <div className="progress-sticky-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="progress-sticky-label">{progress} / 15 questions · {pct}%</div>
      </div>

      <div className="wrap" style={{ paddingTop: '3.5rem' }}>
      <h2 className="sr-only">Questionnaire HĀAL — CFC Casablanca, recherche utilisateur</h2>

      <div className="brand">
        <span className="brand-name">HĀAL</span>
        <span className="brand-sub">questionnaire · expérience sensorielle</span>
        <span className="brand-loc">CFC · CASABLANCA</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>

        {/* ── PROFIL ── */}
        <div className="section-label">PROFIL</div>

        <div className="q-block">
          <div className="q-num">01</div>
          <div className="q-text">Quelle est votre situation professionnelle ?</div>
          <div className="options">
            {([
              ['SALARIE', 'Salarié(e)'],
              ['CADRE_MANAGER', 'Cadre / manager'],
              ['DIRIGEANT', 'Dirigeant(e)'],
              ['CONSULTANT', 'Consultant(e)'],
              ['AUTRE', 'Autre'],
            ] as const).map(([value, label]) => (
              <button key={value} type="button"
                className={`opt${isSel('situationProfessionnelle', value) ? ' selected' : ''}`}
                onClick={() => sel('situationProfessionnelle', value)}>
                {label}
              </button>
            ))}
          </div>
          {errors.situationProfessionnelle && (
            <div className="error-note">{errors.situationProfessionnelle.message}</div>
          )}
        </div>

        <div className="q-block">
          <div className="q-num">02</div>
          <div className="q-text">{"Tranche d'âge ?"}</div>
          <div className="options">
            {([
              ['AGE_18_25', '18–25'],
              ['AGE_26_35', '26–35'],
              ['AGE_36_45', '36–45'],
              ['AGE_46_55', '46–55'],
              ['AGE_55_PLUS', '55+'],
            ] as const).map(([value, label]) => (
              <button key={value} type="button"
                className={`opt${isSel('trancheAge', value) ? ' selected' : ''}`}
                onClick={() => sel('trancheAge', value)}>
                {label}
              </button>
            ))}
          </div>
          {errors.trancheAge && (
            <div className="error-note">{errors.trancheAge.message}</div>
          )}
        </div>

        <div className="q-block">
          <div className="q-num">03</div>
          <div className="q-text">Quel est votre niveau de stress moyen en semaine ?</div>
          <div className="range-row">
            <span style={{ fontSize: '12px', color: '#A89070' }}>Calme</span>
            <input type="range" min="1" max="10"
              value={values.niveauStress ?? 5}
              onChange={(e) => setValue('niveauStress', parseInt(e.target.value), { shouldValidate: true })}
            />
            <span className="range-val">{values.niveauStress ?? 5}</span>
          </div>
          <div className="range-labels"><span>1 — très calme</span><span>10 — très élevé</span></div>
        </div>

        <div className="q-block">
          <div className="q-num">04</div>
          <div className="q-text">
            Quels états ressentez-vous le plus souvent en journée ?{' '}
            <span className="q-sub">(plusieurs choix)</span>
          </div>
          <div className="options">
            {['Stress / tension', 'Fatigue mentale', 'Surcharge cognitive', 'Manque de concentration', 'Anxiété légère', 'Ennui / routine'].map((v) => (
              <button key={v} type="button"
                className={`opt${isSel('etatsRessentis', v) ? ' selected' : ''}`}
                onClick={() => selM('etatsRessentis', v)}>
                {v}
              </button>
            ))}
          </div>
          {errors.etatsRessentis && (
            <div className="error-note">{errors.etatsRessentis.message as string}</div>
          )}
        </div>

        <hr className="div" />
        {/* ── THÉS & SAVEURS ── */}
        <div className="section-label">THÉS &amp; SAVEURS — pour la carte</div>

        <div className="q-block">
          <div className="q-num">05</div>
          <div className="q-text">{"Avez-vous déjà consommé des tisanes ou thés d'herbes pour vous détendre ?"}</div>
          <div className="options">
            {([
              ['OUI_REGULIEREMENT', 'Oui, régulièrement'],
              ['PARFOIS', 'Parfois'],
              ['RAREMENT', 'Rarement'],
              ['JAMAIS', 'Jamais'],
            ] as const).map(([value, label]) => (
              <button key={value} type="button"
                className={`opt${isSel('consommationTisanes', value) ? ' selected' : ''}`}
                onClick={() => sel('consommationTisanes', value)}>
                {label}
              </button>
            ))}
          </div>
          {errors.consommationTisanes && (
            <div className="error-note">{errors.consommationTisanes.message}</div>
          )}
        </div>

        <div className="q-block">
          <div className="q-num">06</div>
          <div className="q-text">
            Parmi ces thés sans caféine, lesquels vous attirent le plus ?{' '}
            <span className="q-sub">(plusieurs choix)</span>
          </div>
          <div className="opt-grid">
            {([
              ['CAMOMILLE', 'Doux, floral — anti-stress classique'],
              ['LAVANDE', "Floral, apaisant — réduit l'anxiété"],
              ['ROOIBOS', 'Terreux, boisé — riche en antioxydants'],
              ['MÉLISSE', "Citronné, léger — améliore l'humeur"],
              ['PASSIFLORE', 'Subtil, végétal — calme profond'],
              ['TULSI / BASILIC SACRÉ', 'Épicé, adaptogène — équilibre mental'],
              ['VALÉRIANE', 'Terreux, puissant — anti-tension'],
              ['LEMON BALM', 'Frais, herbacé — calme et concentration'],
            ] as const).map(([label, desc]) => (
              <button key={label} type="button"
                className={`opt-card${isSel('preferencesThe', label) ? ' selected' : ''}`}
                onClick={() => selM('preferencesThe', label)}>
                <div className="cl">{label}</div>
                {desc}
              </button>
            ))}
          </div>
          <div className="note">Tous sans caféine — formulés pour agir sur le cortisol et le système nerveux.</div>
          {errors.preferencesThe && (
            <div className="error-note">{errors.preferencesThe.message as string}</div>
          )}
        </div>

        <div className="q-block">
          <div className="q-num">07</div>
          <div className="q-text">
            Quel profil de saveur préférez-vous dans une tisane ?{' '}
            <span className="q-sub">(plusieurs choix)</span>
          </div>
          <div className="options">
            {['Doux et floral', 'Frais et citronné', 'Terreux et boisé', 'Épicé et chaud', 'Neutre et léger'].map((v) => (
              <button key={v} type="button"
                className={`opt${isSel('profilSaveur', v) ? ' selected' : ''}`}
                onClick={() => selM('profilSaveur', v)}>
                {v}
              </button>
            ))}
          </div>
          {errors.profilSaveur && (
            <div className="error-note">{errors.profilSaveur.message as string}</div>
          )}
        </div>

        <hr className="div" />
        {/* ── OLFACTIF ── */}
        <div className="section-label">OLFACTIF — pour la signature du kiosque</div>

        <div className="q-block">
          <div className="q-num">08</div>
          <div className="q-text">
            Quelle odeur vous ferait entrer spontanément dans un espace inconnu ?{' '}
            <span className="q-sub">(1 seul choix)</span>
          </div>
          <div className="opt-grid">
            {([
              ['LAVANDE_BERGAMOTE', 'LAVANDE + BERGAMOTE', 'Calme immédiat, réduit le cortisol'],
              ['SANTAL_VETIVER', 'SANTAL + VÉTIVER', 'Ancré, boisé, sentiment de sécurité'],
              ['CITRUS_MENTHE', 'CITRUS + MENTHE', 'Énergie propre, éveil doux'],
              ['CANNELLE_VANILLE', 'CANNELLE + VANILLE', 'Chaleur, réconfort, invitation'],
              ['EUCALYPTUS_PIN', 'EUCALYPTUS + PIN', 'Air pur, respiration libre'],
              ['ROSE_JASMIN', 'ROSE + JASMIN', 'Floral doux, optimisme'],
            ] as const).map(([value, label, desc]) => (
              <button key={value} type="button"
                className={`opt-card${isSel('odeurAttractive', value) ? ' selected' : ''}`}
                onClick={() => sel('odeurAttractive', value)}>
                <div className="cl">{label}</div>
                {desc}
              </button>
            ))}
          </div>
          {errors.odeurAttractive && (
            <div className="error-note">{errors.odeurAttractive.message}</div>
          )}
        </div>

        <div className="q-block">
          <div className="q-num">09</div>
          <div className="q-text">{"Quelle intensité olfactive vous semble idéale à l'entrée d'un espace de pause ?"}</div>
          <div className="range-row">
            <span style={{ fontSize: '12px', color: '#A89070' }}>Discret</span>
            <input type="range" min="1" max="5"
              value={values.intensiteOlfactive ?? 2}
              onChange={(e) => setValue('intensiteOlfactive', parseInt(e.target.value), { shouldValidate: true })}
            />
            <span className="range-val">{values.intensiteOlfactive ?? 2}</span>
          </div>
          <div className="range-labels"><span>1 — imperceptible</span><span>5 — enveloppant</span></div>
        </div>

        <div className="q-block">
          <div className="q-num">10</div>
          <div className="q-text">
            Y a-t-il des odeurs qui vous feraient repartir immédiatement ?{' '}
            <span className="q-sub">(plusieurs choix)</span>
          </div>
          <div className="options">
            {['Encens fort / fumé', 'Parfum artificiel sucré', 'Odeur alimentaire forte', 'Musc trop prononcé', 'Aucune — peu sensible'].map((v) => (
              <button key={v} type="button"
                className={`opt${isSel('odeursRepulsives', v) ? ' selected' : ''}`}
                onClick={() => selM('odeursRepulsives', v)}>
                {v}
              </button>
            ))}
          </div>
        </div>

        <hr className="div" />
        {/* ── AMBIANCE & PRATICIEN ── */}
        <div className="section-label">AMBIANCE &amp; PRATICIEN</div>

        <div className="q-block">
          <div className="q-num">11</div>
          <div className="q-text">
            {"Quelle ambiance visuelle vous met instantanément à l'aise ?"}{' '}
            <span className="q-sub">(plusieurs choix)</span>
          </div>
          <div className="opt-grid">
            {([
              ['NATURE', 'Plantes, bois brut, lumière naturelle'],
              ['MINÉRAL', 'Pierre, béton lisse, tons neutres'],
              ['JAPONAIS', 'Wabi-sabi, vide apaisant, papier'],
              ['CHALEUREUX', 'Tons terre, cuir, lumière tamisée'],
            ] as const).map(([label, desc]) => (
              <button key={label} type="button"
                className={`opt-card${isSel('ambianceVisuelle', label) ? ' selected' : ''}`}
                onClick={() => selM('ambianceVisuelle', label)}>
                <div className="cl">{label}</div>
                {desc}
              </button>
            ))}
          </div>
          {errors.ambianceVisuelle && (
            <div className="error-note">{errors.ambianceVisuelle.message as string}</div>
          )}
        </div>

        <div className="q-block">
          <div className="q-num">12</div>
          <div className="q-text">{"Comment souhaitez-vous être accueilli(e) par le praticien ?"}</div>
          <div className="opt-grid">
            {([
              ['DISCRET', 'DISCRET', "Présence silencieuse, je m'installe seul(e)"],
              ['GUIDE', 'GUIDÉ', 'Il oriente selon mon état du moment'],
              ['RITUEL', 'RITUEL', 'Un protocole précis, comme un soin'],
              ['CHALEUREUX', 'CHALEUREUX', 'Un échange humain court avant de commencer'],
            ] as const).map(([value, label, desc]) => (
              <button key={value} type="button"
                className={`opt-card${isSel('typeAccueil', value) ? ' selected' : ''}`}
                onClick={() => sel('typeAccueil', value)}>
                <div className="cl">{label}</div>
                {desc}
              </button>
            ))}
          </div>
          {errors.typeAccueil && (
            <div className="error-note">{errors.typeAccueil.message}</div>
          )}
        </div>

        <hr className="div" />
        {/* ── TARIFICATION ── */}
        <div className="section-label">TARIFICATION — session thé inclus · CFC</div>

        <div className="q-block">
          <div className="q-num">13</div>
          <div className="q-text">{"Combien seriez-vous prêt(e) à payer pour une session de 15 minutes, tisane incluse ?"}</div>
          <div className="options">
            {([
              ['MOINS_50_MAD', 'Moins de 50 MAD'],
              ['MAD_50_80', '50–80 MAD'],
              ['MAD_80_120', '80–120 MAD'],
              ['MAD_120_200', '120–200 MAD'],
              ['MAD_200_PLUS', '200 MAD+'],
            ] as const).map(([value, label]) => (
              <button key={value} type="button"
                className={`opt${isSel('budgetSession', value) ? ' selected' : ''}`}
                onClick={() => sel('budgetSession', value)}>
                {label}
              </button>
            ))}
          </div>
          <div className="price-note">Équivalent indicatif : 50 MAD ≈ 5€ · 120 MAD ≈ 12€ · 200 MAD ≈ 20€</div>
          {errors.budgetSession && (
            <div className="error-note">{errors.budgetSession.message}</div>
          )}
        </div>

        <div className="q-block">
          <div className="q-num">14</div>
          <div className="q-text">{"Quelle formule vous semblerait la plus adaptée à votre usage au CFC ?"}</div>
          <div className="opt-grid">
            {([
              ['A_LA_SESSION', 'À LA SESSION', 'Je paie à chaque visite'],
              ['CARNET_10_SESSIONS', 'CARNET 10 SESSIONS', 'Tarif réduit groupé'],
              ['ABONNEMENT_MENSUEL', 'ABONNEMENT MENSUEL', 'Accès illimité ou fixe / mois'],
              ['CORPORATE', 'CORPORATE', 'Offert par mon entreprise'],
            ] as const).map(([value, label, desc]) => (
              <button key={value} type="button"
                className={`opt-card${isSel('formulePreferee', value) ? ' selected' : ''}`}
                onClick={() => sel('formulePreferee', value)}>
                <div className="cl">{label}</div>
                {desc}
              </button>
            ))}
          </div>
          {errors.formulePreferee && (
            <div className="error-note">{errors.formulePreferee.message}</div>
          )}
        </div>

        <div className="q-block">
          <div className="q-num">15</div>
          <div className="q-text">
            {"Qu'est-ce qu'un espace comme HĀAL devrait absolument vous offrir pour que vous y reveniez ?"}
          </div>
          <textarea
            placeholder="Répondez librement…"
            value={values.attentePrincipale ?? ''}
            onChange={(e) => setValue('attentePrincipale', e.target.value, { shouldValidate: true })}
          />
          {errors.attentePrincipale && (
            <div className="error-note">{errors.attentePrincipale.message}</div>
          )}
        </div>

        {submitError && <div className="submit-error">{submitError}</div>}

        <div className="submit-row">
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Envoi…' : 'Envoyer ↗'}
          </button>
        </div>

      </form>
    </div>
    </>
  )
}
