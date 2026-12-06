# Site 9 — Auto-école & garage : Ligne Jaune (démo)

Outil : prompt maître (skill MotionSites Web Builder). Entreprise fictive, Rue des Pistes, Angré 8e tranche, Cocody, Abidjan. Auto-école (permis B, permis A moto, code seul, remise à niveau) et garage toutes marques (vidange, freins, pneus, diagnostic, climatisation, visite technique) au même endroit.
Palette « énergique : jaune, noir, formes franches » : noir `#0b0b0b`, asphalte `#161616`, bitume `#2a2a2a`, jaune `#ffd400`, jaune pâle `#fff3b0`, craie `#f3f0e8`, gris `#8f8f8f`, ardoise `#4a4a4a`. Angles droits partout, boutons avec ombre décalée pleine, bandes de chantier jaune et noir.
Action mise en avant : **l'inscription (auto-école) ou la demande de devis (garage)**.
Spec complète : `textes/spec.md`.

## Lancer en local

```
cd site
npm install
npm run dev        # http://localhost:4393
```

Ou depuis l'appli : aperçu `site-garage` (.claude/launch.json).
Build statique (pour Vercel à la demande) : `npm run build` → `site/dist/`.

## Adapter à un client (1 à 2 h)

1. Modifier **`site/src/config.js`** uniquement : nom, mot-symbole, couleurs, numéro et WhatsApp, adresse et repère, formules du permis, prestations du garage, créneaux, véhicules, avis, horaires, FAQ, textes des messages WhatsApp.
2. Remplacer les photos dans `site/public/images/` (mêmes noms, ou changer les chemins dans config.js).
3. Pour une auto-école seule ou un garage seul : retirer la section correspondante dans `App.jsx` et l'onglet dans `config.demande`.

## Ce que contient la page

- **Hero, moment signature « la ligne jaune » (0 → 2 s)** : une ligne jaune en pointillés descend au centre de l'écran, puis l'accueil s'ouvre en deux de part et d'autre de la ligne (« Passez le permis » à gauche, « Roulez serein » à droite). Au survol, la moitié visée s'élargit et la ligne glisse avec elle. Sur téléphone, la ligne devient horizontale et les deux moitiés s'empilent.
- Bande de chantier + bandeau jaune incliné qui défile (formules et prestations), 4 compteurs.
- **Auto-école** : 4 cartes de formules (« Tarif sur devis », bouton « Choisir » qui pré-remplit l'inscription), **parcours du permis** en 4 étapes sur une route noire dont les pointillés se dessinent au défilement pendant qu'une petite voiture avance, mosaïque de photos.
- **Garage** : 6 prestations à cocher (« Ajouter au devis »), le compteur « Mon devis » apparaît en bas de l'écran, puis 3 étapes (diagnostic, devis WhatsApp, réparation).
- **Inscription & devis** : deux onglets. Auto-école : formule → créneaux → prénom et quartier. Garage : véhicule → prestations ou panne décrite → quand → prénom. Récapitulatif noir qui reste visible, barre de progression, puis **un seul message WhatsApp** qui reprend tout.
- Avis filtrables (tout / auto-école / garage), infos pratiques (horaires avec le jour en cours et « Ouvert maintenant », carte adresse jaune avec repère, itinéraire), FAQ, bloc final jaune, pied de page avec « LIGNE JAUNE » sur toute la largeur.
- Badge « Site de démonstration » : barre de navigation (ordinateur), menu mobile, barre du bas sur téléphone, pied de page. Barre « Appeler » + « Inscription / devis » en bas sur téléphone.

Contrôles faits : 320, 360, 375, 390, 768, 1024 et 1440 px sans défilement horizontal, aucune erreur console, aucun prix chiffré, badge démo visible, aucun visage reconnaissable ni logo de marque, aucun vrai nom de rue, parcours d'inscription et de devis testés jusqu'au lien WhatsApp, prefers-reduced-motion respecté (MotionConfig « user », bandeau, pointillés et clignotements coupés), `npm run build` sans erreur.

## Captures

`node outils/capture.mjs http://localhost:4393 "garage/captures/brut" outils/vues-garage.json` (serveur lancé avant, depuis le dossier `10 SITES INTERNET`).
Les 7 captures du programme + 10 extras sont dans `captures/brut/`.

TikTok (carrousel, pas de vidéo pour ce site) : 7 images 1080×1920 dans `captures/tiktok/` (non versionnées), textes dans `textes/description-tiktok-ordi.md`.
Refaire : `CARROUSEL=1 node outils/laptop-video.mjs garage/textes/video-tiktok.json`.

Crédits photos : `site/CREDITS.md`.
# garage
