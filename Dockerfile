# Python'un resmi, hafif imajını kullan
# slim = gereksiz paketler yok, imaj boyutu küçük (~50MB vs ~900MB)
FROM python:3.11-slim

# Container içinde çalışma dizini
# Bundan sonra yazılan tüm komutlar bu klasörde çalışır
WORKDIR /app

# Önce sadece requirements.txt kopyala
# NEDEN? Docker layer cache'i — requirements değişmediği sürece
# pip install adımı tekrar çalışmaz, build çok daha hızlı olur
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Şimdi geri kalan tüm dosyaları kopyala
COPY . .

# Bu container'ın 80 portunu kullanacağını belirt
# Bu sadece bir "belge" — docker run'da -p ile bağlamak gerekir
EXPOSE 80

# Container başladığında çalışacak komut
CMD ["python", "app.py"]
