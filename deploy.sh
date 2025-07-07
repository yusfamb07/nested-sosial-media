#!/bin/bash

APP_NAME="social_media_monitoring"
IMAGE_NAME="social_media_monitoring"
PORT_HOST=9017
PORT_CONTAINER=4173

echo "🛑 Stopping and removing existing container (if any)..."
docker rm -f $APP_NAME 2>/dev/null || true

echo "🧹 Removing existing image (if any)..."
docker image rm $IMAGE_NAME 2>/dev/null || true

echo "🐳 Building Docker image..."
docker build -t $IMAGE_NAME .

if [ $? -ne 0 ]; then
  echo "❌ Build failed. Exiting..."
  exit 1
fi

echo "🚀 Running Docker container..."
docker run -d -p $PORT_HOST:$PORT_CONTAINER --restart always --name $APP_NAME $IMAGE_NAME

if [ $? -eq 0 ]; then
  echo "✅ Deployment successful! App is running at http://localhost:$PORT_HOST"
else
  echo "❌ Something went wrong during container run."
fi
