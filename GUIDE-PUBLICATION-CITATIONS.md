# Publier les citations — NANA OWEN

La page Citations est alimentée par un fichier unique : `data/citations.json`.
Chaque objet ajouté dans ce fichier devient automatiquement une carte avec le même design, les mêmes espacements, les mêmes commandes et une présentation adaptée au téléphone.

## La commande quotidienne à envoyer à ChatGPT

Copie ce texte et ajoute ta citation à la fin :

> Prépare une nouvelle publication pour la collection Citations de mon site NANA OWEN. Corrige l’orthographe, les accents, la ponctuation et les espaces sans changer le sens ni réécrire inutilement ma citation. Garde exactement les mots de l’auteur lorsque la citation est attribuée. Si l’auteur ou la source est incertain, signale-le et ne l’invente pas. Classe la citation dans une catégorie courte et pertinente. Propose une date au format AAAA-MM-JJ. Si je fournis une image, ajoute son chemin et un texte alternatif descriptif. Vérifie que la citation n’est pas déjà présente dans ma collection si je te fournis le fichier actuel. Retourne uniquement un objet JSON valide, prêt à être ajouté dans le tableau de `data/citations.json`, avec les champs : `id`, `quote`, `author`, `source`, `category`, `date`, `image`, `image_alt`, `featured`. Ne fabrique aucune information.

## Exemple de structure

```json
{
  "id": "2026-12-08-idee-01",
  "quote": "Texte de la citation, relu et corrigé.",
  "author": "Nom de l’auteur",
  "source": "Œuvre ou référence, si connue",
  "category": "Sagesse",
  "date": "2026-12-08",
  "image": "assets/images/citations/illustration.jpg",
  "image_alt": "Description simple de l’image",
  "featured": false
}
```

- `id` : identifiant unique, par exemple date + petit numéro.
- `quote` : texte exact de la citation, avec correction typographique seulement.
- `author` : auteur vérifié ; sinon écrire `Auteur non précisé`.
- `source` : livre, discours ou référence si connue ; sinon chaîne vide.
- `category` : par exemple Sagesse, Courage, Éducation, Vie, Discipline.
- `date` : date de publication au format AAAA-MM-JJ.
- `image` et `image_alt` : facultatifs. Dépose d’abord l’image dans `assets/images/citations/`.
- `featured` : `true` pour mettre une citation en avant, sinon `false`.

## Ajouter une citation

1. Ouvre le dépôt GitHub `owennana39-source/nana-owen-site`.
2. Ouvre `data/citations.json`, puis clique sur le crayon pour modifier.
3. Ajoute ton nouvel objet à l’intérieur du tableau, après les entrées existantes. Mets une virgule entre deux objets, mais pas après le dernier.
4. Enregistre avec **Commit changes** sur la branche `main`.
5. GitHub Pages publie automatiquement la mise à jour après la réussite du déploiement.

## Ajouter une photo

1. Dans le dépôt, ouvre `assets/images/citations/` (crée le dossier en téléversant une première image si nécessaire).
2. Téléverse une image optimisée, de préférence WebP ou JPG, avec un nom simple : `sagesse-2026-12-08.webp`.
3. Dans l’objet JSON, indique le chemin exact dans `image` et décris l’image dans `image_alt`.
4. La carte affichera l’image au-dessus de la citation.

## Modifier ou retirer

- Pour modifier une citation, retrouve son objet dans `data/citations.json` et corrige les champs concernés.
- Pour retirer une citation, supprime uniquement son objet complet, en respectant les virgules JSON.
- Ne remplace pas tout le fichier par une seule nouvelle citation : conserve les anciennes entrées.

## Important : publication et sécurité

Le site utilise actuellement GitHub Pages, qui est un hébergement statique. Il n’existe pas encore de compte administrateur ni de base de données sécurisée permettant de publier directement depuis un formulaire public. Les modifications passent donc par GitHub. Ne place jamais de mot de passe, jeton ou clé privée dans les fichiers du site.
