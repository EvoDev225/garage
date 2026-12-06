import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '../config.js'
import { useDemande } from '../demande.jsx'
import { BadgeDemo, Fleche, IconeTel, Logo, ease } from './ui.jsx'

export default function Nav() {
  const [ouvert, setOuvert] = useState(false)
  const [fonce, setFonce] = useState(false)
  const { allerALaDemande } = useDemande()

  // fond plein dès qu'on quitte le haut de page
  useEffect(() => {
    const f = () => setFonce(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  // menu mobile : bloque le défilement, se ferme avec Échap
  useEffect(() => {
    document.body.style.overflow = ouvert ? 'hidden' : ''
    const k = (e) => e.key === 'Escape' && setOuvert(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [ouvert])

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-40 border-b-2 transition-colors duration-300 ${fonce ? 'border-jaune bg-noir' : 'border-transparent bg-noir/0'}`}
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: 2.0, ease }}
      >
        <nav className="gouttiere flex h-[66px] items-center justify-between gap-4" aria-label="Navigation principale">
          <a href="#haut" aria-label={`${config.marque.nom}, retour en haut`}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {config.navigation.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group relative text-[14px] font-bold text-blanc">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 bg-jaune transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
            <li>
              <BadgeDemo texte={config.demo} className="border-jaune/60 text-jaune" />
            </li>
          </ul>

          <div className="flex items-center gap-3">
            <a href={`tel:${config.contact.telephoneLien}`} className="hidden items-center gap-2 text-[14px] font-bold text-blanc xl:flex">
              <IconeTel size={16} className="text-jaune" />
              {config.contact.telephone}
            </a>
            <button type="button" onClick={() => allerALaDemande()} className="btn btn-jaune sur-noir hidden px-5 py-3 text-[13.5px] md:inline-flex">
              {config.boutonNav}
              <Fleche size={15} />
            </button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center border-2 border-jaune text-jaune lg:hidden"
              aria-label="Ouvrir le menu"
              aria-expanded={ouvert}
              onClick={() => setOuvert(true)}
            >
              <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
                <path d="M0 1h20M0 7h20M0 13h12" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {ouvert && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-jaune text-noir"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="gouttiere flex h-[66px] items-center justify-between">
              <Logo clair={false} />
              <button type="button" className="grid h-11 w-11 place-items-center border-2 border-noir" aria-label="Fermer le menu" onClick={() => setOuvert(false)}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.6" />
                </svg>
              </button>
            </div>
            <ul className="gouttiere mt-6 flex flex-col">
              {config.navigation.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease }}
                  className="border-b-2 border-noir"
                >
                  <a href={l.href} onClick={() => setOuvert(false)} className="t-titre flex items-center justify-between py-4 text-[56px]">
                    {l.label}
                    <Fleche size={28} />
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="gouttiere mt-auto flex flex-col gap-3 pb-8">
              <BadgeDemo texte={config.demo} className="self-start border-noir" />
              <button
                type="button"
                className="btn btn-noir w-full"
                onClick={() => {
                  setOuvert(false)
                  allerALaDemande()
                }}
              >
                {config.boutonNav}
                <Fleche size={16} />
              </button>
              <a href={`tel:${config.contact.telephoneLien}`} className="btn btn-blanc w-full">
                <IconeTel size={17} />
                {config.contact.telephone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
