FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "2", "app:app"]
# FROM python:3.11

# WORKDIR /app

# RUN apt-get update && apt-get install -y \
#     git \
#     git-lfs \
#     libgl1 \
#     libglib2.0-0 \
#     libsm6 \
#     libxext6 \
#     libxrender1 \
#     ffmpeg \
#     && rm -rf /var/lib/apt/lists/*

# RUN git lfs install

# COPY requirements.txt .

# RUN pip install --no-cache-dir -r requirements.txt

# COPY . .

# EXPOSE 8000

# CMD [
#   "gunicorn",
#   "--bind",
#   "0.0.0.0:5000",
#   "--workers",
#   "2",
#   "--timeout",
#   "60",
#   "app:app"
# ]