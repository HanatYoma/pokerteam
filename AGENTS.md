# AGENTS.md

## Project Context
**Name**: PokerTeam
**Purpose**: Real-time Planning Poker application for agile teams.
**Stack**: Laravel 11, React 19 (Inertia), MySQL, Laravel Reverb (WebSockets).

## Architecture Overview
- **Monolith**: This is a monolithic Laravel application using Inertia.js to serve React components as views.
- **Routing**: Defined in `routes/web.php`. Ziggy is used to expose routes to the frontend (`route('name')`).
- **Real-time**: 
    - **Backend**: Events implement `ShouldBroadcast`.
    - **Frontend**: `laravel-echo` listens for events and triggers `router.reload()` to fetch fresh data.
    - **Channel**: `rooms.{uuid}`.

## Key Entities
- **Room**: Identified by `uuid`. Has `options` (JSON) for custom card values.
- **Participant**: Linked to `Room`. Uses `session_id` to identify users without login.
- **Vote**: Linked to `Participant` and `Room`.
- **Message**: Chat messages in the room.

## Conventions
- **UUIDs**: Used for public-facing Room IDs.
- **Session ID**: Used for "authentication" of anonymous users.
- **State Management**: Server-driven. The frontend receives the full state via props (`room`, `participants`, `votes`) and re-fetches it on broadcast events. Avoid complex client-side state where possible; rely on the server as the source of truth.

## Common Tasks

### Adding a New Feature
1.  **Database**: Create migration if needed.
2.  **Model**: Update `$fillable` and relationships.
3.  **Controller**: Implement logic. Broadcast `RoomUpdated` event after mutation.
4.  **Frontend**: Update `types/index.d.ts`. Update React components.

### Debugging Real-time
- Check `routes/channels.php` for authorization logic.
- Ensure `php artisan reverb:start` is running.
- Check Browser Console for WebSocket connection errors.
- Verify `RoomUpdated` event is dispatched in Controller.

## Recent Features (Context)
- **Custom Cards**: Rooms have an `options` column. Users can add custom voting values.
- **Charts**: `recharts` is used in `Room.tsx` to visualize vote distribution.
- **Average Display**: Calculated on the frontend in `Room.tsx`.

## File Map
- `routes/web.php`: Main entry for routes.
- `resources/js/pages/Room.tsx`: Main game logic and UI composition.
- `app/Events/RoomUpdated.php`: Critical event for state sync.
