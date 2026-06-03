docker build -t extract-info-service .
docker run -p 8091:8091 --env-file .env extract-info-service