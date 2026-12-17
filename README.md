# Projet Linux — Site Web Collaboratif

## 1. Présentation du projet

Ce projet consiste à concevoir, déployer et administrer un site web collaboratif dans un environnement Linux.

Il regroupe plusieurs réalisations développées par les membres de l'équipe. Le site est hébergé avec Docker et servi par le serveur web Apache.

Ce projet permet de mettre en pratique l'administration système Linux, la conteneurisation, l'automatisation avec Bash et le travail collaboratif avec Git et GitHub.

## 2. Objectifs du projet

- Créer et héberger un site web.
- Utiliser Docker pour construire et exécuter l'application.
- Automatiser le déploiement avec un script Bash.
- Analyser les requêtes HTTP grâce aux logs Apache.
- Organiser le travail en équipe avec Git et GitHub.
- Appliquer un workflow collaboratif avec les Issues, branches et Pull Requests.

## 3. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Linux | Environnement de développement |
| Docker | Conteneurisation de l'application |
| PHP 8.4 | Image de base avec Apache |
| Apache | Serveur web |
| HTML | Structure des pages |
| CSS | Mise en forme |
| JavaScript | Interactivité |
| Bash | Automatisation des scripts |
| Git et GitHub | Gestion de versions et collaboration |

## 4. Architecture du projet

```text
projet-linux/
├── Dockerfile
├── .dockerignore
├── README.md
├── scripts/
│   ├── deploy.sh
│   └── stats.sh
└── site/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── Game/
    ├── drones/
    ├── morpion/
    └── snake-game/
```

## 5. Prérequis

Pour utiliser ce projet, les outils suivants doivent être installés :

- Un système Linux.
- Git.
- Docker.
- curl.

Vérifier les installations :

```bash
git --version
docker --version
curl --version
```

## 6. Docker Setup and Container Management

### 6.1 Cloner le dépôt

```bash
git clone https://github.com/final-projectLx/projet-linux.git
cd projet-linux
```

### 6.2 Construire l'image Docker

```bash
docker build -t projet-linux .
```
### 6.2 Configurer le domaine local

Modifier le fichier `/etc/hosts` :

```bash
sudo nano /etc/hosts

### 6.3 Lancer le conteneur

```bash
docker rm -f site 2>/dev/null || true
docker run -d --name site -p 8081:80 projet-linux
```

### 6.4 Vérifier que le conteneur fonctionne

Afficher les conteneurs Docker en cours d'exécution :

```bash
docker ps
```

Vérifier que le conteneur `site` apparaît dans la liste avec le statut `Up`.

### 6.5 Tester le serveur web

Vérifier que le serveur Apache répond correctement :

```bash
curl -I http://localhost:8081
```

Une réponse HTTP `200 OK` indique que le serveur répond correctement.

### 6.6 Accéder au site

Ouvrir un navigateur et accéder à l'adresse suivante :

http://localhost:8081

## 7. Déploiement automatisé avec Bash

Le script `scripts/deploy.sh` automatise le déploiement du site web avec Docker.

Il effectue les opérations suivantes :

1. Récupère les informations de la branche distante `main` avec Git.
2. Construit l'image Docker à partir des fichiers locaux.
3. Supprime l'ancien conteneur s'il existe.
4. Crée et démarre un nouveau conteneur.
5. Vérifie que le serveur Apache répond correctement avec `curl`.

Pour lancer le déploiement :

```bash
./scripts/deploy.sh
```

En cas de succès, le script affiche :

```text
Déploiement réussi
```

## 8. Analyse des statistiques avec Bash

Le script `scripts/stats.sh` permet d'analyser les logs Apache du conteneur Docker.

Il affiche les informations suivantes :

- Le nombre total de requêtes HTTP.
- Le nombre d'erreurs HTTP 404.
- L'adresse IP la plus active.
- La page la plus demandée.

### Exécuter le script

```bash
./scripts/stats.sh
```

Pour préciser le nom du conteneur :

```bash
./scripts/stats.sh site
```

Le conteneur doit avoir reçu des requêtes HTTP pour que les statistiques puissent être calculées.

## 9. Pages disponibles

| Page | URL |
|---|---|
| Accueil | http://localhost:8081/ |
| Reaction Challenge | http://localhost:8081/Game/ |
| Drones | http://localhost:8081/drones/ |
| Morpion | http://localhost:8081/morpion/ |
| Snake Game | http://localhost:8081/snake-game/ |

## 10. Gestion du projet avec Git et GitHub

Le développement est organisé autour d'un workflow collaboratif.

### Workflow utilisé

1. Création d'une Issue pour définir une tâche.
2. Création d'une branche dédiée.
3. Réalisation de commits explicites.
4. Ouverture d'une Pull Request.
5. Revue du code par un autre membre de l'équipe.
6. Approbation et fusion de la Pull Request dans la branche principale.

### Bonnes pratiques

- Utiliser des noms de branches explicites.
- Écrire des messages de commit clairs.
- Associer les Pull Requests aux Issues.
- Vérifier les modifications avant leur fusion.
- Protéger la branche `main`.

## 11. Conclusion

Ce projet nous a permis de mettre en pratique l'administration Linux, la conteneurisation avec Docker, l'automatisation avec Bash, l'analyse des logs Apache et le travail collaboratif avec Git et GitHub.

---

Ouvrir https://final-projectlx.github.io/projet-linux/ dans un navigateur.
**Projet Linux — Travail collaboratif, administration système et déploiement Docker.**

## Publication en ligne

Le site du dossier `site/` est publié automatiquement avec GitHub Pages à chaque fusion sur `main`, grâce au workflow `.github/workflows/pages.yml`.

Adresse du site : voir Settings > Pages du dépôt.

## 12. Captures d'écran

### Déploiement réussi

![Déploiement réussi](docs/screenshots/deploy-success.png)

### Statistiques du site

![Statistiques du site](docs/screenshots/stats.png)

### Test du domaine local

![Test du domaine local](docs/screenshots/local-domain.png)
