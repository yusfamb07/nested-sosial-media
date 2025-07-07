
#!/bin/bashh

# Remove the existing container if it exists
docker rm -f social_media_monitoring

# Remove the existing image if it exists
docker image rm social_media_monitoring

# Build the Docker image
docker build -t social_media_monitoring .

# Run the Docker container in the background
docker run -d -p 4443:3000 --restart always --name social_media_monitoring social_media_monitoring

# Ensure the script executes successfully
if [ $? -eq 0 ]; then
  echo 'Success....'
else
  echo 'Something went wrong.'
fi