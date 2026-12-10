# JobRadar V3

Démonstration de l’espace candidat pour la Côte d’Ivoire. Le catalogue, les entreprises, les rémunérations et la formule Plus sont fictifs.

## Exécuter la démo autonome

Depuis la racine du projet, avec Node.js :

```sh
node scripts/export-preview.mjs JobRadar-V2.html
node scripts/test-preview.mjs JobRadar-V2.html
```

Ouvrez ensuite le fichier HTML dans un navigateur. Les polices Inter et Poppins se chargent via Google Fonts lorsque la connexion est disponible.

## Exécuter la version Next.js

Installez les dépendances avec `npm install`, puis utilisez `npm run dev` ou `npm run build`. L’entrée Next.js et la démo autonome utilisent les mêmes écrans et le même catalogue.

## Données et intégrations

- `public/demo/data.mjs` contient le catalogue de démonstration et les vocabulaires de filtres. Un futur adaptateur JSearch pourra normaliser les offres selon ce format et conserver une rémunération absente en tant que telle.
- Les préférences, le CV, les favoris, les plans, les alertes et les historiques sont stockés dans le navigateur. Les fonctions de lecture et d’écriture sont les points d’entrée pour une future migration vers Supabase.
- Le matching compare les compétences séparées par des virgules, points-virgules ou retours à la ligne à celles de l’offre. La recherche guidée conserve son rapprochement par critères. Les brouillons, alertes et exercices d’entretien sont simulés localement.
- Le chat génératif utilise Gemini Nano via la Prompt API sur un Chrome de bureau compatible. Ouvrez la version HTTPS pour tester le premier téléchargement. Le chat signale un modèle indisponible et les parcours guidés restent accessibles. La génération, les préférences transmises au modèle et l’historique du chat restent sur l’appareil. Voir [la documentation Chrome](https://developer.chrome.com/docs/ai/prompt-api).
- La vue de démonstration `#admin` est séparée visuellement de l’espace candidat. Une intégration réelle devra la protéger côté serveur et réserver l’accès aux comptes autorisés.
- Les icônes Lucide sont distribuées avec leur licence dans `LUCIDE-LICENSE.txt`. Le signe Radar de la V1 est conservé.

## Préparation Supabase

`GET /api/catalogue` renvoie le catalogue de démonstration par défaut. L'adaptateur serveur accepte uniquement l'origine du projet JobRadar et une clé **publishable**. Pour l'évaluer sur Next.js, configurer les variables suivantes uniquement dans un environnement de test après validation du schéma :

- `JOBRADAR_CATALOG_SOURCE=supabase`
- `SUPABASE_URL=https://tutbelavrzxcsvwerddp.supabase.co`
- `SUPABASE_PUBLISHABLE_KEY` fournie par le tableau de bord Supabase

`supabase/schema-a-revoir.sql` est un brouillon de schéma, à valider en base isolée avec un accès anonyme et deux identités authentifiées avant adoption. Le catalogue expose uniquement les annonces publiées. Chaque profil appartient à l'utilisateur authentifié qui l'a créé. La prévisualisation statique conserve les données de démonstration et le stockage local, sans appliquer de schéma à Supabase.
