# Deploy on REG.RU VPS (Ubuntu + Nginx + PM2)

## 0) Prerequisites
- Domain already purchased.
- VPS (not shared hosting) with Ubuntu 22.04+.
- SSH access to server.

## 1) Point domain to VPS
At your domain DNS zone:
- `A` record for `@` -> `YOUR_SERVER_IP`
- `A` record for `www` -> `YOUR_SERVER_IP`

Wait for DNS propagation (usually 5-30 min, sometimes longer).

## 2) Connect to VPS
```bash
ssh root@YOUR_SERVER_IP
```

## 3) Install runtime
```bash
apt update && apt upgrade -y
apt install -y curl git nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
npm i -g pm2
```

## 4) Upload project
Option A (git):
```bash
mkdir -p /var/www && cd /var/www
git clone YOUR_REPO_URL moybil-platform
cd moybil-platform
```

Option B (zip upload):
- Upload project archive to server, unzip to `/var/www/moybil-platform`.

## 5) Install and build
```bash
cd /var/www/moybil-platform
npm install
npm run build
```

## 6) Start app with PM2
```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

Check:
```bash
pm2 status
curl http://127.0.0.1:3000
```

## 7) Configure Nginx reverse proxy
Create file `/etc/nginx/sites-available/moybil.ru`:

```nginx
server {
    listen 80;
    server_name moybil.ru www.moybil.ru;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable config:
```bash
ln -s /etc/nginx/sites-available/moybil.ru /etc/nginx/sites-enabled/moybil.ru
nginx -t
systemctl restart nginx
```

## 8) Enable HTTPS (Let's Encrypt)
```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d moybil.ru -d www.moybil.ru
```

Auto-renew check:
```bash
systemctl status certbot.timer
```

## 9) Update deployment flow
When code changes:
```bash
cd /var/www/moybil-platform
git pull
npm install
npm run build
pm2 restart moybil
```

## 10) Notes
- Put your logo at `public/logo.png` before build.
- If port 3000 is busy, update `ecosystem.config.cjs` and Nginx proxy port.
