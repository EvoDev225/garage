import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '../config.js'
import { useDemande } from '../demande.jsx'
import { Fleche, Lignes, ease, sec } from './ui.jsx'

function useOrdinateur() {
  const q = '(min-width: 768px)'
  const [ok, setOk] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const f = () => setOk(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return ok
}

// SIGNATURE : la ligne jaune descend, puis l'accueil s'ouvre en deux de part et d'autre de la ligne.
// Au survol (ordinateur), la moitié visée s'élargit et la ligne glisse avec elle.
export default function Hero() {
  const h = config.hero
  const ordi = useOrdinateur()
  const [survol, setSurvol] = useState(null)
  const { allerALaDemande } = useDemande()

  const largeur = (cote) => (!ordi || !survol ? 1 : survol === cote ? 1.38 : 1)

  return (
    <section id="haut" className="relative flex min-h-[calc(100svh-94px)] flex-col overflow-hidden bg-noir md:h-[calc(100svh-94px)] md:min-h-[600px] md:flex-row lg:h-[100svh]" aria-label="Accueil">
      <Moitie
        cote="ecole"
        d={h.ecole}
        ordi={ordi}
        grow={largeur('ecole')}
        onSurvol={setSurvol}
        onClic={() => allerALaDemande('ecole')}
      />

      {/* la ligne jaune */}
      <div className="relative z-20 flex-none bg-noir md:w-[14px]" aria-hidden="true">
        <motion.div
          className={`absolute ${ordi ? 'pointilles-v inset-y-0 left-[3px] w-[8px]' : 'pointilles-h inset-x-0 top-[2px] h-[8px]'}`}
          style={{ transformOrigin: ordi ? '50% 0%' : '0% 50%' }}
          initial={ordi ? { scaleY: 0 } : { scaleX: 0 }}
          animate={ordi ? { scaleY: 1 } : { scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: sec }}
        />
        <div className={ordi ? 'h-full' : 'h-[12px]'} />
        {/* pastille posée sur la ligne */}
        <motion.span
          className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 md:top-[22%] items-center gap-2 border-2 border-jaune bg-noir px-3 py-2 text-[11px] font-extrabold tracking-[0.16em] whitespace-nowrap text-jaune uppercase max-md:left-auto max-md:right-[var(--gouttiere)] max-md:translate-x-0"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.6, ease }}
        >
          {h.pastille[0]}
          <span className="h-1.5 w-1.5 bg-jaune" />
          {h.pastille[1]}
        </motion.span>
      </div>

      <Moitie
        cote="garage"
        d={h.garage}
        ordi={ordi}
        grow={largeur('garage')}
        onSurvol={setSurvol}
        onClic={() => allerALaDemande('garage')}
      />
    </section>
  )
}

function Moitie({ cote, d, ordi, grow, onSurvol, onClic }) {
  const gauche = cote === 'ecole'
  // chaque moitié s'ouvre depuis la ligne
  const ferme = ordi ? (gauche ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)') : gauche ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)'
  const delai = 0.72

  return (
    <motion.div
      className="relative flex-1 overflow-hidden md:min-h-0"
      style={{ flexGrow: grow, transition: 'flex-grow 0.75s cubic-bezier(0.16,1,0.3,1)' }}
      initial={{ clipPath: ferme }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: 0.85, delay: delai, ease: sec }}
      onMouseEnter={() => onSurvol(cote)}
      onMouseLeave={() => onSurvol(null)}
    >
      <motion.img
        src={d.image}
        alt={d.alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: d.position }}
        initial={{ scale: 1.28 }}
        animate={{ scale: 1.04 }}
        transition={{ duration: 1.9, delay: delai, ease }}
      />
      {/* voile pour la lisibilité : sombre en bas, léger en haut */}
      <div className="grain absolute inset-0 bg-[linear-gradient(to_top,rgb(11_11_11/0.94)_0%,rgb(11_11_11/0.62)_46%,rgb(11_11_11/0.28)_100%)]" />

      <div className={`relative flex h-full flex-col justify-end gouttiere pb-7 md:pb-12 ${gauche ? 'pt-[92px]' : 'pt-6'} md:pt-[90px]`}>
        <motion.p
          className="t-label flex items-center gap-3 text-jaune"
          initial={{ opacity: 0, x: gauche ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 1.25, ease }}
        >
          <span className="t-titre text-[22px] tracking-normal">{d.numero}</span>
          <span className="h-[2px] w-8 bg-jaune" />
          {d.label}
        </motion.p>

        <Lignes
          as={gauche ? 'h1' : 'h2'}
          auto
          lignes={d.titre}
          delai={1.3}
          className="t-titre mt-3 text-[clamp(52px,14vw,72px)] text-blanc md:text-[clamp(72px,8.2vw,148px)] [&>span:last-child]:text-jaune"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.85, ease }}
          className="mt-4 md:mt-6"
        >
          <p className="hidden max-w-[400px] leading-[1.55] text-blanc/80 md:block md:text-[16px]">{d.texte}</p>
          <button type="button" onClick={onClic} className={`btn sur-noir mt-4 md:mt-6 ${gauche ? 'btn-jaune' : 'btn-blanc'}`}>
            {d.bouton}
            <Fleche size={16} />
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
