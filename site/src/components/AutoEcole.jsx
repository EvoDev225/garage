import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import config from '../config.js'
import { useDemande } from '../demande.jsx'
import { Fleche, Lignes, PhotoBalayage, Reveal, Voiture } from './ui.jsx'

export default function AutoEcole() {
  const e = config.ecole
  const { allerALaDemande } = useDemande()

  return (
    <section id="auto-ecole" className="fond-craie bg-craie py-20 text-noir md:py-28" aria-labelledby="titre-ecole">
      <div className="gouttiere">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <Reveal as="p" className="t-label flex items-center gap-3">
              <span className="h-3 w-3 bg-noir" />
              01 — {e.label}
            </Reveal>
            <Lignes id="titre-ecole" lignes={e.titre} className="t-titre mt-4 text-[clamp(60px,16vw,96px)] md:text-[clamp(96px,9.6vw,168px)]" />
          </div>
          <Reveal as="p" delay={0.1} className="max-w-[470px] text-[16px] leading-[1.6] font-medium text-ardoise md:text-[17px]">
            {e.texte}
          </Reveal>
        </div>

        {/* Formules */}
        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 xl:grid-cols-4">
          {e.formules.map((f, i) => (
            <Reveal
              as="li"
              key={f.id}
              delay={(i % 4) * 0.08}
              className="group flex flex-col border-2 border-noir bg-blanc p-6 shadow-[6px_6px_0_var(--c-noir)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:bg-jaune hover:shadow-[9px_9px_0_var(--c-noir)]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="t-label text-ardoise group-hover:text-noir">{f.sous}</span>
                <span className="t-titre text-[22px] leading-none">0{i + 1}</span>
              </div>
              <h3 className="t-titre mt-3 text-[clamp(40px,12vw,52px)] md:text-[48px] xl:flex xl:min-h-[1.72em] xl:items-end xl:text-[clamp(40px,3.4vw,52px)]">{f.nom}</h3>
              <ul className="mt-5 flex flex-col gap-2.5 text-[14.5px] font-semibold">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-[7px] h-2 w-2 flex-none bg-jaune ring-2 ring-noir group-hover:bg-noir" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 pb-5 text-[13px] font-semibold text-ardoise group-hover:text-noir">{f.duree}</p>
              <div className="mt-auto flex items-center justify-between gap-3 border-t-2 border-noir pt-4">
                <span className="text-[13px] font-extrabold tracking-[0.06em] uppercase">{e.tarif}</span>
                <button
                  type="button"
                  onClick={() => allerALaDemande('ecole', 'formule', f.nom === 'Permis A' ? 'Permis A moto' : f.nom)}
                  className="flex items-center gap-2 bg-noir px-3.5 py-2.5 text-[13px] font-extrabold text-jaune"
                  aria-label={`Choisir la formule ${f.nom}`}
                >
                  Choisir
                  <Fleche size={14} />
                </button>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      <Parcours />

      {/* Mosaïque */}
      <div className="gouttiere mt-14 grid gap-4 md:mt-20 md:grid-cols-[1.1fr_1fr_0.8fr] md:gap-5">
        {e.photos.map((p, i) => (
          <PhotoBalayage
            key={p.src}
            src={p.src}
            alt={p.alt}
            position={p.position}
            delai={i * 0.12}
            className={`border-2 border-noir ${i === 0 ? 'aspect-[4/5] md:aspect-auto md:h-[460px]' : 'aspect-[4/3] md:aspect-auto md:h-[460px]'}`}
          />
        ))}
      </div>
    </section>
  )
}

// Le parcours du permis : une route dont le marquage se dessine au scroll, une petite voiture suit
function Parcours() {
  const e = config.ecole
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const x = useTransform(p, [0, 1], ['0%', '100%'])
  const largeur = useTransform(p, [0, 1], ['0%', '100%'])

  return (
    <div ref={ref} className="gouttiere mt-20 md:mt-28">
      <div className="flex items-end justify-between gap-6">
        <Lignes as="h3" lignes={[e.parcoursTitre]} className="t-titre text-[clamp(44px,11vw,64px)] md:text-[88px]" />
        <Reveal as="p" className="t-label hidden text-ardoise md:block">
          4 étapes
        </Reveal>
      </div>

      {/* Ordinateur : route horizontale */}
      <div className="relative mt-8 hidden md:block">
        <div className="relative h-[88px] border-y-4 border-noir bg-noir">
          <div className="absolute inset-x-6 top-1/2 h-[6px] -translate-y-1/2 opacity-25">
            <div className="h-full w-full bg-[linear-gradient(to_right,var(--c-jaune)_0_62%,transparent_62%_100%)] bg-[length:72px_100%]" />
          </div>
          <motion.div className="absolute top-1/2 left-6 h-[6px] -translate-y-1/2 overflow-hidden" style={{ width: largeur, maxWidth: 'calc(100% - 48px)' }}>
            <div className="h-full w-[2000px] bg-[linear-gradient(to_right,var(--c-jaune)_0_62%,transparent_62%_100%)] bg-[length:72px_100%]" />
          </motion.div>
          <div className="absolute inset-y-0 right-[54px] left-6">
            <motion.div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: x }}>
              <Voiture className="w-[54px]" />
            </motion.div>
          </div>
        </div>
        <ol className="mt-6 grid grid-cols-4 gap-6">
          {e.parcours.map((s, i) => (
            <Reveal as="li" key={s.titre} delay={i * 0.08} className="border-l-4 border-noir pl-4">
              <span className="t-titre text-[20px] text-ardoise">Étape {i + 1}</span>
              <h4 className="t-titre mt-1 text-[38px] lg:text-[44px]">{s.titre}</h4>
              <p className="mt-2 max-w-[260px] text-[14.5px] leading-[1.5] font-medium text-ardoise">{s.texte}</p>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* Téléphone : route verticale */}
      <div className="relative mt-8 md:hidden">
        <div className="absolute top-0 bottom-0 left-0 w-[44px] bg-noir">
          <motion.div className="absolute top-3 left-1/2 w-[5px] -translate-x-1/2 overflow-hidden" style={{ height: largeur, maxHeight: 'calc(100% - 24px)' }}>
            <div className="h-[2000px] w-full bg-[linear-gradient(to_bottom,var(--c-jaune)_0_62%,transparent_62%_100%)] bg-[length:100%_48px]" />
          </motion.div>
        </div>
        <ol className="flex flex-col gap-8 pl-[64px]">
          {e.parcours.map((s, i) => (
            <Reveal as="li" key={s.titre} delay={0.05} x={-16} y={0}>
              <span className="t-titre text-[18px] text-ardoise">Étape {i + 1}</span>
              <h4 className="t-titre mt-1 text-[40px]">{s.titre}</h4>
              <p className="mt-1.5 text-[14.5px] leading-[1.5] font-medium text-ardoise">{s.texte}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  )
}
