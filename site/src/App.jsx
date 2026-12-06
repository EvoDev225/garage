import AutoEcole from './components/AutoEcole.jsx'
import Avis from './components/Avis.jsx'
import { Bandeau, Chiffres } from './components/Bandeau.jsx'
import Demande from './components/Demande.jsx'
import { Fin, Flottants, Footer } from './components/Fin.jsx'
import Garage from './components/Garage.jsx'
import Hero from './components/Hero.jsx'
import Infos from './components/Infos.jsx'
import Nav from './components/Nav.jsx'

export default function App() {
  return (
    <>
      <a href="#auto-ecole" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-jaune focus:px-4 focus:py-2 focus:font-bold focus:text-noir">
        Aller au contenu
      </a>
      <Nav />
      <main>
        <Hero />
        <Bandeau />
        <Chiffres />
        <AutoEcole />
        <Garage />
        <Demande />
        <Avis />
        <Infos />
        <Fin />
      </main>
      <Footer />
      <Flottants />
    </>
  )
}
