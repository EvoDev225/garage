// Tout le contenu du site est ici : nom, couleurs, textes, prestations, avis, horaires.
// Pour un vrai client, on change ce fichier et les photos de public/images, rien d'autre.

const config = {
  marque: {
    nom: 'Ligne Jaune',
    activite: 'Auto-école & Garage',
    motSymbole: ['LIGNE', 'JAUNE'],
    quartier: 'Angré',
    depuis: 2012,
  },

  couleurs: {
    noir: '#0b0b0b',
    asphalte: '#161616',
    bitume: '#2a2a2a',
    jaune: '#ffd400',
    pale: '#fff3b0',
    craie: '#f3f0e8',
    gris: '#8f8f8f',
    ardoise: '#4a4a4a',
    blanc: '#ffffff',
  },

  contact: {
    telephone: '07 00 00 00 00',
    telephoneLien: '+2250700000000',
    whatsapp: '2250700000000',
    email: 'contact@lignejaune.demo',
    adresse: 'Rue des Pistes, Angré 8e tranche',
    ville: 'Cocody, Abidjan',
    repere: 'Grand portail jaune, à côté du terrain de foot',
  },

  demo: 'Site de démonstration',

  navigation: [
    { label: 'Auto-école', href: '#auto-ecole' },
    { label: 'Garage', href: '#garage' },
    { label: 'Avis', href: '#avis' },
    { label: 'Infos', href: '#infos' },
  ],
  boutonNav: 'Inscription / devis',

  hero: {
    pastille: ['Angré', '6 j/7'],
    ecole: {
      numero: '01',
      label: 'Auto-école',
      titre: ['Passez', 'le permis'],
      texte: 'Code, conduite, examen : un moniteur vous suit du premier cours jusqu’au permis en poche.',
      bouton: 'S’inscrire',
      image: '/images/eleve-volant.jpg',
      alt: 'Un élève au volant, son moniteur à côté de lui, vus de dos',
      position: '50% 40%',
    },
    garage: {
      numero: '02',
      label: 'Garage',
      titre: ['Roulez', 'serein'],
      texte: 'Vidange, freins, pneus, diagnostic : le devis d’abord, la réparation ensuite. Jamais de surprise.',
      bouton: 'Demander un devis',
      image: '/images/mains-cambouis.jpg',
      alt: 'Mains d’un mécanicien serrant une clé dans un moteur',
      position: '60% 50%',
    },
  },

  bandeau: [
    'Permis B',
    'Permis A moto',
    'Code de la route',
    'Perfectionnement',
    'Vidange',
    'Freins',
    'Pneus',
    'Diagnostic',
    'Climatisation',
    'Visite technique',
  ],

  chiffres: [
    { valeur: 87, suffixe: ' %', label: 'de réussite au premier passage' },
    { valeur: 2400, suffixe: '', label: 'permis obtenus depuis 2012' },
    { valeur: 12, suffixe: '', label: 'moniteurs et mécaniciens' },
    { valeur: 6, suffixe: ' j/7', label: 'ouvert du lundi au samedi' },
  ],

  ecole: {
    label: 'Auto-école',
    titre: ['Le permis,', 'sans détour'],
    texte: 'Des formules claires, des horaires qui suivent les vôtres et des voitures à double commande récentes. Vous choisissez, on s’occupe du reste.',
    formules: [
      {
        id: 'permis-b',
        nom: 'Permis B',
        sous: 'Voiture',
        points: ['Code en salle ou en ligne', 'Heures de conduite en double commande', 'Dossier et présentation à l’examen'],
        duree: 'Environ 2 à 3 mois',
      },
      {
        id: 'permis-a',
        nom: 'Permis A',
        sous: 'Moto',
        points: ['Plateau de maniabilité', 'Circulation en ville', 'Casque et équipement prêtés'],
        duree: 'Environ 6 à 8 semaines',
      },
      {
        id: 'code',
        nom: 'Code seul',
        sous: 'Théorie',
        points: ['Cours du soir et du samedi', 'Séries d’entraînement corrigées', 'Examen blanc chaque semaine'],
        duree: 'Environ 3 à 5 semaines',
      },
      {
        id: 'perfectionnement',
        nom: 'Remise à niveau',
        sous: 'Déjà permis',
        points: ['Reprise après une longue pause', 'Conduite de nuit et sur autoroute', 'Créneaux à la carte'],
        duree: 'À partir de 5 heures',
      },
    ],
    tarif: 'Tarif sur devis',
    parcoursTitre: 'Votre parcours',
    parcours: [
      { titre: 'Inscription', texte: 'Un message WhatsApp, une pièce d’identité, et votre dossier est ouvert.' },
      { titre: 'Code', texte: 'Cours du soir, séries corrigées et examens blancs jusqu’au jour J.' },
      { titre: 'Conduite', texte: 'Le même moniteur à chaque leçon, en ville, sur le plateau et de nuit.' },
      { titre: 'Examen', texte: 'On vous présente quand vous êtes prêt, pas avant. Puis : la route.' },
    ],
    photos: [
      { src: '/images/plateau-cones.jpg', alt: 'Plots de signalisation alignés sur une piste d’entraînement', position: '50% 50%' },
      { src: '/images/volant-mains.jpg', alt: 'Deux mains posées sur un volant', position: '50% 50%' },
      { src: '/images/casque-moto.jpg', alt: 'Motard casqué, visière fermée, au bord d’une route', position: '50% 40%' },
    ],
  },

  garage: {
    label: 'Garage',
    titre: ['Le garage,', 'sans surprise'],
    texte: 'Toutes marques, essence et diesel. On regarde, on vous envoie le devis sur WhatsApp, et on ne touche à rien sans votre accord.',
    services: [
      { id: 'vidange', nom: 'Vidange & filtres', texte: 'Huile, filtre à huile, filtre à air, niveaux.', image: '/images/moteur-cle.jpg', position: '50% 50%' },
      { id: 'freins', nom: 'Freins', texte: 'Plaquettes, disques, liquide de frein, contrôle complet.', image: '/images/frein.jpg', position: '55% 50%' },
      { id: 'pneus', nom: 'Pneus & géométrie', texte: 'Montage, équilibrage, parallélisme, crevaison.', image: '/images/demonte-pneu.jpg', position: '50% 60%' },
      { id: 'diagnostic', nom: 'Diagnostic', texte: 'Valise électronique, voyant allumé, panne électrique.', image: '/images/diagnostic.jpg', position: '40% 50%' },
      { id: 'clim', nom: 'Climatisation', texte: 'Recharge, recherche de fuite, odeurs, filtre habitacle.', image: '/images/courroies.jpg', position: '50% 50%' },
      { id: 'visite', nom: 'Visite technique', texte: 'Contrôle avant la visite, réparations, on vous y accompagne.', image: '/images/outils.jpg', position: '50% 45%' },
    ],
    ajouter: 'Ajouter au devis',
    ajoute: 'Dans le devis',
    etapes: [
      { titre: 'Vous décrivez', texte: 'Le véhicule, le souci, une photo si besoin.' },
      { titre: 'Devis sur WhatsApp', texte: 'Le prix et le délai, avant toute intervention.' },
      { titre: 'On répare', texte: 'Vous validez, on s’y met, vous récupérez la voiture.' },
    ],
  },

  demande: {
    label: 'Inscription & devis',
    titre: ['Un message,', 'et c’est parti'],
    texte: 'Remplissez en 30 secondes, on vous répond sur WhatsApp dans la journée.',
    onglets: { ecole: 'Inscription auto‑école', garage: 'Devis garage' },
    ecole: {
      formules: ['Permis B', 'Permis A moto', 'Code seul', 'Remise à niveau'],
      creneaux: ['En semaine, la journée', 'En semaine, le soir', 'Le samedi'],
    },
    garage: {
      vehicules: ['Citadine', 'Berline', 'SUV / 4x4', 'Utilitaire', 'Moto'],
      quand: ['Dès que possible', 'Cette semaine', 'La semaine prochaine'],
    },
    note: 'Tarifs communiqués sur devis, sans engagement.',
    bouton: 'Envoyer sur WhatsApp',
    incomplet: 'Complétez les champs pour envoyer',
    intro: { ecole: 'Bonjour Ligne Jaune, je souhaite m’inscrire à l’auto-école.', garage: 'Bonjour Ligne Jaune, je souhaite un devis pour mon véhicule.' },
    fin: 'Merci de me recontacter.',
  },

  avis: {
    label: 'Avis',
    titre: ['Ils roulent', 'avec nous'],
    note: '4,8',
    total: '520 avis',
    filtres: [
      { id: 'tout', label: 'Tout' },
      { id: 'ecole', label: 'Auto-école' },
      { id: 'garage', label: 'Garage' },
    ],
    liste: [
      { type: 'ecole', texte: 'Permis B eu du premier coup. Mon moniteur était patient, même quand je calais au feu rouge.', nom: 'Aïcha K.', lieu: 'Angré' },
      { type: 'garage', texte: 'Devis reçu sur WhatsApp en une heure, réparation faite le lendemain. Le prix annoncé, pas un franc de plus.', nom: 'Serge D.', lieu: 'Riviera 2' },
      { type: 'ecole', texte: 'Les cours du soir m’ont sauvé : je travaille la journée et j’ai eu mon code en un mois.', nom: 'Ismaël T.', lieu: 'Cocody' },
      { type: 'garage', texte: 'Ils m’ont montré les vieilles plaquettes avant de changer. Garage sérieux, je reviens pour la vidange.', nom: 'Mireille A.', lieu: 'Deux Plateaux' },
      { type: 'ecole', texte: 'Permis moto en sept semaines. Le plateau avec les plots, au début ça fait peur, puis ça devient facile.', nom: 'Junior B.', lieu: 'Angré' },
      { type: 'garage', texte: 'Voyant moteur allumé depuis des mois. Diagnostic en 20 minutes, problème réglé.', nom: 'Fatou S.', lieu: 'Bingerville' },
    ],
  },

  infos: {
    label: 'Infos pratiques',
    titre: ['Passez', 'nous voir'],
    horaires: [
      { jour: 'Lundi', heures: '7:30 – 19:00' },
      { jour: 'Mardi', heures: '7:30 – 19:00' },
      { jour: 'Mercredi', heures: '7:30 – 19:00' },
      { jour: 'Jeudi', heures: '7:30 – 19:00' },
      { jour: 'Vendredi', heures: '7:30 – 19:00' },
      { jour: 'Samedi', heures: '8:00 – 16:00' },
      { jour: 'Dimanche', heures: 'Fermé' },
    ],
    // index = getDay() (0 = dimanche) ; [ouverture, fermeture] en heures décimales
    ouverture: { 0: null, 1: [7.5, 19], 2: [7.5, 19], 3: [7.5, 19], 4: [7.5, 19], 5: [7.5, 19], 6: [8, 16] },
    ouvert: 'Ouvert maintenant',
    ferme: 'Fermé pour le moment',
    plan: 'Itinéraire',
    faq: [
      { q: 'À partir de quel âge peut-on s’inscrire ?', r: 'Dès 18 ans pour le permis B, et dès 16 ans pour commencer le code. Apportez une pièce d’identité et deux photos.' },
      { q: 'Combien coûte le permis ?', r: 'Cela dépend de la formule et du nombre d’heures dont vous avez besoin. On vous envoie un devis détaillé sur WhatsApp, sans engagement.' },
      { q: 'Peut-on payer en plusieurs fois ?', r: 'Oui, le paiement de la formule peut être étalé. On en parle au moment de l’inscription.' },
      { q: 'Le garage s’occupe-t-il de toutes les marques ?', r: 'Oui, toutes marques, essence et diesel, voitures et motos. Pour certaines pièces, on vous indique le délai dans le devis.' },
      { q: 'Faut-il prendre rendez-vous au garage ?', r: 'C’est conseillé pour être servi vite, mais vous pouvez passer sans rendez-vous pour un diagnostic ou une crevaison.' },
    ],
  },

  fin: {
    titre: ['On se retrouve', 'sur la route'],
    texte: 'Une question, une inscription, une voiture qui fait un bruit bizarre : écrivez-nous.',
    message: 'Bonjour Ligne Jaune, j’ai une question.',
  },

  footer: {
    texte: 'Auto-école et garage à Angré depuis 2012. Permis B, permis moto, code, entretien et réparation toutes marques.',
    colonnes: [
      { titre: 'Auto-école', liens: ['Permis B', 'Permis A moto', 'Code de la route', 'Remise à niveau'] },
      { titre: 'Garage', liens: ['Vidange', 'Freins', 'Pneus', 'Diagnostic'] },
    ],
    mentions: 'Entreprise fictive',
  },
}

export default config

export const lienWhatsApp = (message) => `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(message)}`
