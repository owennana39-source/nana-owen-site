# NANA OWEN — Citations & Réflexions

Site éditorial statique en français, publié avec GitHub Pages.

## Site public

https://owennana39-source.github.io/nana-owen-site/

## Pages

- Accueil
- À propos
- Citations (en préparation)
- Réflexions (en préparation)
- Contact (canal public dédié à confirmer)
- Conditions d’utilisation
- Confidentialité
- Page 404

## Publication

Le dépôt utilise le mécanisme de publication GitHub Pages intégré. Les modifications poussées sur la branche `main` déclenchent le processus de construction et de déploiement Pages.

## Référencement

- La page d’accueil contient la balise de validation Google Search Console.
- Le fichier `robots.txt` autorise l’exploration des pages publiques.
- Le sitemap est disponible à l’adresse :
  https://owennana39-source.github.io/nana-owen-site/sitemap.xml
- Les pages Citations, Réflexions et Contact restent temporairement exclues de l’index Google tant que leur contenu n’est pas complet.
- Une demande d’indexation ne garantit pas l’inclusion dans les résultats de recherche.

## Contenus et confidentialité

Les citations, réflexions, informations biographiques et coordonnées ne sont pas inventées. Elles seront publiées après validation de leur contenu.

Le portrait personnel n’est pas encore intégré dans cette version publique ; le monogramme sert de visuel temporaire.

## Administration

L’espace d’administration et son backend Supabase ne sont pas activés dans cette version publique. Ne jamais publier de mot de passe, jeton ou clé privée dans ce dépôt.


## Publication quotidienne des citations

La collection utilise `data/citations.json` et son affichage est généré automatiquement par `assets/js/citations.js`. Les cartes partagent un même modèle responsive, avec recherche, filtres par catégorie, date, auteur, source, image facultative et copie du texte. Le guide complet et la commande quotidienne à donner à ChatGPT sont dans `GUIDE-PUBLICATION-CITATIONS.md`.

Les citations peuvent être ajoutées ou modifiées dans le JSON via GitHub. Le site reste statique : aucun formulaire public ne publie directement dans le dépôt et aucune clé GitHub ne doit être exposée dans le navigateur.
