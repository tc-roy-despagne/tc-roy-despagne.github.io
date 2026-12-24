# Règles du site du Tennis Club Roy d'Espagne

Site vitrine statique (HTML, CSS, JavaScript simple), publié avec GitHub Pages. Ce dépôt est public : tout ce qui y entre est visible par tous, y compris dans l'historique.

## Interdit

- Aucun mot de passe, clé d'API, jeton ou fichier `.env`.
- Aucune donnée d'adhérent : liste, fiche d'inscription, certificat médical, RIB.
- Aucun formulaire, compte, paiement ou espace membres sans l'accord explicite du responsable du site. GitHub Pages n'est pas prévu pour les données sensibles.
- Aucun script, police, image ou outil de statistiques chargé depuis un autre site.
- Pas de `innerHTML`, `eval`, `document.write`, ni d'attributs `onclick` dans le HTML.

## Obligatoire

- Garder la balise `Content-Security-Policy` dans chaque page. Toute nouvelle page la reprend à l'identique. Ne jamais ajouter `unsafe-inline` à `script-src`.
- Tous les liens et ressources externes en `https://`. Les liens `target="_blank"` portent `rel="noopener"`.
- Google Maps ne se charge qu'après un clic du visiteur.
- Retirer les métadonnées (dont la position GPS) des photos et flouter les plaques d'immatriculation avant ajout.
- Ne publier le nom, la photo ou le numéro d'une personne qu'avec son accord écrit, ou celui des parents pour un mineur.
- Si un service extérieur est ajouté, mettre à jour `confidentialite.html` et `cookies.html`.

## Avant chaque publication

1. Relire les modifications.
2. Chercher des secrets ou des données personnelles ajoutés par erreur.
3. Ouvrir les pages modifiées et vérifier que la console du navigateur n'affiche aucune erreur.
4. Vérifier qu'il ne reste aucun passage surligné (`<mark>`).
