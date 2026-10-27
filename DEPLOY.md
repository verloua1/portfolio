# Deploying to AWS EC2 (free tier, Ubuntu)

This app is a standard Next.js app — built with `next build`, served with `next start`, kept alive with PM2, and exposed to the internet through Nginx as a reverse proxy.

## 1. Launch & connect to the instance

- Launch a free-tier EC2 instance (Ubuntu 22.04/24.04 LTS, t2.micro/t3.micro).
- Security group: allow inbound **22** (SSH), **80** (HTTP), and **443** (HTTPS, once you add a domain/cert).
- Connect: `ssh -i your-key.pem ubuntu@<EC2_PUBLIC_IP>`

## 2. Install Node.js, PM2, and Nginx

```bash
sudo apt update && sudo apt upgrade -y

# Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# PM2 (process manager)
sudo npm install -g pm2

# Nginx
sudo apt install -y nginx
```

## 3. Get the code onto the instance

```bash
cd ~
git clone <your-repo-url> portfolio
cd portfolio
npm ci
```

(If you're not using git yet, `scp -i your-key.pem -r ./portfolio ubuntu@<EC2_PUBLIC_IP>:~/portfolio` works too.)

## 4. Build and start with PM2

```bash
npm run build
pm2 start npm --name portfolio -- start -- -p 3000
pm2 save
pm2 startup   # run the command it prints, so PM2 survives reboots
```

Check it's running: `pm2 status` and `curl http://localhost:3000`.

## 5. Nginx reverse proxy (port 80 → 3000)

Create `/etc/nginx/sites-available/portfolio`:

```nginx
server {
    listen 80;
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

Enable it and reload:

```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

Visit `http://<EC2_PUBLIC_IP>` — site should load.

## 6. (Optional) HTTPS with a domain

Point a domain's A record at the EC2 public IP, then:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Certbot edits the Nginx config and sets up auto-renewal.

## Redeploying after changes

```bash
cd ~/portfolio
git pull
npm ci
npm run build
pm2 restart portfolio
```
