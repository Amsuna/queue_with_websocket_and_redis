# Clinic Queue (طابور العيادة) — Complete Step-by-Step Guide

Welcome! This app helps a clinic manage its patient waiting line in real time.

It has **two screens** that stay in sync automatically:
1. **Reception Desk** — the screen the receptionist uses to add patients, confirm arrivals, change the order, and call the next person in.
2. **Waiting Room Display** — a big, easy-to-read screen for the waiting room TV that shows **who is being seen right now** and **who is next**, with an optional gentle chime sound.

The app works in **both Arabic (العربية)** and **English**, and you can switch between them anytime with one click.

> **Don't worry if you are new to computers!** Follow every small numbered step below in order. You do not need to know how to code.

---

## Part 1: One-Time Setup (Install Docker Desktop)

Docker Desktop is a free program that runs everything this app needs behind the scenes so you don't have to install multiple technical tools. **You only need to do this once.**

### On Windows
1. Open your web browser (Chrome, Edge, or Firefox).
2. Go to: **https://www.docker.com/products/docker-desktop/**
3. Click the blue button that says **Download for Windows**.
4. When the download finishes, open your **Downloads** folder and double-click the file named `Docker Desktop Installer.exe`.
5. If Windows asks *"Do you want to allow this app to make changes?"*, click **Yes**.
6. Keep the default checkboxes ticked and click **OK**.
7. Wait until it finishes installing, then click **Close and restart** (your computer will restart).
8. After your computer turns back on, open the **Start** menu, type **Docker Desktop**, and click it.
9. If it asks you to accept the terms, click **Accept**. If it asks you to sign in, you can click **Continue without signing in**.
10. Look at the **bottom-left corner** of the Docker Desktop window. Wait until you see a **green bar** or the words **Engine running**. Leave Docker Desktop open in the background.

### On Mac
1. Open your web browser (Safari or Chrome).
2. Go to: **https://www.docker.com/products/docker-desktop/**
3. Click **Download for Mac** (if asked to choose: newer Macs from late 2020 onward use **Apple Silicon**; older Macs use **Intel Chip**).
4. Open your **Downloads** folder and double-click `Docker.dmg`.
5. In the small window that appears, drag the **Docker** whale icon into the **Applications** folder.
6. Open **Applications** and double-click **Docker**.
7. If macOS warns you that it was downloaded from the internet, click **Open**.
8. Click **Accept** if asked about terms, and click **Continue without signing in** if asked to log in.
9. Wait until the **bottom-left corner** says **Engine running** (green). Leave Docker Desktop open.

---

## Part 2: Download the App onto Your Computer

1. Open your web browser and go to:
   **https://github.com/Amsuna/queue_with_websocket_and_redis**
2. Near the top right of the file list, find and click the **green button** labeled **`<> Code`**.
3. In the small menu that drops down, click **Download ZIP**.
4. Wait a few seconds for the file to finish downloading.
5. Open your **Downloads** folder. You will see a zipped file called `queue_with_websocket_and_redis-master.zip`.
6. **Unzip (extract) the file:**
   - **On Windows:** Right-click the file → click **Extract All...** → click **Extract**.
   - **On Mac:** Double-click the file. A regular folder will appear right next to it.
7. *(Recommended)* Move the extracted folder somewhere easy to find, like your **Desktop**.

---

## Part 3: Open the Command Window Inside the App Folder

A "command window" is a simple black (or white) text box where you can paste a single line to start the app.

### On Windows
1. Open the extracted folder `queue_with_websocket_and_redis-master` (make sure you can see files like `docker-compose.yml` and `package.json` inside it).
2. Click once on the **empty space in the white address bar** at the very top of the folder window (where the folder path is written).
3. Type the three letters:
   ```text
   cmd
   ```
4. Press the **Enter** key on your keyboard.
5. A black window will pop up. That is your command window!

