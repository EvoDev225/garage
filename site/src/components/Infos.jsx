import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '../config.js'
import { Fleche, IconePlus, IconeTel, Lignes, Reveal, ease } from './ui.jsx'

// 0 = dimanche … 6 = samedi ; la liste des horaires commence au lundi
const indexListe = (jour) => (jour + 6) % 7

function useMaintenant() {
  const [d, setD] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setD(new Date()), 60000)
    return () => clearInterval(t)
  }, [])
  return d
}

export default function Infos() {
  const f = config.infos
  const maintenant = useMaintenant()
  const plage = f.ouverture[maintenant.getDay()]
  const heure = maintenant.getHours() + maintenant.getMinutes() / 60
  const ouvert = !!plage && heure >= plage[0] && heure < plage[1]
  const aujourdhui = indexListe(maintenant.getDay())
  const [question, setQuestion] = useState(0)

  return (
    <section id="infos" className="bg-noir py-20 md:py-28" aria-labelledby="titre-infos">
      <div className="gouttiere">
        <Reveal as="p" className="t-label flex items-center gap-3 text-jaune">
          <span className="h-3 w-3 bg-jaune" />
          {f.label}
        </Reveal>
        <Lignes
          id="titre-infos"
          lignes={f.titre}
          className="t-titre mt-4 text-[clamp(58px,15vw,92px)] text-blanc md:text-[clamp(92px,9vw,150px)] [&>span:last-child]:text-jaune"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.15fr]">
          {/* Horaires */}
          <Reveal className="border-2 border-bitume bg-asphalte p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="t-titre text-[40px] text-blanc">Horaires</h3>
              <p className={`flex items-center gap-2 border-2 px-3 py-1.5 text-[12.5px] font-extrabold ${ouvert ? 'border-jaune text-jaune' : 'border-bitume text-gris'}`}>
                <span className={`h-2 w-2 ${ouvert ? 'clignote bg-jaune' : 'bg-gris'}`} />
                {ouvert ? f.ouvert : f.ferme}
              </p>
            </div>
            <ul className="mt-6">
              {f.horaires.map((h, i) => (
                <li
                  key={h.jour}
                  className={`flex justify-between gap-4 border-b border-bitume px-3 py-3 text-[15px] ${i === aujourdhui ? 'border-transparent bg-jaune font-extrabold text-noir' : 'font-semibold text-blanc/80'}`}
                >
                  <span>{h.jour}</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>{h.heures}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Adresse */}
          <Reveal delay={0.08} className="fond-jaune flex flex-col border-2 border-jaune bg-jaune p-6 text-noir md:p-8">
            <p className="t-label">{config.contact.ville}</p>
            <h3 className="t-titre mt-3 text-[clamp(48px,12vw,64px)] md:text-[76px]">{config.contact.adresse}</h3>
            <p className="mt-3 text-[15px] font-semibold">{config.contact.repere}</p>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Angr%C3%A9+Cocody+Abidjan"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-noir"
              >
                {f.plan}
                <Fleche size={16} />
              </a>
              <a href={`tel:${config.contact.telephoneLien}`} className="btn btn-blanc">
                <IconeTel size={17} />
                {config.contact.telephone}
              </a>
            </div>
          </Reveal>
        </div>

        {/* FAQ */}
        <div id="faq" className="mt-16 grid gap-8 md:mt-20 lg:grid-cols-[0.8fr_1.2fr]">
          <Lignes as="h3" lignes={['Questions', 'fréquentes']} className="t-titre text-[clamp(44px,11vw,64px)] text-blanc md:text-[80px]" />
          <ul className="border-t-2 border-bitume">
            {f.faq.map((item, i) => {
              const actif = question === i
              return (
                <li key={item.q} className="border-b-2 border-bitume">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-5 py-5 text-left text-[16.5px] font-bold text-blanc md:text-[18px]"
                    aria-expanded={actif}
                    onClick={() => setQuestion(actif ? -1 : i)}
                  >
                    {item.q}
                    <span className={`grid h-9 w-9 flex-none place-items-center border-2 transition-colors ${actif ? 'border-jaune bg-jaune text-noir' : 'border-blanc/40 text-blanc'}`}>
                      <IconePlus size={14} className={`transition-transform duration-300 ${actif ? 'rotate-45' : ''}`} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {actif && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[620px] pb-6 text-[15.5px] leading-[1.6] font-medium text-blanc/70">{item.r}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
