# Contributing to PokerTeam

Thank you for considering contributing to the PokerTeam project! This document will help you get started.

## Tech Stack

- **Backend**: Laravel 11 (PHP 8.2+)
- **Frontend**: React 19, TypeScript, TailwindCSS 4
- **Full Stack Glue**: Inertia.js
- **Real-time**: Laravel Reverb (WebSockets)
- **Database**: MySQL 8.0

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone <url>
    cd pokerteam
    ```

2.  **Install Dependencies**:
    ```bash
    composer install
    npm install
    ```

3.  **Environment Setup**:
    ```bash
    cp .env.example .env
    php artisan key:generate
    ```
    Configure your database in `.env`.

4.  **Run Infrastructure**:
    We use Docker for the database.
    ```bash
    docker-compose up -d
    php artisan migrate
    ```

5.  **Start Development Servers**:
    You need three terminal processes running:
    
    *Terminal 1 (Vite)*:
    ```bash
    npm run dev
    ```
    
    *Terminal 2 (Laravel)*:
    ```bash
    php artisan serve
    ```
    
    *Terminal 3 (Reverb & Queue)*:
    ```bash
    php artisan reverb:start
    php artisan queue:listen
    ```

## Project Structure

- `app/Models`: Eloquent models (`Room`, `Participant`, `Vote`, `Message`).
- `app/Events`: Broadcast events (`RoomUpdated`, `NewMessage`).
- `app/Http/Controllers`: Backend logic.
- `resources/js/pages`: Inertia page components (`Welcome.tsx`, `Room.tsx`).
- `resources/js/components`: Reusable UI components (`PokerTable`, `VotingCards`).

## Code Style

- **PHP**: Follows PSR-12. Run `./vendor/bin/pint` to fix style issues.
- **TypeScript/React**: Uses Prettier. Run `npm run format` to format code.

## Workflow

1.  Create a feature branch (`feature/my-feature`).
2.  Make changes.
3.  Ensure build passes (`npm run build`).
4.  Submit a Pull Request.
