
#!/bin/bash

# Stop the script if a command fails
set -e

# Docker container name
CONTAINER_NAME="${1:-site}"
echo "=================================="
echo "       STATISTIQUES DU SITE"
echo "=================================="
echo "Conteneur : $CONTAINER_NAME"
echo "----------------------------------"

# Check if the container exists
if ! docker container inspect "$CONTAINER_NAME" >/dev/null 2>&1; then
    echo "Erreur : le conteneur $CONTAINER_NAME n'existe pas."
    exit 1
fi

# Read Apache logs from the container
LOGS=$(docker logs "$CONTAINER_NAME" 2>/dev/null)

# Check if the container has received HTTP requests
REQUEST_COUNT=$(echo "$LOGS" | grep -cE '"(GET|POST|HEAD|PUT|DELETE|PATCH|OPTIONS) ' || true)

if [ "$REQUEST_COUNT" -eq 0 ]; then
    echo "Erreur : aucune requête HTTP enregistrée dans le conteneur $CONTAINER_NAME."
    exit 1
fi
# Count total HTTP requests
echo "Nombre total de requêtes :"
echo "$LOGS" | grep -c 'HTTP/'

# Count 404 errors
echo "Nombre d'erreurs 404 :"
echo "$LOGS" | grep 'HTTP/' | grep -c '" 404 ' || true

# Find the most active IP address
echo "Adresse IP la plus active :"
echo "$LOGS" | grep 'HTTP/' | cut -d ' ' -f 1 | sort | uniq -c | sort -rn | head -1

# Find the most requested page
echo "Page la plus demandée :"
echo "$LOGS" | grep 'HTTP/' | cut -d '"' -f 2 | cut -d ' ' -f 2 | sort | uniq -c | sort -rn | head -1 || true
