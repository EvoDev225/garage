import { AnimatePresence, motion } from 'framer-motion'
import config, { lienWhatsApp } from '../config.js'
import { useDemande } from '../demande.jsx'
import { IconeMessage, Lignes, Reveal, ease } from './ui.jsx'

const nomService = (id) => config.garage.services.find((s) => s.id === id)?.nom ?? id

// Lignes du récapitulatif (et du message WhatsApp) selon l'onglet
function lignesRecap(d) {
  if (d.onglet === 'ecole') {
    return [
      ['Formule', d.formule],
      ['Créneaux', d.creneau],
      ['Prénom', d.prenom.trim()],
      ['Quartier', d.quartier.trim()],
    ]
  }
  return [
    ['Véhicule', d.vehicule],
    ['Prestations', d.services.map(nomService).join(', ')],
    ['Le souci', d.probleme.trim()],
    ['Quand', d.quand],
    ['Prénom', d.prenom.trim()],
  ]
}

function estComplet(d) {
  if (d.onglet === 'ecole') return !!(d.formule && d.creneau && d.prenom.trim())
  return !!(d.vehicule && (d.services.length || d.probleme.trim()) && d.quand && d.prenom.trim())
}

function message(d) {
  const f = config.demande
  const lignes = lignesRecap(d)
    .filter(([, v]) => v)
    .map(([k, v]) => `• ${k} : ${v}`)
  return [f.intro[d.onglet], '', ...lignes, '', f.fin].join('\n')
}

