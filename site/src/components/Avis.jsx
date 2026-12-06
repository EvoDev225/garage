import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import config from '../config.js'
import { Etoiles, Lignes, Reveal, ease } from './ui.jsx'

export default function Avis() {
  const a = config.avis
  const [filtre, setFiltre] = useState('tout')
  const liste = a.liste.filter((x) => filtre === 'tout' || x.type === filtre)

  return (
    <section id="avis" className="fond-craie bg-craie py-20 text-noir md:py-28" aria-labelledby="titre-avis">
      <div className="gouttiere">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal as="p" className="t-label flex items-center gap-3">
              <span className="h-3 w-3 bg-noir" />
              {a.label}
            </Reveal>
            <Lignes id="titre-avis" lignes={a.titre} className="t-titre mt-4 text-[clamp(58px,15vw,92px)] md:text-[clamp(92px,9vw,150px)]" />
          </div>
          <Reveal delay={0.1} className="flex items-center gap-4 border-2 border-noir bg-jaune px-5 py-4 shadow-[6px_6px_0_var(--c-noir)]">
            <span className="t-titre text-[64px] leading-none">{a.note}</span>
            <span>
              <Etoiles />
              <span className="mt-1 block text-[13px] font-bold">{a.total}</span>
            </span>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filtrer les avis">
          {a.filtres.map((f) => (
            <button key={f.id} type="button" className="puce" aria-pressed={filtre === f.id} onClick={() => setFiltre(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {liste.map((x) => (
              <motion.li
                layout
                key={x.nom}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease }}
                className="flex flex-col border-2 border-noir bg-blanc p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <Etoiles className="text-noir" />
                  <span className={`px-2.5 py-1 text-[11px] font-extrabold tracking-[0.12em] uppercase ${x.type === 'ecole' ? 'bg-jaune text-noir' : 'bg-noir text-jaune'}`}>
                    {x.type === 'ecole' ? 'Auto-école' : 'Garage'}
                  </span>
                </div>
                <blockquote className="mt-4 text-[16.5px] leading-[1.55] font-semibold">« {x.texte} »</blockquote>
                <p className="mt-auto pt-5 text-[13.5px] font-bold text-ardoise">
                  {x.nom} · {x.lieu}
                </p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
