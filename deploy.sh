#!/bin/bash

# === Configuration ===
APP_NAME="social_media_monitoring"
IMAGE_NAME="social_media_monitoring"
HOST_PORT=9017
CONTAINER_PORT=3000

# === Stop & Remove old container ===
echo "🛑 Stopping and removing existing container (if any)..."
docker stop $APP_NAME 2>/dev/null || true
docker rm $APP_NAME 2>/dev/null || true

# === Remove old image ===
echo "🧹 Removing existing Docker image (if any)..."
docker image rm $IMAGE_NAME 2>/dev/null || true

# === Build Docker image ===
echo "🐳 Building Docker image..."
docker build -t $IMAGE_NAME .

if [ $? -ne 0 ]; then
  echo "❌ Build failed. Exiting..."
  exit 1
fi

# === Run Docker container ===
echo "🚀 Starting Docker container on port $HOST_PORT → $CONTAINER_PORT..."
docker run -d \
  -p $HOST_PORT:$CONTAINER_PORT \
  --restart always \
  --name $APP_NAME \
  $IMAGE_NAME

# === Final Status ===
if [ $? -eq 0 ]; then
  echo "✅ App deployed successfully at http://localhost:$HOST_PORT"
else
  echo "❌ Deployment failed during 'docker run'."
fi
