#!/bin/bash
# Stop the script if a command fails
set -e
# Deployment configuration
IMAGE_NAME="projet-linux"
CONTAINER_NAME="site"
HOST_PORT="8081"
# Move to the root directory of the project
cd "$(dirname "$0")/.." || exit 1
# Download and apply the latest changes from main
git pull --ff-only origin main
# Build the Docker image
docker build -t "$IMAGE_NAME" .
# Remove the previous container if it exists
docker rm -f "$CONTAINER_NAME" 2>/dev/null || true
# Start the new container on port 8081
docker run -d --name "$CONTAINER_NAME" -p "$HOST_PORT:80" "$IMAGE_NAME"
# Check if the website responds on port 8081
if curl -fsS --retry 5 --retry-connrefused --retry-delay 1 "http://localhost:$HOST_PORT" >/dev/null; then
    echo "Déploiement réussi"
else
    echo "Échec du déploiement"
    exit 1
fi
