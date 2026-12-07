# Deploy BeningNet dengan PM2 dan Nginx

Panduan ini menjalankan aplikasi Next.js melalui PM2 pada port `3000`, lalu Nginx meneruskannya ke domain website.

> Ganti `domain-anda.com` dan `www.domain-anda.com` dengan domain sebenarnya.

## 1. Persiapan server

Masuk ke server melalui SSH, lalu pastikan Node.js, npm, Nginx, dan PM2 tersedia.

```bash
node --version
npm --version
sudo apt update
sudo apt install -y nginx
sudo npm install -g pm2
```

## 2. Build aplikasi Next.js

Masuk ke folder project:

```bash
cd /path/ke/bexon
npm install
npm run build
```

Jalankan aplikasi dengan PM2:

```bash
pm2 start npm --name "beningnet" -- start -- -p 3000
pm2 save
pm2 startup
```

Jalankan perintah yang ditampilkan oleh `pm2 startup` apabila ada.

Periksa aplikasi:

```bash
pm2 status
pm2 logs beningnet
curl http://127.0.0.1:3000
```

## 3. Konfigurasi Nginx

Buat file virtual host:

```bash
sudo nano /etc/nginx/sites-available/beningnet
```

Isi file dengan konfigurasi berikut:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name domain-anda.com www.domain-anda.com;

    client_max_body_size 20M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Mendukung WebSocket bila diperlukan aplikasi.
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

Aktifkan konfigurasi lalu cek syntax Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/beningnet /etc/nginx/sites-enabled/beningnet
sudo nginx -t
sudo systemctl reload nginx
```

Jika konfigurasi default Nginx tidak digunakan, hapus link-nya:

```bash
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

## 4. Aktifkan HTTPS (SSL)

Pastikan DNS domain sudah mengarah ke IP server, kemudian jalankan:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d domain-anda.com -d www.domain-anda.com
```

Tes perpanjangan sertifikat otomatis:

```bash
sudo certbot renew --dry-run
```

## 5. Update aplikasi

Saat ada perubahan kode:

```bash
cd /path/ke/bexon
npm install
npm run build
pm2 restart beningnet
```

## Perintah penting

```bash
# Status aplikasi
pm2 status

# Log aplikasi
pm2 logs beningnet

# Restart aplikasi
pm2 restart beningnet

# Cek konfigurasi Nginx
sudo nginx -t

# Lihat log error Nginx
sudo tail -f /var/log/nginx/error.log
```
