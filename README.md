# PokerTeam - Real-time Planning Poker

A modern, real-time Planning Poker application built with Laravel, React, and WebSockets. Designed for agile teams to estimate story points collaboratively and efficiently.

![PokerTeam Screenshot](https://via.placeholder.com/800x400?text=PokerTeam+App)

## Features

-   **Real-time Interaction**: Instant updates for voting, revealing cards, and resetting the game using Laravel Reverb.
-   **Room Management**: Create unique rooms and share links for team members to join.
-   **Custom Cards**: Add custom voting values to the deck on the fly.
-   **Visualizations**: View vote distribution charts and average scores instantly.
-   **Chat**: Integrated team chat within each room.
-   **Responsive Design**: Works seamlessly on desktop and mobile.

## Tech Stack

-   **Backend**: Laravel 11
-   **Frontend**: React 19, TypeScript, TailwindCSS 4, Inertia.js
-   **Real-time**: Laravel Reverb (WebSockets)
-   **Database**: MySQL 8.0

## 🚀 Local Development

Follow these steps to get the project running on your local machine.

### Prerequisites
-   PHP 8.2+
-   Node.js 20+
-   Composer
-   Docker (for Database)

### Quick Start

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd pokerteam
    ```

2.  **Install Dependencies**
    ```bash
    composer install
    npm install
    ```

3.  **Setup Environment**
    ```bash
    cp .env.example .env
    php artisan key:generate
    ```
    *Configure your DB credentials in `.env`.*

4.  **Start Infrastructure**
    ```bash
    docker-compose up -d
    php artisan migrate
    ```

5.  **Run the App**
    You need to run these commands in separate terminals:
    ```bash
    # Terminal 1: Frontend Build Watcher
    npm run dev

    # Terminal 2: Laravel Server
    php artisan serve

    # Terminal 3: WebSocket Server & Queue
    php artisan reverb:start
    php artisan queue:listen
    ```

For more details, see [CONTRIBUTING.md](.gemini/antigravity/brain/5ecfc85d-aa90-409e-a954-b92489d633b0/CONTRIBUTING.md).

## 📦 Deployment

We have detailed guides for deploying to production environments:

-   **General Production**: [Deployment Guide](.gemini/antigravity/brain/5ecfc85d-aa90-409e-a954-b92489d633b0/deployment.md)
-   **MGT Commerce**: [MGT Deployment Guide](.gemini/antigravity/brain/5ecfc85d-aa90-409e-a954-b92489d633b0/mgt_deployment.md)

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guidelines](.gemini/antigravity/brain/5ecfc85d-aa90-409e-a954-b92489d633b0/CONTRIBUTING.md) to get started.

## 🤖 For AI Agents

If you are an AI agent working on this codebase, please refer to [AGENTS.md](.gemini/antigravity/brain/5ecfc85d-aa90-409e-a954-b92489d633b0/AGENTS.md) for context and architectural overview.
