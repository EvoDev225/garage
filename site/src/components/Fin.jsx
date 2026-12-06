import config, { lienWhatsApp } from '../config.js'
import { useDemande } from '../demande.jsx'
import { BadgeDemo, Fleche, IconeMessage, IconeTel, Lignes, Logo, Reveal } from './ui.jsx'

export function Fin() {
  const f = config.fin
  return (
    <section id="contact" className="fond-jaune relative overflow-hidden bg-jaune py-20 text-noir md:py-28" aria-labelledby="titre-fin">
      {/* ligne pointillée noire qui traverse le bloc */}
      <div className="absolute inset-x-0 top-[46%] h-[8px] bg-[linear-gradient(to_right,var(--c-noir)_0_62%,transparent_62%_100%)] bg-[length:104px_100%] opacity-[0.12]" aria-hidden="true" />
      <div className="gouttiere relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Lignes id="titre-fin" lignes={f.titre} className="t-titre text-[clamp(60px,16vw,96px)] md:text-[clamp(100px,10.5vw,184px)]" />
          <Reveal as="p" delay={0.15} className="mt-6 max-w-[460px] text-[16.5px] leading-[1.55] font-semibold">
            {f.texte}
          </Reveal>
        </div>
        <Reveal delay={0.2} className="flex flex-col gap-4 sm:flex-row lg:flex-col">
          <a href={lienWhatsApp(f.message)} target="_blank" rel="noopener noreferrer" className="btn btn-noir px-7 py-5 text-[15.5px] lg:min-w-[320px]">
            <IconeMessage size={19} />
            Écrire sur WhatsApp
          </a>
          <a href={`tel:${config.contact.telephoneLien}`} className="btn btn-blanc px-7 py-5 text-[15.5px]">
            <IconeTel size={18} />
            {config.contact.telephone}
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const f = config.footer
  return (
    <footer className="bg-noir pb-[96px] lg:pb-0">
      <div className="danger" aria-hidden="true" />
      <div className="gouttiere pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-5 max-w-[340px] text-[14.5px] leading-[1.6] font-medium text-blanc/60">{f.texte}</p>
          </div>
          {f.colonnes.map((col) => (
            <div key={col.titre}>
              <p className="t-label text-jaune">{col.titre}</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[14.5px] font-medium text-blanc/70">
                {col.liens.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <p className="t-label text-jaune">Contact</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14.5px] font-medium text-blanc/70">
              <li>{config.contact.adresse}</li>
              <li>{config.contact.ville}</li>
              <li>
                <a href={`tel:${config.contact.telephoneLien}`} className="hover:text-jaune">
                  {config.contact.telephone}
                </a>
              </li>
              <li>{config.contact.email}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mot-symbole sur toute la largeur, coupé par la ligne jaune */}
      <div className="gouttiere relative mt-12 overflow-hidden [container-type:inline-size] md:mt-16" aria-hidden="true">
        {/* taille calée sur la largeur du conteneur : le mot tient toujours, centré */}
        <p className="t-titre flex justify-center gap-[0.2em] text-[21cqw] leading-[0.78] whitespace-nowrap text-jaune select-none">
          {config.marque.motSymbole.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </p>
      </div>

      <div className="gouttiere mt-6 flex flex-col gap-3 border-t-2 border-bitume py-6 text-[12.5px] font-semibold text-blanc/50 md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} {config.marque.nom} · {f.mentions}
        </span>
        <BadgeDemo texte={config.demo} className="self-start border-jaune/50 text-jaune md:self-auto" />
      </div>
    </footer>
  )
}

// Barre fixe en bas sur téléphone, et rappel du devis sur ordinateur quand des prestations sont choisies
export function Flottants() {
  const { demande, allerALaDemande } = useDemande()
  const n = demande.services.length
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-jaune bg-noir px-3 pt-2 pb-[max(10px,env(safe-area-inset-bottom))] lg:hidden">
        <p className="mb-2 flex items-center justify-center gap-2 text-[10.5px] font-extrabold tracking-[0.14em] text-jaune/80 uppercase">
          <span className="clignote h-1.5 w-1.5 bg-jaune" aria-hidden="true" />
          {config.demo}
        </p>
        <div className="grid grid-cols-[auto_1fr] gap-2.5">
          <a href={`tel:${config.contact.telephoneLien}`} className="flex items-center justify-center gap-2 border-2 border-blanc px-4 py-3 text-[14px] font-extrabold text-blanc">
            <IconeTel size={16} />
            Appeler
          </a>
          <button type="button" onClick={() => allerALaDemande(n ? 'garage' : undefined)} className="flex items-center justify-center gap-2 border-2 border-jaune bg-jaune px-4 py-3 text-[14px] font-extrabold text-noir">
            {n ? `Mon devis (${n})` : config.boutonNav}
            <Fleche size={15} />
          </button>
        </div>
      </div>

      {n > 0 && (
        <button
          type="button"
          onClick={() => allerALaDemande('garage')}
          className="btn btn-jaune sur-noir fixed right-6 bottom-6 z-30 hidden lg:inline-flex"
        >
          Mon devis · {n} prestation{n > 1 ? 's' : ''}
          <Fleche size={16} />
        </button>
      )}
    </>
  )
}
