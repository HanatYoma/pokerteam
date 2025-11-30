# Planning Poker Application Walkthrough

I have successfully implemented the Planning Poker application. Here is how to use it:

## Features Implemented
- **Create Room**: Generate a unique room for your team.
- **Real-time Updates**: Voting, revealing, and resetting happen instantly for all participants using Laravel Reverb (WebSockets).
- **Voting**: Participants can vote on story points (1, 2, 3, 5, 8, 13, 20).
- **Chat**: Real-time chat for team communication.
- **Docker Support**: MySQL database running in Docker.

## How to Run

1.  **Ensure Docker is running**:
    ```bash
    docker compose up -d
    ```

2.  **Start the Laravel server**:
    ```bash
    php artisan serve
    ```

3.  **Start the Reverb server (WebSockets)**:
    ```bash
    php artisan reverb:start
    ```

4.  **Start the Vite development server**:
    ```bash
    npm run dev
    ```

5.  **Start the Queue Worker (optional, but good for broadcasting)**:
    ```bash
    php artisan queue:listen
    ```

## How to Play

1.  Open the application in your browser (usually `http://localhost:8000`).
2.  Click **"Create New Room"**.
3.  Share the URL with your team members.
4.  Enter your name when prompted (or when you try to vote).
5.  Select a card to vote.
6.  Once everyone has voted, click **"Reveal Cards"** to see the estimates.
7.  Click **"Reset Game"** to start a new round.

## Custom Cards
- You can add custom card values to the deck by clicking **"Manage Cards"**.
- Enter a number and click **"Add"**. The new card will appear for all participants instantly.

## Troubleshooting
- If real-time updates are not working, ensure `php artisan reverb:start` is running and your `.env` file has the correct Reverb credentials (default should work).
- If you see database errors, ensure the Docker container is running and migrations have been run (`php artisan migrate`).
