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
git fetch origin main
# Build the Docker image
docker build -t "$IMAGE_NAME" .
# Remove the previous container if it exists
docker rm -f "$CONTAINER_NAME" 2>/dev/null || true
# Start the new container on port 8081
docker run -d --name "$CONTAINER_NAME" -p "$HOST_PORT:80" "$IMAGE_NAME"
# Wait until Apache is ready to serve the website
for i in {1..15}; do
    if curl -fsS "http://localhost:$HOST_PORT" >/dev/null; then
        echo "Déploiement réussi"
        exit 0
    fi

    # Wait two seconds before checking again
    sleep 2
done

# Report failure if Apache does not become ready
echo "Échec du déploiement : Apache ne répond pas."
exit 1
