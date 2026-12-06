import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// État partagé de la demande (inscription ou devis) : les boutons du site le remplissent, le formulaire l'envoie
const Ctx = createContext(null)

const vide = {
  onglet: 'ecole',
  // auto-école
  formule: null,
  creneau: null,
  // garage
  vehicule: null,
  services: [],
  quand: null,
  probleme: '',
  // commun
  prenom: '',
  quartier: '',
}

export function DemandeProvider({ children }) {
  const [demande, setDemande] = useState(vide)

  const choisir = useCallback((champ, valeur) => setDemande((d) => ({ ...d, [champ]: valeur })), [])

  const basculerService = useCallback(
    (id) =>
      setDemande((d) => ({
        ...d,
        services: d.services.includes(id) ? d.services.filter((s) => s !== id) : [...d.services, id],
      })),
    [],
  )

  // Depuis un bouton du site : ouvre le bon onglet, pré-remplit, puis descend au formulaire
  const allerALaDemande = useCallback((onglet, champ, valeur) => {
    setDemande((d) => {
      const suite = { ...d, onglet: onglet || d.onglet }
      if (champ === 'services') {
        if (!d.services.includes(valeur)) suite.services = [...d.services, valeur]
      } else if (champ) suite[champ] = valeur
      return suite
    })
    requestAnimationFrame(() => document.getElementById('demande')?.scrollIntoView({ behavior: 'smooth' }))
  }, [])

  const valeur = useMemo(
    () => ({ demande, choisir, basculerService, allerALaDemande }),
    [demande, choisir, basculerService, allerALaDemande],
  )
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>
}

export const useDemande = () => useContext(Ctx)
