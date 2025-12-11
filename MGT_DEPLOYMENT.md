# Deploying to MGT Commerce

MGT Commerce provides a high-performance stack on AWS (Nginx, PHP-FPM, MySQL, Varnish/Redis). This guide details how to deploy the Planning Poker application to an MGT server.

## 1. Server Preparation

### File Structure
MGT servers typically use the following directory structure for applications:
`/home/cloudpanel/htdocs/your-domain.com/`
*Note: Verify your specific user and path. It might be `mgt` or `deploy` user.*

### Database
Create a new database and user for the application using your MGT Control Panel or via command line if you have root access.

## 2. Services & Ports (Required)

To run this application successfully in an MGT container, you need **3 main components**:

1.  **Web Server (Nginx + PHP-FPM)**
    *   **Port**: 80 (HTTP) & 443 (HTTPS)
    *   **Purpose**: Serves the React frontend and Laravel API.

2.  **Database (MySQL)**
    *   **Port**: 3306 (Internal)
    *   **Purpose**: Stores users, rooms, and votes.

3.  **WebSocket Server (Laravel Reverb)**
    *   **Port**: 8080 (Internal or Exposed)
    *   **Purpose**: Real-time updates for voting and reveals.
    *   **Important**: For MGT, we recommend running Reverb on port 8080 internally and using Nginx to proxy traffic from port 443 (path `/app`) to it. This avoids firewall issues and handles SSL automatically.
    
    *If you see an error like `WebSocket connection to 'wss://localhost:8080...' failed`, it means your build is trying to connect to localhost instead of your public domain. You must set `VITE_REVERB_HOST` to your actual domain name.*

## 3. Deployment Steps

1.  **Connect to Server**:
    SSH into your server:
    ```bash
    ssh mgt@your-server-ip
    ```

2.  **Clone Repository**:
    Navigate to your web root and clone the app:
    ```bash
    cd /home/cloudpanel/htdocs/
    git clone <repository-url> poker
    cd poker
    ```

3.  **Install Dependencies**:
    ```bash
    composer install --optimize-autoloader --no-dev
    npm install
    npm run build
    ```

4.  **Environment Setup**:
    ```bash
    cp .env.example .env
    php artisan key:generate
    ```
    
    Update `.env` with your database credentials and domain:
    ```ini
    APP_URL=https://your-domain.com
    DB_DATABASE=your_db_name
    DB_USERNAME=your_db_user
    DB_PASSWORD=your_db_password
    
    # Reverb Configuration (Using Nginx Proxy)
    REVERB_APP_ID=my-app-id
    REVERB_APP_KEY=my-app-key
    REVERB_APP_SECRET=my-app-secret
    REVERB_HOST="your-domain.com"
    REVERB_PORT=443
    REVERB_SCHEME=https
    
    VITE_REVERB_APP_KEY="${REVERB_APP_KEY}"
    VITE_REVERB_HOST="${REVERB_HOST}"
    VITE_REVERB_PORT="${REVERB_PORT}"
    VITE_REVERB_SCHEME="${REVERB_SCHEME}"
    ```

5.  **Run Migrations**:
    ```bash
    php artisan migrate --force
    ```

## 3. Nginx Configuration

You need to configure Nginx to serve the site and proxy WebSocket traffic.
Edit your Nginx vhost configuration (usually in `/etc/nginx/sites-available/` or via MGT Panel).

Add/Update the configuration:

```nginx
server {
    listen 80;
    listen 443 ssl http2;
    server_name your-domain.com;
    root /home/cloudpanel/htdocs/your-domain.com/poker/public; # Update path

    # SSL Configuration (Managed by MGT usually)
    # ssl_certificate ...

    index index.php;
    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    # Reverb WebSocket Proxy (Crucial for Real-time)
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

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock; # Verify PHP version socket
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
}
```

**Restart Nginx**:
```bash
sudo systemctl restart nginx
```

## 4. Process Management (Supervisor)

You must keep the Reverb server and Queue worker running.

1.  Create Supervisor config: `/etc/supervisor/conf.d/poker.conf`

    ```ini
    [program:poker-worker]
    command=php /home/cloudpanel/htdocs/your-domain.com/poker/artisan queue:listen --tries=3
    user=mgt
    autostart=true
    autorestart=true
    redirect_stderr=true
    stdout_logfile=/home/cloudpanel/htdocs/your-domain.com/poker/storage/logs/worker.log

    [program:poker-reverb]
    command=php /home/cloudpanel/htdocs/your-domain.com/poker/artisan reverb:start
    user=mgt
    autostart=true
    autorestart=true
    redirect_stderr=true
    stdout_logfile=/home/cloudpanel/htdocs/your-domain.com/poker/storage/logs/reverb.log
    ```

2.  Update Supervisor:
    ```bash
    sudo supervisorctl reread
    sudo supervisorctl update
    sudo supervisorctl start all
    ```

## 5. Permissions

Ensure the web server user (usually `mgt` or `www-data`) owns the files:

```bash
chown -R mgt:mgt /home/cloudpanel/htdocs/your-domain.com/poker
chmod -R 775 /home/cloudpanel/htdocs/your-domain.com/poker/storage
```
