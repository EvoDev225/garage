import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export const ease = [0.16, 1, 0.3, 1]
export const sec = [0.7, 0, 0.2, 1] // coup sec, pour les ouvertures
export const vue = { once: true, margin: '0px 0px -10% 0px' }

export function Reveal({ children, delay = 0, y = 28, x = 0, className = '', as = 'div', ...rest }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={vue}
      transition={{ duration: 0.7, delay, ease }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

// Lignes de titre qui montent derrière un masque. Avec `auto`, l'animation part au chargement (accueil).
export function Lignes({ lignes, className = '', as = 'h2', delai = 0, id, auto = false }) {
  const Comp = motion[as]
  const declenche = auto ? { animate: 'vu' } : { whileInView: 'vu', viewport: vue }
  return (
    <Comp id={id} className={className} initial="cache" {...declenche}>
      {lignes.filter(Boolean).map((l, i, tout) => (
        <span key={i} className="block overflow-hidden pt-[0.06em] pb-[0.02em]">
          <motion.span
            className="block"
            variants={{ cache: { y: '110%' }, vu: { y: 0 } }}
            transition={{ duration: 0.75, delay: delai + i * 0.09, ease }}
          >
            {l}
            {/* espace pour les lecteurs d'écran entre deux lignes */}
            {i < tout.length - 1 && <span className="sr-only"> </span>}
          </motion.span>
        </span>
      ))}
    </Comp>
  )
}

// Photo qui se découvre en balayage latéral (coup sec), avec un léger dézoom
export function PhotoBalayage({ src, alt, className = '', position = '50% 50%', delai = 0, depuis = 'gauche' }) {
  const ferme = depuis === 'gauche' ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)'
  return (
    <motion.div
      className={`grain relative overflow-hidden bg-asphalte ${className}`}
      initial={{ clipPath: ferme }}
      whileInView={{ clipPath: 'inset(0 0% 0 0%)' }}
      viewport={vue}
      transition={{ duration: 0.9, delay: delai, ease: sec }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        style={{ objectPosition: position }}
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={vue}
        transition={{ duration: 1.4, delay: delai, ease }}
      />
    </motion.div>
  )
}

// Compteur qui monte jusqu'à sa valeur quand il entre dans l'écran
export function Compteur({ valeur, suffixe = '', className = '' }) {
  const ref = useRef(null)
  const vu = useInView(ref, vue)
  const reduit = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!vu) return
    if (reduit) return setN(valeur)
    const c = animate(0, valeur, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [vu, valeur, reduit])
  const texte = n.toLocaleString('fr-FR').replace(/ /g, ' ')
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {texte}
      {suffixe}
    </span>
  )
}

/* ---------- Icônes (SVG en ligne) ---------- */

export const Fleche = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" className={className} aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

export const FlecheDiag = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" className={className} aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
)

export const IconeTel = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </svg>
)

export const IconeMessage = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 4h16v12H9l-5 4z" />
    <path d="M8 9h8M8 12h5" />
  </svg>
)

export const IconePlus = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" className={className} aria-hidden="true">
    <path d="M12 4v16M4 12h16" />
  </svg>
)

export const IconeCoche = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" className={className} aria-hidden="true">
    <path d="M4 12l5 5L20 6" />
  </svg>
)

// Losange plein, utilisé comme séparateur dans le bandeau
export const Losange = ({ size = 14, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" className={className} aria-hidden="true">
    <path d="M7 0l7 7-7 7-7-7z" fill="currentColor" />
  </svg>
)

export const Etoiles = ({ className = '' }) => (
  <span className={`flex gap-0.5 ${className}`} aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3 7 7 .6-5.3 4.7L18.2 22 12 18l-6.2 4 1.5-7.7L2 9.6 9 9z" />
      </svg>
    ))}
  </span>
)

// Petite voiture vue de dessus (pour le parcours)
export const Voiture = ({ className = '' }) => (
  <svg viewBox="0 0 48 26" className={className} aria-hidden="true">
    <rect x="2" y="3" width="44" height="20" fill="var(--c-jaune)" stroke="var(--c-noir)" strokeWidth="2.5" />
    <rect x="28" y="6" width="9" height="14" fill="var(--c-noir)" />
    <rect x="9" y="6" width="7" height="14" fill="var(--c-noir)" />
    <rect x="42" y="5" width="3" height="4" fill="var(--c-blanc)" />
    <rect x="42" y="17" width="3" height="4" fill="var(--c-blanc)" />
  </svg>
)

// Logo : carré jaune traversé par trois pointillés + nom
export function Logo({ className = '', clair = true }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" fill="var(--c-jaune)" />
        <path d="M14 3h4v7h-4zM14 13h4v7h-4zM14 23h4v7h-4z" fill="var(--c-noir)" />
      </svg>
      <span className={`t-titre text-[25px] leading-none tracking-[0.01em] ${clair ? 'text-blanc' : 'text-noir'}`}>Ligne Jaune</span>
    </span>
  )
}

export function BadgeDemo({ texte, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 border-2 px-2.5 py-1 text-[10.5px] font-extrabold tracking-[0.14em] uppercase ${className}`}>
      <span className="clignote h-1.5 w-1.5 bg-current" aria-hidden="true" />
      {texte}
    </span>
  )
}
