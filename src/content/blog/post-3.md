---
title: "Setup Loki Grafana Tempo Prometheus untuk PHP"
description: "Deployment"
pubDate: "2026-06-04"
---

# LGTP Stack

## Apa yang dibutuhkan:
- Ubuntu 22.04 LTS (2vCPU, 4Gb, 40Gb)
- Laravel 12 App (PHP)
- PHP 8.4
- Node 24 & NPM 11
- MySQL 8
- Nginx
- Docker
- Loki
- Grafana
- Tempo
- Prometheus

## Referensi:
- Laravel 12 App
- How to install MySQL 5.7 or 8 on Ubuntu 18.04, 20.04, 22.04
- Install Docker Engine on Ubuntu | Docker Docs

---

## Step by Stepnya:

### 1. Setup MySQL

```bash
sudo apt update
sudo apt install mysql-server-8.0
sudo systemctl start mysql
sudo systemctl status mysql
sudo mysql_secure_installation
```

- VALIDATE PASSWORD COMPONENT => `n`
- Remove anonymous users? => `y`
- Disallow root login remotely? => `y`
- Remove test database and access to it? => `y`
- Reload privilege tables now? => `y`

```sql
mysql -u root -p
CREATE USER 'app'@'localhost' IDENTIFIED BY 'pazzword';
CREATE DATABASE laravel_12;
GRANT ALL PRIVILEGES ON laravel_12.* TO 'app'@'localhost';
```

---

### 2. Setup PHP

```bash
sudo LC_ALL=C.UTF-8 add-apt-repository ppa:ondrej/php
sudo apt update
sudo apt install -y php8.4-mysql php8.4-xml php8.4-fpm php8.4-curl php8.4-intl php8.4-mbstring unzip
curl -sS https://getcomposer.org/installer -o /tmp/composer-setup.php
HASH=`curl -sS https://composer.github.io/installer.sig`
echo $HASH
php -r "if (hash_file('SHA384', '/tmp/composer-setup.php') === '$HASH') { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;"
sudo php /tmp/composer-setup.php --install-dir=/usr/local/bin --filename=composer
composer --version
```

---

### 3. Setup Node & NPM

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.4/install.sh | bash
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm install 24
```

---

### 4. Setup Laravel 12 APP

```bash
cd /home/
mkdir project && cd project
git clone https://github.com/jeremykenedy/laravel-auth.git laravel_12
cp .env.example .env
nano .env
```

Edit `.env`:

```env
DB_DATABASE=laravel_12
DB_USERNAME=app
DB_PASSWORD=pazzword
```

```bash
composer update
```

---

### 5. Setup Nginx

```bash
sudo apt update
sudo apt install nginx
systemctl start nginx
systemctl status nginx
curl -I http://localhost
sudo chown -R $USER:www-data /home/project/laravel_12/storage
sudo chmod -R 775 /home/project/laravel_12/storage
sudo nano /etc/nginx/sites-available/lgtp_stack
```

Isi konfigurasi Nginx:

```nginx
server {
    listen 8080;
    server_name _;
    root /home/project/lgtp/laravel_12/public;
    index index.php;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php8.4-fpm.sock;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/lgtp_stack /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

### 6. Setup LGTP Stack
