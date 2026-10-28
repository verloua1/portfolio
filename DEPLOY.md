# Deploying to AWS EC2 (Amazon Linux 2023, free tier)

This app is a standard Next.js app — built with `next build`, served with `next start`, kept alive with PM2, and exposed to the internet through Nginx as a reverse proxy with a free Let's Encrypt certificate.

These steps match an Amazon Linux 2023 instance (`dnf`-based). If you're on Ubuntu/Debian instead, swap `dnf` for `apt` and adjust package names accordingly — the overall flow is the same.

## 1. Launch & connect to the instance

- Launch a free-tier EC2 instance (Amazon Linux 2023, t3.micro).
- Allocate an **Elastic IP** and associate it with the instance — EC2's default public IP changes on stop/restart, which will silently break DNS if you skip this.
- Security group: allow inbound **22** (SSH), **80** (HTTP), and **443** (HTTPS).
- Connect: `ssh -i your-key.pem ec2-user@<ELASTIC_IP>`

## 2. Add swap space (important on t3.micro)

A t3.micro only has 1GB RAM and ships with **no swap by default**. A Next.js build can spike memory usage past that, and without swap the instance can lock up entirely (CPU pegged, SSH unresponsive) rather than just slow down. Add a 1GB swap file before building anything:

```bash
sudo fallocate -l 1G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile swap swap defaults 0 0' | sudo tee -a /etc/fstab
```

## 3. Install Node.js, Git, PM2, and Nginx

```bash
sudo dnf update -y

# Node.js 20 LTS
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo dnf install -y nodejs git nginx

# PM2 (process manager)
sudo npm install -g pm2
```

## 4. Get the code onto the instance

```bash
cd ~
git clone <your-repo-url> portfolio
cd portfolio
npm ci
```

## 5. Build and start with PM2

```bash
npm run build
pm2 start npm --name portfolio -- start -- -p 3000
pm2 save
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u ec2-user --hp /home/ec2-user
```

The last command registers PM2 as a systemd service so the app survives reboots.

Check it's running: `pm2 status` and `curl http://localhost:3000`.

## 6. Nginx reverse proxy (port 80 → 3000)

Amazon Linux's Nginx loads everything in `/etc/nginx/conf.d/*.conf` (no Ubuntu-style `sites-available`/`sites-enabled`). Create `/etc/nginx/conf.d/portfolio.conf`:

```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;   # replace with your domain once you have one

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

The stock `nginx.conf` ships its own default server block — the `default_server` flag above takes priority over it, so you don't need to touch `nginx.conf` itself.

```bash
sudo nginx -t
sudo systemctl enable --now nginx
```

Visit `http://<ELASTIC_IP>` — site should load.

## 7. Point a domain at it, then add HTTPS

Add an `A` record (and one for `www`) at your registrar pointing to the Elastic IP, then wait for DNS to propagate (`nslookup yourdomain.com` should return the Elastic IP).

Amazon Linux 2023 doesn't ship `certbot` in its repos, so install it via `pip`:

```bash
sudo dnf install -y python3-pip augeas-libs
sudo python3 -m venv /opt/certbot/
sudo /opt/certbot/bin/pip install --upgrade pip
sudo /opt/certbot/bin/pip install certbot certbot-nginx
sudo ln -sf /opt/certbot/bin/certbot /usr/bin/certbot

sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com --redirect
```

Certbot edits the Nginx config for you and sets up HTTPS + an HTTP→HTTPS redirect.

### Auto-renewal

AL2023 has no `cron` installed by default, so use a systemd timer instead of the usual certbot cron job:

`/etc/systemd/system/certbot-renew.service`:
```ini
[Unit]
Description=Certbot Renewal

[Service]
Type=oneshot
ExecStart=/opt/certbot/bin/certbot renew --quiet --deploy-hook "systemctl reload nginx"
```

`/etc/systemd/system/certbot-renew.timer`:
```ini
[Unit]
Description=Run certbot renew twice daily

[Timer]
OnCalendar=*-*-* 03,15:00:00
RandomizedDelaySec=3600
Persistent=true

[Install]
WantedBy=timers.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now certbot-renew.timer
```

Verify it'll actually renew when the time comes: `sudo /opt/certbot/bin/certbot renew --dry-run`.

## Redeploying after changes

```bash
cd ~/portfolio
git pull
npm ci
npm run build
pm2 restart portfolio
```