export default function Demande() {
  const f = config.demande
  const { demande: d, choisir, basculerService } = useDemande()
  const ok = estComplet(d)
  const recap = lignesRecap(d)
  const remplis = recap.filter(([, v]) => v).length

  return (
    <section id="demande" className="fond-jaune bg-jaune py-20 text-noir md:py-28" aria-labelledby="titre-demande">
      <div className="gouttiere">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <Reveal as="p" className="t-label flex items-center gap-3">
              <span className="h-3 w-3 bg-noir" />
              {f.label}
            </Reveal>
            <Lignes id="titre-demande" lignes={f.titre} className="t-titre mt-4 text-[clamp(58px,15vw,92px)] md:text-[clamp(92px,9vw,156px)]" />
          </div>
          <Reveal as="p" delay={0.1} className="max-w-[420px] text-[16px] leading-[1.6] font-semibold md:text-[17px]">
            {f.texte}
          </Reveal>
        </div>

        {/* Onglets */}
        <div className="mt-10 grid grid-cols-2 border-2 border-noir md:mt-14 md:max-w-[640px]" role="tablist" aria-label="Type de demande">
          {['ecole', 'garage'].map((o) => (
            <button
              key={o}
              type="button"
              role="tab"
              aria-selected={d.onglet === o}
              onClick={() => choisir('onglet', o)}
              className={`px-3 py-4 text-[14px] font-extrabold transition-colors md:text-[15px] ${d.onglet === o ? 'bg-noir text-jaune' : 'hover:bg-noir/10'}`}
            >
              {f.onglets[o]}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-8">
          {/* Formulaire */}
          <div className="min-w-0 border-2 border-noir bg-craie p-5 shadow-[6px_6px_0_var(--c-noir)] md:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={d.onglet}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease }}
                className="flex flex-col gap-7"
              >
                {d.onglet === 'ecole' ? (
                  <>
                    <Champ n="1" titre="Formule">
                      <Puces options={f.ecole.formules} valeur={d.formule} onChoix={(v) => choisir('formule', v)} />
                    </Champ>
                    <Champ n="2" titre="Vos disponibilités">
                      <Puces options={f.ecole.creneaux} valeur={d.creneau} onChoix={(v) => choisir('creneau', v)} />
                    </Champ>
                    <Champ n="3" titre="Vous">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Texte label="Prénom" valeur={d.prenom} onChange={(v) => choisir('prenom', v)} placeholder="Votre prénom" auto="given-name" />
                        <Texte label="Quartier (facultatif)" valeur={d.quartier} onChange={(v) => choisir('quartier', v)} placeholder="Ex. Angré, Riviera…" />
                      </div>
                    </Champ>
                  </>
                ) : (
                  <>
                    <Champ n="1" titre="Votre véhicule">
                      <Puces options={f.garage.vehicules} valeur={d.vehicule} onChoix={(v) => choisir('vehicule', v)} />
                    </Champ>
                    <Champ n="2" titre="Prestations (plusieurs possibles)">
                      <div className="flex flex-wrap gap-2">
                        {config.garage.services.map((s) => (
                          <button key={s.id} type="button" className="puce" aria-pressed={d.services.includes(s.id)} onClick={() => basculerService(s.id)}>
                            {s.nom}
                          </button>
                        ))}
                      </div>
                      <label className="mt-3 block">
                        <span className="sr-only">Décrivez le souci</span>
                        <textarea
                          className="champ min-h-[88px] resize-y"
                          value={d.probleme}
                          onChange={(e) => choisir('probleme', e.target.value)}
                          placeholder="Ou décrivez le souci : bruit au freinage, voyant allumé…"
                          maxLength={300}
                        />
                      </label>
                    </Champ>
                    <Champ n="3" titre="Quand ?">
                      <Puces options={f.garage.quand} valeur={d.quand} onChoix={(v) => choisir('quand', v)} />
                    </Champ>
                    <Champ n="4" titre="Vous">
                      <div className="sm:max-w-[50%]">
                        <Texte label="Prénom" valeur={d.prenom} onChange={(v) => choisir('prenom', v)} placeholder="Votre prénom" auto="given-name" />
                      </div>
                    </Champ>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Récapitulatif */}
          <aside className="border-2 border-noir bg-noir p-5 text-blanc md:p-7 lg:sticky lg:top-[88px]" aria-live="polite">
            <div className="flex items-center justify-between gap-3">
              <p className="t-label text-jaune">Votre demande</p>
              <p className="t-label text-blanc/50">
                {remplis}/{recap.length}
              </p>
            </div>
            <div className="mt-3 h-[6px] bg-bitume">
              <motion.div className="h-full bg-jaune" animate={{ width: `${(remplis / recap.length) * 100}%` }} transition={{ duration: 0.45, ease }} />
            </div>
            <dl className="mt-5 flex flex-col">
              {recap.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b border-bitume py-2.5 text-[14px]">
                  <dt className="flex-none text-blanc/55">{k}</dt>
                  <dd className={`min-w-0 text-right font-bold break-words ${v ? 'text-blanc' : 'text-blanc/30'}`}>{v || '—'}</dd>
                </div>
              ))}
            </dl>

            <a
              href={ok ? lienWhatsApp(message(d)) : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!ok}
              onClick={(e) => !ok && e.preventDefault()}
              className={`btn btn-jaune sur-noir mt-6 w-full ${ok ? '' : 'pointer-events-none opacity-40 shadow-none'}`}
            >
              <IconeMessage size={18} />
              {ok ? f.bouton : f.incomplet}
            </a>
            <p className="mt-4 text-[12.5px] leading-[1.5] text-blanc/55">{f.note}</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

function Champ({ n, titre, children }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 flex items-center gap-3 text-[15px] font-extrabold">
        <span className="t-titre grid h-7 w-7 place-items-center bg-noir text-[17px] leading-none text-jaune">{n}</span>
        {titre}
      </legend>
      {children}
    </fieldset>
  )
}

function Puces({ options, valeur, onChoix }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} type="button" className="puce" aria-pressed={valeur === o} onClick={() => onChoix(valeur === o ? null : o)}>
          {o}
        </button>
      ))}
    </div>
  )
}

function Texte({ label, valeur, onChange, placeholder, auto }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] font-bold text-ardoise">{label}</span>
      <input className="champ" value={valeur} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={auto} maxLength={40} />
    </label>
  )
}
