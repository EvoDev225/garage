import config from '../config.js'
import { Compteur, Losange, Reveal } from './ui.jsx'

// Bandeau jaune incliné qui défile, juste sous l'accueil
export function Bandeau() {
  const mots = [...config.bandeau, ...config.bandeau]
  return (
    <section aria-label="Prestations" className="relative z-10 overflow-hidden bg-noir py-9 md:py-12">
      <div className="danger absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="-mx-[4vw] -rotate-2 border-y-2 border-noir bg-jaune py-3.5 md:py-4">
        <ul className="defile flex w-max items-center gap-7 pl-7 text-noir" aria-hidden="false">
          {mots.map((m, i) => (
            <li key={i} className="flex items-center gap-7" aria-hidden={i >= config.bandeau.length}>
              <span className="t-titre text-[30px] leading-none whitespace-nowrap md:text-[40px]">{m}</span>
              <Losange size={14} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Chiffres() {
  return (
    <section className="gouttiere bg-noir pb-16 md:pb-24" aria-label="Quelques chiffres">
      <ul className="grid grid-cols-2 border-t-2 border-l-2 border-bitume lg:grid-cols-4">
        {config.chiffres.map((c, i) => (
          <Reveal as="li" key={c.label} delay={i * 0.08} className="border-r-2 border-b-2 border-bitume p-5 md:p-8">
            <Compteur valeur={c.valeur} suffixe={c.suffixe} className="t-titre block text-[clamp(54px,14vw,72px)] text-jaune md:text-[clamp(72px,7.4vw,118px)]" />
            <p className="mt-3 max-w-[220px] text-[13.5px] font-semibold leading-[1.4] text-gris md:text-[15px]">{c.label}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