### On Mac
1. Open **Finder** and find the extracted folder `queue_with_websocket_and_redis-master` (don't go inside it yet).
2. **Right-click** (or hold **Control** and click) on the folder.
3. Click **New Terminal at Folder**.
4. A small text window will pop up. That is your command window!

---

## Part 4: Start the App

1. Make sure **Docker Desktop** is open and says **Engine running**.
2. In the command window you just opened, **copy** this exact line:
   ```bash
   docker compose up --build
   ```
3. **Paste** it into the command window:
   - **On Windows:** Right-click inside the black window to paste (or press `Ctrl + V`).
   - **On Mac:** Press `Command (⌘) + V`.
4. Press the **Enter** key on your keyboard.
5. **Now wait patiently (1 to 3 minutes the very first time).** You will see lots of text scrolling by — that is completely normal! It is downloading and setting up the app for you.
6. Look for this exact message near the bottom:
   ```text
   Clinic Queue server listening on http://localhost:3000
   Redis connected (redis:6379)
   ```
7. When you see that line, **the app is running!**
8. **Important:** Do **not** close the command window while you are using the app. You can minimize it if it gets in the way.

---

## Part 5: Open the App in Your Web Browser

1. Open Chrome, Edge, Safari, or Firefox.
2. Click the address bar at the very top of the browser.
3. To open the **Reception Desk**, type (or copy and paste) this address and press **Enter**:
   ```text
   http://localhost:3000
   ```
4. You should now see **طابور العيادة — مكتب الاستقبال** (Clinic Queue — Reception Desk).
5. Look near the top of the page for a small **green pill** that says:
   - **متصل مباشر** (in Arabic) or **Live** (in English).
   - That confirms everything is connected and working properly!

### Opening the Waiting Room Display Screen
1. At the top of the Reception Desk page, click the button **شاشة الانتظار** (**Waiting Room Display**).
   - *Or* open a new browser tab and go to:
     ```text
     http://localhost:3000/display
     ```
2. Drag that tab onto a second monitor or TV screen if your clinic has one, and press **F11** (Windows) to make it full screen.
3. On the Waiting Room Display, click the **التنبيه الصوتي متوقف** (**Chime off**) button **once** to turn the sound chime **on** (`التنبيه الصوتي يعمل` / `Chime on`). You will hear a soft two-note chime when it turns on and every time a new patient is called.

---

## Part 6: How to Use the App Every Day

### Switch Between Arabic and English
- Click the **`English`** button at the top of the page to switch everything to English (left-to-right).
- Click the **`العربية`** button at the top of the page to switch everything back to Arabic (right-to-left).
- Your choice is remembered automatically the next time you open the page.

### Add a New Patient
1. Look at the **New Reservation / حجز جديد** form.
2. Click the **Patient name / اسم المريض** box and type the patient's name (in Arabic or English — for example: `سارة أحمد` or `Sara Ahmed`).
3. *(Optional)* Type their **Phone / رقم الهاتف**.
4. *(Optional)* Type the **Reason / سبب الزيارة** (for example: `كشف` or `متابعة`).
5. Choose **Priority / الأولوية**:
   - **Normal / عادي** — adds the patient to the end of the line.
   - **Urgent / عاجل (تقديم الدور)** — moves the patient right to the front of the waiting line.
6. Choose **Initial status / الحالة المبدئية**:
   - **Waiting / في الانتظار** — patient is booked and waiting.
   - **Confirmed / مؤكد** — patient has already arrived at the clinic (confirmed patients are called first!).
7. Click the teal button **Add to Queue / إضافة إلى الطابور**.
8. The patient immediately gets a ticket number (like `#1`, `#2`, `#3`) and appears on **both** screens at the exact same moment.

### Confirm a Patient Has Arrived
- Find the patient in the **Live Queue / الطابور المباشر** list.
- Click the **Confirm / تأكيد الحضور** button next to their name.
- Their badge turns green (**Confirmed / مؤكد**).

### Call the Next Patient In
- Click the big dark button at the top labeled **Call Next Patient / استدعاء المريض التالي**.
- The next confirmed patient (or the first waiting patient if none are confirmed) automatically moves to **Now in room / داخل غرفة الكشف الآن**.
- The Waiting Room Display updates immediately and plays the soft chime (if turned on).
- Anyone who was previously inside the room is automatically marked **Completed / مكتمل**.

### Send a Specific Patient In (Skip Ahead)
- Click the teal **Send In / دخول الكشف** button on that patient's row.

### Finish a Patient's Visit
- Click **Mark Completed / إنهاء الكشف** on the top green-teal banner, **or** click **Complete / إنهاء** on the patient's row.

### Change the Order of the Line
You have two easy ways:
- **Mouse / Drag-and-drop:** Click and hold the six-dot handle on the edge of a patient's row, drag it up or down, and let go.
- **Buttons:** Click the small **↑** (Move up) or **↓** (Move down) arrow buttons on the patient's row.

### Remove a Patient
- Click the small **×** button on the right/left side of the patient's row to remove their reservation from the line.

### Filter the List
At the top of the queue list, click:
- **Active / النشط** — hides finished visits so you only see people still waiting or inside.
- **All / الكل** — shows everyone from today.
- **Completed / المكتمل** — shows only finished visits.

### Clean Up at the End of the Day
- **Clear completed / مسح المكتمل** — removes only finished visits and keeps anyone still waiting.
- **Reset queue / إعادة تعيين الطابور** — clears **everyone** and resets ticket numbers back to `#1` for a fresh day (it will ask you to confirm first so you can't click it by accident).

---

## Part 7: How to Stop the App (and Start It Again Tomorrow)

### To Stop the App
1. Go back to the **command window** you left running.
2. Hold the **Ctrl** key and press **C** (`Ctrl + C`) on your keyboard.
3. Wait a few seconds until the text stops moving.
4. You can now safely close the command window.

*(Don't worry — any patients saved in the queue are safely stored and will still be there when you turn the app back on!)*

### To Start the App Again Tomorrow
1. Open **Docker Desktop** and wait until it says **Engine running**.
2. Open the command window inside the app folder (same as **Part 3**).
3. Paste this shorter command and press **Enter**:
   ```bash
   docker compose up
   ```
4. It will start in just a few seconds!
5. Open your browser and go to **http://localhost:3000**.

---

## Part 8: Common Problems & Simple Fixes

| Problem | Easy Fix |
| --- | --- |
| The command window says **`docker is not recognized`** or **`Cannot connect to the Docker daemon`** | Make sure **Docker Desktop** is installed and open, and wait until the bottom-left corner turns green and says **Engine running**. Then try the command again. |
| The browser says **"This site can't be reached"** | Check that the command window is still open and shows `Clinic Queue server listening on http://localhost:3000`. Double-check the address is `http://localhost:3000` (not `https://`). |
| Top badge says **غير متصل / Disconnected** | The app is trying to reconnect. Check that the command window wasn't closed or paused, and refresh the browser page (`F5`). |
| Error says **port 3000 is already in use** | The app is probably already running in another window. Close any other command windows running the app, or visit `http://localhost:3000` directly. |
| No chime sound on the Waiting Room Display | Click the **التنبيه الصوتي متوقف / Chime off** button on the display page to turn it on, and check that your computer/TV speakers are not muted. |
| The page is in the wrong language | Click **`العربية`** or **`English`** in the top bar. You can also open `http://localhost:3000?lang=ar` (Arabic) or `http://localhost:3000?lang=en` (English). |
| You want a completely fresh copy after changing files | Stop the app (`Ctrl + C`), then run `docker compose up --build` again. |

---

## For Developers (Technical Reference)

### Project Routes
- `GET /` — Reception Desk UI (defaults to Arabic RTL, toggleable to English LTR)
- `GET /display` — Waiting Room Display UI
- `GET /api/queue` — JSON snapshot of the sorted queue and stats
- `GET /health` — Healthcheck endpoint (`200` when Redis is connected, `503` otherwise)

### Running Locally Without Docker for the App
1. Start Redis locally (for example: `docker run -d --name redis -p 6379:6379 redis:7-alpine`).
2. Install dependencies and start:
   ```bash
   npm install
   npm start
   # or with auto-reload:
   npm run dev
   ```

### Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP server port |
| `REDIS_HOST` | `127.0.0.1` | Redis server hostname |
| `REDIS_PORT` | `6379` | Redis server port |
| `REDIS_URL` | — | Optional full Redis connection URL |
| `REDIS_PASSWORD` | — | Optional Redis password |

### Socket.IO Events

**Client → Server**
- `get_queue` — request the latest queue snapshot
- `add_new_reservation` — `{ name, phone?, reason?, priority?, status? }` (also supports legacy nested format)
- `confirm_reservation` — `{ arrange_number }`
- `is_in` — `{ arrange_number }` (marks any previous *In Room* patient as *Completed*)
- `complete_reservation` — `{ arrange_number }`
- `remove_reservation` — `{ arrange_number }`
- `rearrange_reservation` — `{ order: [id1, id2, ...] }` (also supports legacy nested format)
- `call_next` — promote next confirmed (or waiting) patient into the room
- `clear_completed` — remove completed visits
- `reset_queue` — clear the entire queue and reset ticket numbers

**Server → Client**
- `queue_updated` — sorted queue payload (`{ items, stats, current, nextUp, raw }`)
- `patient_called` — emitted when a patient is called into the room
- `queue_error` — emitted to the requesting socket on validation or Redis failure
- `chat message` — legacy raw Redis hash map emitted for backward compatibility
