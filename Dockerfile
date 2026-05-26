# Python'un resmi, hafif imajını kullan
FROM python:3.11-slim

# Container içinde çalışma dizini
WORKDIR /app

# Requirements dosyasını kopyala
COPY requirements.txt .

# Paketleri kur
RUN pip install --no-cache-dir -r requirements.txt

# Proje dosyalarını kopyala
COPY . .

# Container portu
EXPOSE 80

# Health check
HEALTHCHECK CMD wget --no-verbose --tries=1 --spider http://localhost/health || exit 1

# Production server
CMD ["gunicorn", "--bind", "0.0.0.0:80", "app:app"]

