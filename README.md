
# Projet Linux

## Docker Setup and Container Management

Ce projet utilise Docker avec PHP et Apache.

### Construire l'image

```bash
docker build -t projet-linux .
```

### Lancer le conteneur

```bash
docker run -d --name site -p 8081:80 projet-linux
```

### Vérifier le site

Ouvrir http://localhost:8081 dans un navigateur.
