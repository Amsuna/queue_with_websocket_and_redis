# Clinic Queue (WebSocket + Redis)

A real-time clinic reservation queue built with **Express**, **Socket.IO**, and **Redis**. It includes both a **Reception Desk** interface for staff and a **Waiting Room Display** screen for patients, synced instantaneously across every connected browser.

## Features

- **Reception Desk (`/`)**
  - Add new reservations with optional phone number, visit reason, initial status (`waiting` / `confirmed`), and priority (`normal` / `urgent`).
  - One-click **Call Next Patient** button that promotes the next confirmed (or waiting) patient to *In Room* and marks the previous one *Completed*.
  - Confirm arrivals, send patients in, mark visits completed, or remove reservations.
  - Drag-and-drop and Up/Down button reordering backed by atomic Redis writes.
  - Live summary counters and filter tabs (*Active*, *All*, *Completed*).
- **Waiting Room Display (`/display`)**
  - High-contrast "Now Serving" hero display and "Up Next" queue list.
  - Live clock and Web Audio API chime toggle when a patient is called.
- **API & Healthcheck**
  - `GET /api/queue` — returns the current sorted queue snapshot and summary stats.
  - `GET /health` — reports server and Redis connection health (`200` when connected, `503` when degraded).

## Quick Start with Docker Compose (Recommended)

```bash
docker compose up --build
```

Then open:
- **Reception Desk:** http://localhost:3000
- **Waiting Room Display:** http://localhost:3000/display

## Running Locally

1. Start a local Redis instance (e.g., via Docker):
   ```bash
   docker run -d --name redis -p 6379:6379 redis:7-alpine
   ```
2. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   # or with auto-reload:
   npm run dev
   ```

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP server port |
| `REDIS_HOST` | `127.0.0.1` | Redis server hostname |
| `REDIS_PORT` | `6379` | Redis server port |
| `REDIS_URL` | — | Optional full Redis connection URL |
| `REDIS_PASSWORD` | — | Optional Redis password |

## Socket.IO Events

### Client → Server
| Event | Payload | Description |
| --- | --- | --- |
| `get_queue` | — | Request the latest queue snapshot |
| `add_new_reservation` | `{ name, phone?, reason?, priority?, status? }` or legacy nested format | Add a reservation |
| `confirm_reservation` | `{ arrange_number }` | Mark a patient as confirmed |
| `is_in` | `{ arrange_number }` | Move a patient into the room (completes any previous *In Room* patient) |
| `complete_reservation` | `{ arrange_number }` | Mark a visit as completed |
| `remove_reservation` | `{ arrange_number }` | Delete a reservation |
| `rearrange_reservation` | `{ order: [id1, id2, ...] }` or legacy nested format | Atomically reorder the queue |
| `call_next` | — | Call the next confirmed or waiting patient |
| `clear_completed` | — | Remove completed reservations |
| `reset_queue` | — | Clear the entire queue and reset ticket numbers |

### Server → Client
- `queue_updated` — sorted queue payload (`{ items, stats, current, nextUp, raw }`)
- `patient_called` — emitted when a patient moves into the room
- `queue_error` — emitted to the requesting socket if validation or Redis fails
- `chat message` — legacy raw Redis hash map emitted for backward compatibility
