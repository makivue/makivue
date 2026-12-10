<div align="center">

<p><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <strong>Français</strong></p>

<a href="https://makivue.com?utm_source=github">
  <img src="public/brand/logo.png" width="72" alt="makivue" />
</a>
<h1>makivue</h1>

**Transformez vos idées en mini-séries, anime, images et vidéos avec l’IA.**

Un atelier local pour les histoires, personnages, décors, storyboards, vidéos et sous-titres.

[Démarrage rapide](#quick-start) · [Nouveautés](#whats-new) · [Fonctionnalités](#features) · [Interface](#interface-previews)

[Site officiel](https://makivue.com?utm_source=github) · [Configuration des modèles](MODEL_CONFIG.md) · [Contribuer](CONTRIBUTING.md)

**Communauté :** [WhatsApp](https://chat.whatsapp.com/LGcDrlKUrZ3AbJdO8WSPox?mode=gi_t) · [Telegram](https://t.me/+piA50HGZMaAxNTU1)

</div>

---

makivue réunit l’écriture, la création d’images, la gestion des ressources et la production vidéo dans un même atelier. Partez d’une idée, importez un roman ou scénario, créez un projet anime ou travaillez directement avec des images et des clips vidéo.

**Vos projets et vos médias restent sur votre ordinateur. Les modèles utilisent vos propres comptes fournisseurs.** Les données sont enregistrées dans des fichiers locaux ; le serveur local envoie les demandes de génération directement au fournisseur choisi.

| 351 styles visuels | 9 langues d’interface |
| :---: | :---: |
| **JSON et médias locaux** | **Vos comptes fournisseurs** |

<a id="whats-new"></a>

## Nouveautés : modèles de consigne, images de référence et export BD

| Consignes pour images et vidéos | Export du navigateur · BD en quatre cases |
| :--- | :--- |
| [<img src="docs/screenshots/creator-templates-fr.webp" width="440" alt="Les six exemples de consigne de l’atelier d’images" />](docs/screenshots/creator-templates-fr.webp) | [<img src="docs/screenshots/wind-atlas-preview.webp" width="340" alt="The Wind Atlas, une BD exportée à partir de quatre illustrations du dépôt" />](docs/demos/wind-atlas.png) |
| Chaque atelier propose six exemples. Reprenez le texte seul ou appliquez aussi les réglages compatibles, sans lancer de génération. | Choisissez vos images, ajoutez des légendes et téléchargez une BD en quatre cases, une bande verticale ou une fiche de personnage. Aucune clé de modèle n’est nécessaire. |

[Voir la démo de 17 secondes (MP4 sans son, interface en chinois)](docs/demos/local-creator-tour.mp4) · [Ouvrir la BD originale (PNG)](docs/demos/wind-atlas.png) · [Guide pratique (en chinois)](docs/local-creator-update.md)

Vous pouvez aussi importer les références des personnages et des décors, corriger la langue d’écriture du projet et parcourir 64 styles d’animation. La réécriture ou l’enrichissement d’un brouillon par IA fait appel à votre modèle de texte. La consultation des exemples et l’export de la BD ne le sollicitent pas.

<a id="features"></a>

## Fonctionnalités

### Histoires et production de projets

| Fonction | Possibilités |
| --- | --- |
| **Histoires et import de documents** | Créer un plan et des scénarios par épisode, ou importer un fichier TXT, Markdown, DOCX ou PDF. Passer du texte source au mode lecture sans modifier le manuscrit. Corriger la langue du projet sans traduire le texte existant. |
| **Personnages et décors** | Extraire et modifier les personnages et les lieux, ou importer une image fixe JPG, PNG ou WebP comme référence (10 Mio maximum par image). Le remplacement d’une référence ne régénère pas les plans. |
| **Édition du storyboard** | Modifier descriptions, actions, dialogues, cadrage, caméra, durée et consignes pour les images de début et de fin. |
| **Styles et thèmes régionaux** | Choisir parmi 40 genres et combiner des thèmes parmi les 102 proposés, indépendamment du style visuel. Parcourir les styles ou enregistrer un style ou un thème personnel avec trois références locales au maximum. |
| **Studio anime** | Créer un projet ou envoyer une consigne de personnage, d’image clé ou d’affiche à l’atelier d’images. À partir de ses propres images, exporter une BD en quatre cases, une bande verticale, une vignette de réaction ou une fiche de personnage (PNG ou JSON V2), dans le navigateur et sans clé de modèle. |
| **Suivi de production** | Lancer des générations par lots, suivre leur progression, annuler des tâches, reprendre les tâches interrompues prises en charge et relancer des éléments manuellement. |

### Ateliers d’images et de vidéos

| Fonction | Possibilités |
| --- | --- |
| **Création d’images indépendante** | Choisir un modèle configuré, une consigne, un format et des références compatibles sans créer de projet de mini-série. |
| **Consignes pour images et vidéos** | Chaque atelier propose six exemples. Reprendre le texte seul ou appliquer aussi les réglages compatibles ne lance aucune génération. La réécriture et le développement par IA utilisent le modèle de texte ; la suggestion ne remplace le brouillon qu’après confirmation. |
| **Génération vidéo** | Utiliser texte, images, médias de référence, son natif et images de début/fin selon les capacités du modèle choisi. |
| **Vidéos thématiques** | Transformer un sujet de voyage, produit, connaissance ou microfiction en script visuel et sonore modifiable ; choisir narration ou ambiance avant de générer un clip. |
| **Assemblage de clips locaux** | Choisir **2 à 20 vidéos de la galerie de création**, les réordonner ou les retirer, puis assembler jusqu’à **10 minutes** avec FFmpeg. Choisir le format de sortie en conservant le son et en ajoutant des marges si nécessaire. |
| **Outils de vidéo de référence** | Analyser des images extraites, générer un clip similaire ou sélectionner des moments forts en local. L’analyse des images ne transcrit pas la piste audio. |
| **Galerie de création** | Prévisualiser et télécharger les résultats, réutiliser les consignes et références, changer les couvertures vidéo et supprimer plusieurs ressources à la fois. |
| **Export et sous-titres** | Assembler les plans en local, générer des fichiers SRT multilingues à partir des dialogues, changer de piste disponible pendant la lecture et télécharger vidéos et sous-titres. |

### Bibliothèque locale et utilisation quotidienne

| Fonction | Possibilités |
| --- | --- |
| **Vidéothèque importée** | Ajouter couvertures, épisodes MP4/MOV/WebM, sous-titres SRT/VTT et distribution ; réordonner les épisodes avant l’enregistrement, suivre les transferts et lire les œuvres localement. |
| **Stockage local** | Conserver projets, préférences, progression, relevés d’utilisation et médias dans `LOCAL_DATA_DIR` ; sauvegarder tout le dossier après l’arrêt du service. |
| **Guides et outils** | Consulter les guides de création et les pages explicatives des outils d’images et de vidéos. |
| **Retours locaux** | Enregistrer les retours avec des images ou vidéos jointes facultatives dans l’espace local. |
| **Application installable et mobile** | Installer la PWA si le navigateur le permet, utiliser les pages adaptatives et consulter les instructions de reconnexion lorsque le serveur local est inaccessible. |
| **Langues et apparence** | Utiliser l’anglais, le chinois, le français, l’arabe, l’indonésien, l’hindi, le filipino, le japonais ou le coréen, et régler les préférences d’apparence. |

Formats, durées, résolutions, références et son dépendent du modèle et des droits du compte fournisseur. La génération et la traduction des sous-titres nécessitent des fournisseurs configurés. La PWA ne permet pas la génération hors ligne.

### Choisir un espace de création

Après le démarrage du serveur local, ouvrez ces chemins dans votre navigateur :

| Point de départ | Chemin local | Étape suivante |
| --- | --- | --- |
| Une histoire ou un scénario | `/` → `/projects` | Créer ou importer un projet, préparer les références, puis éditer et générer les plans. |
| Un style visuel | `/styles` | Parcourir les styles ou créer un style/thème personnel et l’appliquer au projet. |
| Une idée anime | `/anime` | Créer un projet ou envoyer une consigne de personnage, d’image clé ou d’affiche à l’atelier d’images. |
| Une image | `/aiimage` | Générer une image ou réutiliser un résultat comme référence. |
| Une vidéo ou un sujet | `/aivideo` | Choisir la génération directe, la planification thématique ou l’assemblage local. |
| Des vidéos terminées | `/upload` → `/uploads` | Importer et organiser vos épisodes et sous-titres. |
| Un guide ou un retour | `/guides`, `/tools`, `/feedback` | Lire le parcours, explorer les outils ou enregistrer un retour local. |

### Aperçus de styles inclus

Les **351 styles visuels** disposent de **306 aperçus locaux** : 278 images générées par des modèles et 28 couvertures illustrant une direction artistique. Sur les 64 styles d’animation, 45 partagent un aperçu de la même technique. Cet exemple ne représente pas un résultat généré avec le style en question. Aucune clé n’est nécessaire pour le consulter.

| Peinture à l’encre | Cyberpunk | Animation en pâte à modeler | Diorama miniature |
| :---: | :---: | :---: | :---: |
| <img src="public/style-previews/thumbs/256/chinese-ink.webp" width="160" alt="Peinture à l’encre" /> | <img src="public/style-previews/thumbs/256/cyberpunk.webp" width="160" alt="Cyberpunk" /> | <img src="public/style-previews/thumbs/256/claymation.webp" width="160" alt="Animation en pâte à modeler" /> | <img src="public/style-previews/thumbs/256/miniature-diorama.webp" width="160" alt="Diorama miniature" /> |

<a id="interface-previews"></a>

## Aperçu de l’interface

![Interface de makivue en français](docs/screenshots/home-fr.webp)

<details>
<summary>Voir les interfaces en anglais et en chinois</summary>

### English

![makivue interface in English](docs/screenshots/home-en.webp)

### 简体中文

![Interface de makivue en chinois simplifié](docs/screenshots/home-zh-CN.webp)

</details>

<a id="quick-start"></a>

## Démarrage rapide

### 1. Préparer l’environnement

- Node.js 22.12+ dans la branche 22 LTS, ou Node.js 24+, avec npm.
- FFmpeg et ffprobe installés et disponibles dans le `PATH`.
- Vos propres identifiants pour les fournisseurs de modèles que vous souhaitez utiliser.

Sur macOS, vous pouvez installer FFmpeg avec `brew install ffmpeg`. Sous Windows ou Linux, installez FFmpeg séparément ou utilisez Docker comme indiqué plus bas.

Vérifiez les commandes suivantes :

```bash
node --version
npm --version
ffmpeg -version
ffprobe -version
```

### 2. Installer le projet

Clonez le dépôt :

```bash
git clone https://github.com/makivue/makivue.git
cd makivue
```

Vous pouvez aussi choisir **Code → Download ZIP**, extraire l’archive et ouvrir le dossier du projet. Installez ensuite les dépendances et préparez votre configuration :

```bash
npm ci
cp .env.example .env
```

Dans PowerShell sous Windows, utilisez `Copy-Item .env.example .env`.

Modifiez `.env` et renseignez **vos propres** clés ou jetons pour les fournisseurs utilisés. Le projet ne fournit aucun identifiant partagé. Les fournisseurs inutilisés peuvent rester non configurés.

### 3. Démarrer l’espace local

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

Vous pouvez créer et modifier des projets ou lire des documents sans vous connecter ni acheter de crédits. L’analyse et la génération par IA nécessitent les identifiants du fournisseur concerné. Choisissez un modèle configuré dans les paramètres avant de lancer une génération.

### 4. Vérifier la configuration ou utiliser une version compilée

```bash
npm run models:check
npm run build
npm start
```

La vérification contrôle la présence de la configuration, sans contacter les fournisseurs ni afficher les clés. Elle ne vérifie pas les droits d’accès de votre compte aux modèles. Redémarrez le serveur après toute modification des identifiants.

## De l’histoire à la vidéo

1. **Créer un projet** à partir d’une idée ou de votre propre scénario.
2. **Relire le scénario** : plan narratif, structure des épisodes, personnages et dialogues.
3. **Préparer les ressources** : choisir un style, puis générer ou importer les références des personnages et des décors.
4. **Éditer les plans** : descriptions, actions, caméra, durée et images clés.
5. **Générer les images et les vidéos**, avec la possibilité de relancer un plan individuellement.
6. **Assembler et exporter** : vérifier l’ordre des plans et les sous-titres, puis réaliser le montage en local.

Commencez par un projet court pour vérifier l’accès aux modèles et la qualité des résultats avant de lancer des traitements par lots.


## Édition de génération de base

Cette édition conserve le parcours de création complet et vous laisse vérifier les résultats :

- **Personnages :** une image de référence en pied par génération, avec sélection des propositions et relance manuelle.
- **Storyboard :** un premier brouillon tiré du scénario ; les textes longs sont traités par lots. Les actions, dialogues et durées se modifient manuellement.
- **Illustrations :** une consigne simple et les références des personnages sélectionnés, sans réécriture automatique ni correction de continuité entre les plans.
- **Vidéos :** chaque plan utilise le modèle choisi, sans recommandation automatique, comparaison de modèles ou assemblage de plusieurs segments générés.
- **Vérification :** à effectuer vous-même. Aucun score de qualité par IA, contrôle visuel, relecture narrative ou nouvelle génération déclenchée par un contrôle qualité.

La génération par lots, l’annulation, la reprise des tâches, les relances manuelles, la validation des entrées et la protection des modifications récentes restent disponibles. Les exigences de format et de sécurité des fournisseurs s’appliquent toujours. Les images de début et de fin restent utilisables lorsque le modèle les prend en charge nativement.

## Exemples de vidéos générées

Ces exemples publics ouvrent le premier épisode terminé sur le site MakiVue :

| Œuvre | Épisode 1 |
| --- | --- |
| [STOP FIGHTING](https://makivue.com/works/640737770905568823/episodes/640737797782684657) | Regarder l’épisode 1 |
| [The 300 Warriors](https://makivue.com/works/640630615397430930/episodes/640630615447762578) | Regarder *The Lord of War* |
| [THE LAST IMPACT](https://makivue.com/works/639283952309284093/episodes/639283952326061309) | Regarder *The Anomaly* |
| [丛林大冒险](https://makivue.com/works/639471750878378906/episodes/639471750895156122) | Regarder *迷雾荧光林* |
| [星际大战](https://makivue.com/works/638260232912411993/episodes/638260232945966425) | Regarder *深空警报与破裂的穹顶* |

<a id="models"></a>

## Modèles et identifiants personnels

| Fournisseur                      | Utilisation principale                               | Votre configuration                                                          |
| -------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------- |
| OpenAI ou fournisseur compatible | Texte et analyse d’images extraites d’une vidéo      | `OPENAI_API_KEY` ; ajoutez `OPENAI_BASE_URL` pour un fournisseur compatible  |
| Azure OpenAI                     | Texte                                                | `AZURE_OPENAI_TEXT_API_KEY` et `AZURE_OPENAI_TEXT_ENDPOINT`                  |
| Google Vertex AI                 | Texte Gemini, images Nano Banana et vidéos Veo       | Votre fichier de compte de service ou `NANO_BANANA_SERVICE_ACCOUNT_JSON_B64` |
| Alibaba DashScope | Texte Qwen4 Max, images Qwen et vidéos Wan | `DASHSCOPE_API_KEY` ; pour le texte, une clé `QWEN_TEXT_API_KEY` distincte est possible ([configuration](MODEL_CONFIG.md#dashscope)) |
| Volcengine Ark                   | Vidéos Seedance                                      | `SEEDANCE_API_KEY` et les identifiants de modèles accessibles à votre compte |
| HiModels, facultatif             | Modèles de texte, d’image et de vidéo pris en charge | `HIMODELS_API_KEY`                                                           |

Conservez les identifiants dans le fichier `.env` ignoré par Git, dans les variables d’environnement du processus ou dans un fichier de configuration externe au dépôt. Les paramètres de l’interface enregistrent les préférences de génération, jamais les clés. Les clés de fournisseurs différents ne sont pas interchangeables.

Les frais sont facturés directement à votre compte par le fournisseur. Les instructions et les références nécessaires lui sont transmises ; les médias générés sont ensuite enregistrés localement. Le stockage local des projets ne rend donc pas la génération entièrement hors ligne.

Le [guide détaillé de configuration](MODEL_CONFIG.md), actuellement en chinois, décrit les variables, les comptes de service Google, les identifiants de modèles Ark et le montage des fichiers d’identifiants dans Docker.

## Stockage et sauvegardes

Les données sont enregistrées par défaut dans `data/`, à la racine du projet. Utilisez `LOCAL_DATA_DIR` pour choisir un autre emplacement.

```text
data/
├── workspace.json    # Projets, préférences, tâches et utilisation des modèles
└── media/            # Images, vidéos, audio et sous-titres
```

- Les enregistrements utilisent un verrouillage de fichiers et des écritures atomiques. Les médias locaux sont servis par `/api/local-media/...`.
- Les aperçus inclus se trouvent dans `public/style-previews/`. Les références propres à chaque projet sont conservées dans le dossier de données.
- `public/storage/` et le dossier temporaire du système servent au traitement des médias ; ne les ajoutez pas à Git.
- Arrêtez l’application avant de copier l’intégralité du dossier de données pour une sauvegarde ou une restauration. Vérifiez ensuite la valeur de `LOCAL_DATA_DIR`.
- Conservez les identifiants séparément, en dehors des dépôts publics et des sauvegardes partagées.

L’édition locale utilise des fichiers JSON, sans serveur MySQL, SQLite ou autre moteur de base de données. Le schéma Prisma conservé décrit les enregistrements et génère les types TypeScript ; aucune migration de base de données n’est nécessaire.

Cet espace est conçu pour un seul utilisateur local. Le démarrage direct et le mode développement écoutent par défaut sur l’interface de boucle locale.

## Exécution avec Docker

L’image contient Node.js et FFmpeg. Préparez votre propre fichier `.env`, puis exécutez :

```bash
docker build -t makivue .
docker run --rm --name makivue \
  -p 127.0.0.1:3000:3000 \
  --env-file .env \
  -e LOCAL_DATA_DIR=/app/data \
  -v "$PWD/data:/app/data" \
  makivue
```

Ouvrez [http://localhost:3000](http://localhost:3000). Le volume conserve les projets et les médias ; les identifiants et les données personnelles sont exclus de l’image. La syntaxe des commandes ci-dessus convient à Bash et Zsh ; adaptez-la pour PowerShell.

Un fichier d’identifiants Google externe doit être monté séparément, avec une variable pointant vers son **chemin dans le conteneur**. Voir l’[exemple de montage](MODEL_CONFIG.md#docker-credentials). Cette configuration permet un accès local ; elle n’est pas destinée à un service public multi-utilisateur.

## Développement

Le projet utilise Next.js 16, React 19, TypeScript, Tailwind CSS 4, des fichiers JSON, FFmpeg, ffprobe et Sharp.

```text
src/app/                 Pages et routes du service local
src/components/          Interface de création et composants partagés
src/services/            Adaptateurs de modèles, médias et génération
src/lib/                 Stockage local, tâches et utilitaires
src/i18n/                Traductions de l’interface
public/style-previews/   Aperçus et miniatures inclus
docs/screenshots/        Captures de l’interface pour la documentation
scripts/                 Développement, vérifications et maintenance
prisma/                  Schéma des enregistrements et migrations inactives
```

```bash
npm run build
npm run lint
npm run typecheck
npm test
```

La compilation vérifie d’abord l’absence d’informations sensibles dans les fichiers à publier, puis génère les types. Les tests de modèles utilisent des réponses simulées et ne nécessitent pas de véritables clés. Les tests d’intégration des médias nécessitent FFmpeg. Le [guide de contribution](CONTRIBUTING.md) est actuellement en chinois.

## Questions fréquentes

### Faut-il acheter des crédits ou créer un compte sur le site officiel ?

Non. L’édition locale utilise vos propres comptes fournisseurs. Le [site officiel](https://makivue.com?utm_source=github) est une destination distincte ; il ne sert pas de backend métier à l’espace local.

### Où renseigner les clés API ?

Dans votre fichier `.env` local, puis redémarrez le serveur. L’interface enregistre uniquement les préférences de génération. Configurez seulement les fournisseurs que vous utilisez.

### FFmpeg ou ffprobe est introuvable ?

Vérifiez que les deux commandes sont dans le `PATH`, ou définissez `FFMPEG_PATH` et `FFPROBE_PATH`. Elles sont incluses dans l’image Docker.

### Pourquoi l’importation d’un document échoue-t-elle ?

Les formats acceptés sont TXT, Markdown, DOCX et PDF, avec une limite de 8 Mio et de 200 000 caractères extraits. Les PDF numérisés nécessitent une reconnaissance de caractères préalable. Convertissez les anciens fichiers `.doc` au format `.docx`.

### L’analyse d’une vidéo de référence transcrit-elle l’audio ?

Elle analyse huit images extraites de la vidéo, sans transcrire la piste audio. La génération d’une vidéo similaire produit un clip issu du modèle ; la sélection des moments forts utilise FFmpeg en local.

### Comment mettre à jour le projet ?

Arrêtez le service et sauvegardez vos données. Dans votre clone, exécutez `git pull --ff-only`, puis `npm ci`. Relancez le mode développement, ou compilez avec `npm run build` avant `npm start`. Conservez votre `.env` et votre dossier de données, et résolvez les éventuels conflits de code avant de redémarrer.

## Contributions et licence

Les signalements de problèmes, les améliorations de documentation et les contributions de code sont les bienvenus. Fournissez les étapes de reproduction, votre environnement et des messages d’erreur sans informations sensibles. Consultez le [guide de contribution](CONTRIBUTING.md).

Le projet est distribué sous [licence MIT](LICENSE), qui autorise l’utilisation, la modification, la distribution et l’usage commercial. Conservez la mention de copyright et la licence lors de la distribution du code. Les résultats des modèles et les ressources de référence restent soumis aux conditions des fournisseurs et des ayants droit concernés.

L’organisation de la documentation s’inspire de [Huobao Drama](https://github.com/chatfire-AI/huobao-drama). Les fonctionnalités et les instructions décrivent les possibilités de ce dépôt.

---

**Language / 语言 / Langue :** [English — Read the English documentation](README.md) · [简体中文 — 阅读完整中文文档](README.zh-CN.md) · **Français**
