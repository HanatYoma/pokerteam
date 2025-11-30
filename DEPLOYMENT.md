# Deployment Guide

This guide outlines the steps to deploy the Planning Poker application to a production server.

## Prerequisites

Ensure your server meets the following requirements:
- **PHP**: 8.2 or higher
- **Composer**: Latest version
- **Node.js**: 20.x or higher
- **MySQL**: 8.0 or higher
- **Nginx** or **Apache**
- **Supervisor** (for Queue and Reverb)

## 1. Clone and Install

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd pokerteam
    ```

2.  Install PHP dependencies:
    ```bash
    composer install --optimize-autoloader --no-dev
    ```

3.  Install Node.js dependencies and build assets:
    ```bash
    npm install
    npm run build
    ```

## 2. Environment Configuration

1.  Copy the example environment file:
    ```bash
    cp .env.example .env
    ```

2.  Edit `.env` and configure your production settings:
    ```ini
    APP_ENV=production
    APP_DEBUG=false
    APP_URL=https://your-domain.com

    DB_CONNECTION=mysql
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_DATABASE=poker_db
    DB_USERNAME=poker_user
    DB_PASSWORD=your_secure_password

    # Reverb (WebSocket) Configuration
    REVERB_APP_ID=your_app_id
    REVERB_APP_KEY=your_app_key
    REVERB_APP_SECRET=your_app_secret
    REVERB_HOST="your-domain.com"
    REVERB_PORT=8080
    REVERB_SCHEME=https

    VITE_REVERB_APP_KEY="${REVERB_APP_KEY}"
    VITE_REVERB_HOST="${REVERB_HOST}"
    VITE_REVERB_PORT="${REVERB_PORT}"
    VITE_REVERB_SCHEME="${REVERB_SCHEME}"
    ```

3.  Generate the application key:
    ```bash
    php artisan key:generate
    ```

## 3. Database Setup

Run the database migrations:
```bash
php artisan migrate --force
```

## 4. Web Server Configuration (Nginx Example)

Configure Nginx to serve the application. Ensure you proxy WebSocket traffic for Reverb.

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/pokerteam/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
    
    # Reverb WebSocket Proxy
    location /app {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 5. Supervisor Configuration

Use Supervisor to keep the Queue Worker and Reverb Server running.

Create a configuration file `/etc/supervisor/conf.d/poker-worker.conf`:

```ini
[program:poker-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /path/to/pokerteam/artisan queue:listen --tries=3
autostart=true
autorestart=true
user=www-data
numprocs=1
redirect_stderr=true
stdout_logfile=/path/to/pokerteam/storage/logs/worker.log
stopwaitsecs=3600

[program:poker-reverb]
process_name=%(program_name)s
command=php /path/to/pokerteam/artisan reverb:start
autostart=true
autorestart=true
user=www-data
numprocs=1
redirect_stderr=true
stdout_logfile=/path/to/pokerteam/storage/logs/reverb.log
```

Update Supervisor:
```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start all
```

## 6. Final Steps

1.  Cache configuration and routes:
    ```bash
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    ```

2.  Ensure permissions are correct:
    ```bash
    chown -R www-data:www-data /path/to/pokerteam
    chmod -R 775 /path/to/pokerteam/storage /path/to/pokerteam/bootstrap/cache
    ```

Your application should now be live!
