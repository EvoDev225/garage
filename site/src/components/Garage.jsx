import config from '../config.js'
import { useDemande } from '../demande.jsx'
import { Fleche, IconeCoche, IconePlus, Lignes, Reveal } from './ui.jsx'

export default function Garage() {
  const g = config.garage
  const { demande, basculerService, allerALaDemande } = useDemande()

  return (
    <section id="garage" className="bg-noir py-20 md:py-28" aria-labelledby="titre-garage">
      <div className="gouttiere">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <Reveal as="p" className="t-label flex items-center gap-3 text-jaune">
              <span className="h-3 w-3 bg-jaune" />
              02 — {g.label}
            </Reveal>
            <Lignes
              id="titre-garage"
              lignes={g.titre}
              className="t-titre mt-4 text-[clamp(60px,16vw,96px)] text-blanc md:text-[clamp(96px,9.6vw,168px)] [&>span:last-child]:text-jaune"
            />
          </div>
          <Reveal as="p" delay={0.1} className="max-w-[470px] text-[16px] leading-[1.6] font-medium text-blanc/70 md:text-[17px]">
            {g.texte}
          </Reveal>
        </div>

        {/* Prestations */}
        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {g.services.map((s, i) => {
            const pris = demande.services.includes(s.id)
            return (
              <Reveal
                as="li"
                key={s.id}
                delay={(i % 3) * 0.08}
                className={`group flex flex-col border-2 bg-asphalte transition-colors duration-200 ${pris ? 'border-jaune' : 'border-bitume hover:border-blanc/40'}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover grayscale-[35%] transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.06] group-hover:grayscale-0"
                    style={{ objectPosition: s.position }}
                  />
                  <span className="t-titre absolute top-0 left-0 bg-jaune px-3 py-1.5 text-[22px] leading-none text-noir">0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="t-titre text-[36px] text-blanc md:text-[40px]">{s.nom}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.5] font-medium text-blanc/65">{s.texte}</p>
                  <button
                    type="button"
                    onClick={() => basculerService(s.id)}
                    aria-pressed={pris}
                    className={`mt-5 flex items-center justify-center gap-2 self-start border-2 px-4 py-2.5 text-[13.5px] font-extrabold transition-colors ${
                      pris ? 'border-jaune bg-jaune text-noir' : 'border-blanc/70 text-blanc hover:border-jaune hover:text-jaune'
                    }`}
                  >
                    {pris ? <IconeCoche size={14} /> : <IconePlus size={13} />}
                    {pris ? g.ajoute : g.ajouter}
                  </button>
                </div>
              </Reveal>
            )
          })}
        </ul>

        {/* 3 étapes */}
        <div className="mt-16 grid gap-px border-2 border-jaune bg-jaune md:mt-20 md:grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]">
          {g.etapes.map((s, i) => (
            <Reveal key={s.titre} delay={i * 0.08} className="flex gap-4 bg-noir p-5 md:p-7">
              <span className="t-titre text-[64px] leading-[0.8] text-jaune md:text-[80px]">{i + 1}</span>
              <span>
                <span className="t-titre block text-[28px] text-blanc md:text-[32px]">{s.titre}</span>
                <span className="mt-1 block text-[14px] leading-[1.45] font-medium text-blanc/65">{s.texte}</span>
              </span>
            </Reveal>
          ))}
          <button
            type="button"
            onClick={() => allerALaDemande('garage')}
            className="group flex items-center justify-center gap-3 bg-jaune px-8 py-6 text-[15px] font-extrabold text-noir md:col-span-3 lg:col-span-1"
          >
            Demander un devis
            <Fleche size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  )
}
