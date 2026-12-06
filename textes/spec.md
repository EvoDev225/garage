# Spec — Ligne Jaune · Auto-école & Garage (site 9, démo)

## Brief
- **Quoi / qui** : une auto-école et un garage sous le même toit, à Angré (Cocody, Abidjan). Visiteurs : jeunes (18–30 ans) qui veulent leur permis, et automobilistes qui veulent un devis clair pour leur voiture.
- **Humeur** : énergique, franc, signalétique.
- **Signature** : *la ligne jaune*. Un marquage routier jaune en pointillés descend au centre de l'écran, puis l'accueil s'ouvre en deux de part et d'autre de la ligne : Auto-école à gauche, Garage à droite. Au survol (ordinateur), la moitié visée s'élargit à 58 % et la ligne glisse. Sur téléphone, les deux moitiés s'empilent et la ligne devient horizontale. La ligne revient plus bas : le parcours du permis est une route dont le marquage se dessine au scroll.
- **Sortie** : React 19 + Vite + Tailwind v4 + Framer Motion, tout le contenu dans `src/config.js`. Page complète.
- **Action mise en avant** : demande d'inscription (auto-école) ou de devis (garage), envoyée en un seul message WhatsApp.

## Tokens
- Couleurs : noir `#0b0b0b` (fond), asphalte `#161616` (cartes sombres), bitume `#2a2a2a` (filets), jaune `#ffd400` (accent unique : fond des boutons, ligne, bandeaux), jaune pâle `#fff3b0` (sélection), craie `#f3f0e8` (sections claires), gris `#8f8f8f` (texte secondaire sur noir), ardoise `#4a4a4a` (texte secondaire sur craie).
- Contraste : jaune sur noir 14,6:1, noir sur jaune 14,6:1, gris `#8f8f8f` sur noir 6,4:1.
- Polices : **Big Shoulders Display** 800/900 (titres, chiffres, mot-symbole ; capitales, interligne 0,86, approche −0,01em) + **Manrope** 400/500/600/700/800 (texte 15–17 px, libellés 11–12 px en capitales espacées +0,16em).
- Formes franches : **angle 0** partout (cartes, boutons, champs). Boutons rectangulaires avec ombre dure décalée `5px 5px 0` (noire sur fond jaune ou craie, jaune sur fond noir) ; au survol −2 px / −2 px et l'ombre passe à 7 px ; à l'appui l'ombre disparaît et le bouton descend de 5 px.
- Bande « danger » : `repeating-linear-gradient(-45deg, jaune 0 16px, noir 16px 32px)`, 12 px de haut, seulement aux jonctions fortes (sous l'accueil, au-dessus du pied de page).
- Grain : bruit SVG à 0,06 sur les photos sombres.

## Mouvement
- Courbes : entrées `cubic-bezier(.16,1,.3,1)`, coups secs `cubic-bezier(.7,0,.2,1)` pour les ouvertures.
- Accueil (0 → 2,4 s) : ligne en pointillés qui descend (0,1 → 0,75 s, scaleY 0 → 1, origine haut) ; les deux photos s'ouvrent depuis la ligne (clip-path, 0,7 → 1,5 s) ; titres en lignes masquées qui montent (1,2 → 1,9 s) ; textes et boutons (1,8 → 2,2 s) ; barre de navigation qui tombe d'en haut (2,0 s). Ensuite les pointillés défilent en continu (24 px/s), comme vus d'une voiture qui roule.
- Sections : apparition une fois à 10 % de visibilité, 0,7 s, décalage 0,08 s. Chiffres qui comptent en 1,6 s.
- Parcours du permis : route horizontale, le marquage se dessine selon le scroll (pathLength), une petite voiture SVG suit la progression.
- `prefers-reduced-motion` : tout est affiché tel quel, pointillés fixes, pas de bandeau qui défile.

## Sections
1. Navigation : logo (carré jaune + pointillés) « LIGNE JAUNE », liens Auto-école, Garage, Avis, Infos, badge démo, téléphone, bouton « Inscription / devis ».
2. Accueil partagé (signature). Gauche : « 01 — Auto-école », **PASSEZ / LE PERMIS**, texte, bouton « S'inscrire ». Droite : « 02 — Garage », **ROULEZ / SEREIN**, texte, bouton « Demander un devis ». Pastille au centre sur la ligne : « Angré · 6 j/7 ».
3. Bandeau jaune qui défile, incliné de −2° : prestations.
4. Chiffres sur noir : 87 % de réussite au 1er passage, 2 400 permis délivrés, 12 moniteurs et mécaniciens, 6 jours sur 7.
5. Auto-école (craie) : 4 formules (Permis B, Permis A moto, Code seul, Perfectionnement), « Tarif sur devis » ; le parcours en 4 étapes sur la route qui se dessine ; mosaïque de 3 photos.
6. Garage (noir) : 6 prestations en tuiles avec photo, chacune « + Ajouter au devis » ; 3 étapes « Vous décrivez → devis WhatsApp → on répare ».
7. Formulaire (jaune) : onglets « Inscription auto-école » / « Devis garage », récapitulatif noir à côté, aperçu du message, bouton WhatsApp.
8. Avis : 6 avis courts, filtre Tout / Auto-école / Garage.
9. Infos : horaires (jour en cours surligné, « Ouvert maintenant »), adresse fictive, FAQ en accordéon.
10. Fin : **ON SE RETROUVE / SUR LA ROUTE**, boutons ; pied de page avec « LIGNE JAUNE » sur toute la largeur, bande danger, badge démo.
11. Téléphone : barre fixe en bas « Appeler » + « Inscription / devis ».
