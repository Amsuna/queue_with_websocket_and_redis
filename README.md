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
8. The patient immediately gets a ticket number (like `1`, `2`, `3`) and appears on **both** screens at the exact same moment.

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
- **Reset queue / إعادة تعيين الطابور** — clears **everyone** and resets ticket numbers back to `1` for a fresh day (it will ask you to confirm first so you can't click it by accident).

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

## Part 9: Put the App Online on a VPS (Micro Step-by-Step Guide)

> **What is a VPS?**
> A **VPS** (Virtual Private Server) is simply a small computer that stays turned on 24 hours a day on the internet. Instead of keeping your own laptop open all day at the clinic, you rent a tiny computer from a company on the internet (for example: **Hostinger**, **DigitalOcean**, **Hetzner**, **Vultr**, or **Contabo**). Then your Reception Desk, tablet, and Waiting Room TV can all open the app from a web link!

> **Take it slow.** You do **not** need to understand what the commands mean. Just **copy** each line exactly as shown, **paste** it, and press **Enter** — one small step at a time.

---

### Step 9.1: Rent a VPS (One-Time)
1. Go to any VPS provider website (for example: DigitalOcean, Hostinger, Hetzner, or Vultr) and create an account.
2. Click the button to **Create a new server / VPS** (some websites call it a **Droplet** or **Instance**).
3. When it asks you to choose settings, pick these simple options:
   - **Operating System (OS):** **Ubuntu 24.04** (or **Ubuntu 22.04** — both work great).
   - **Size / Plan:** The smallest plan with **at least 1 GB or 2 GB RAM** (usually around \$4–\$6 per month).
   - **Location / Region:** Pick the city or country closest to your clinic.
   - **Login Method:** Choose **Password** and write down a strong password you can copy and paste later.
4. Click **Create** and wait 1 to 2 minutes until the server says **Running / Active**.
5. **Write down these 3 pieces of information** (you will need them in the next step):
   - **IP Address** — four groups of numbers separated by dots (for example: `123.45.67.89`). Think of this like the server's phone number on the internet.
   - **Username** — usually **`root`**.
   - **Password** — the password you chose (or the one emailed to you).

---

### Step 9.2: Open the Black Window on Your Own Computer
You will type commands into your **own** computer to talk to the VPS over the internet.

- **On Windows:**
  1. Click the **Start** button (the Windows icon at the bottom).
  2. Type **`cmd`** on your keyboard.
  3. Click **Command Prompt** (a black window will open).
- **On Mac:**
  1. Press **`Command (⌘) + Space`** on your keyboard to open Spotlight Search.
  2. Type **`Terminal`** and press **Enter** (a small text window will open).

---

### Step 9.3: Connect to Your VPS
1. Copy this line, **replace `123.45.67.89` with YOUR server's IP Address**, and paste it into the window:
   ```bash
   ssh root@123.45.67.89
   ```
   *(If your VPS gave you a different username instead of `root`, replace `root` with that username.)*
   - **How to paste on Windows:** Right-click inside the black window (or press `Ctrl + V`).
   - **How to paste on Mac:** Press `Command (⌘) + V`.
2. Press the **Enter** key.
3. **First time only:** You might see a question asking:
   `Are you sure you want to continue connecting (yes/no)?`
   - Type the full word **`yes`** and press **Enter**.
4. Next, it will ask for your **password**.
   - **IMPORTANT — Do NOT panic!** When you type or paste your password, **nothing will show up on the screen** (no stars `*`, no dots `•`, no letters). This is a safety feature so nobody looking at your screen can see your password.
   - Type (or right-click / `Command + V` to paste) your password **once**, then press **Enter**.
5. **How to know you are connected:** The beginning of the line will change to something like:
   ```text
   root@my-server:~#
   ```
   **Congratulations!** You are now controlling your VPS!

---

### Step 9.4: Update the Server (One Line)
1. Copy this exact line, paste it into the window, and press **Enter**:
   ```bash
   apt update && apt upgrade -y
   ```
2. Lots of text will scroll down the screen. That is completely normal — it is just updating the server like a phone update.
3. **Wait patiently (1 to 3 minutes)** until the scrolling stops and you see `root@...:~#` again.

---

### Step 9.5: Install Git and Docker on the VPS
These are the two free tools that let the VPS download and run the Clinic Queue app automatically.

1. First, install **Git** (a tool that downloads the app files). Copy, paste, and press **Enter**:
   ```bash
   apt install -y git curl
   ```
   Wait until you see `root@...:~#` again.

2. Next, download and install **Docker** (the tool that runs the app). Copy, paste, and press **Enter**:
   ```bash
   curl -fsSL https://get.docker.com | sh
   ```
   Wait 1 to 2 minutes until you see `root@...:~#` again.

3. Check that Docker installed properly. Copy, paste, and press **Enter**:
   ```bash
   docker --version && docker compose version
   ```
   If you see two version numbers printed on the screen (like `Docker version 27...` and `Docker Compose version v2...`), **everything worked!**

---

### Step 9.6: Download the Clinic Queue App onto the VPS
1. Copy this line, paste it, and press **Enter**:
   ```bash
   git clone https://github.com/Amsuna/queue_with_websocket_and_redis.git
   ```
   Wait a few seconds until you see `done.` and `root@...:~#` again.

2. Move **inside** the app folder you just downloaded. Copy, paste, and press **Enter**:
   ```bash
   cd queue_with_websocket_and_redis
   ```
   Your line should now show `.../queue_with_websocket_and_redis#`.

---

### Step 9.7: Open the App's Door (Firewall Setup)
Think of the firewall like a security guard at your server's front door. We want to let **two** things in:
- **Door `22`** (so **you** can still connect to the server — **always allow this first!**)
- **Door `3000`** (so your clinic browser can open the Clinic Queue app)

We do **NOT** open door `6379` (that is the private database room, and only the app itself needs it).

Copy and paste **each line one by one**, pressing **Enter** after each:

1. Allow your own remote login (SSH):
   ```bash
   ufw allow OpenSSH
   ```
2. Allow the Clinic Queue website:
   ```bash
   ufw allow 3000/tcp
   ```
3. Turn the firewall on:
   ```bash
   ufw enable
   ```
   - If it asks `Command may disrupt existing ssh connections. Proceed with operation (y|n)?`, type **`y`** and press **Enter**.

*(Note: Some VPS websites like DigitalOcean, AWS, or Oracle Cloud also have a separate **"Firewall" / "Security Group"** setting inside their website dashboard. If your website won't open later, check that dashboard and allow **TCP port `3000`** there too.)*

---

### Step 9.8: Start the App 24/7
1. Make sure you are still inside the app folder (`queue_with_websocket_and_redis`).
2. Copy this line, paste it, and press **Enter**:
   ```bash
   docker compose up -d --build
   ```
   *(The `-d` means "run quietly in the background" so the app stays ON even after you close the black window!)*
3. **Wait patiently (1 to 3 minutes the very first time).** Lots of text will scroll past — this is completely normal.
4. When it finishes and you see `root@...:~/queue_with_websocket_and_redis#` again, check that both pieces are running:
   ```bash
   docker compose ps
   ```
   Look for both **`clinic-queue-app`** and **`clinic-queue-redis`** showing **`Up`** (and `healthy`).
5. Do one quick health check:
   ```bash
   curl http://localhost:3000/health
   ```
   If it prints **`"status":"ok"`** and **`"redis":"connected"`**, **your app is officially live on the internet!**

---

### Step 9.9: Open the App from Any Computer, Tablet, or TV
1. Open Chrome, Safari, Edge, or Firefox on **any** device with internet.
2. Click the address bar at the very top.
3. Replace `123.45.67.89` with **YOUR server's IP Address**:
   - **Reception Desk:**
     ```text
     http://123.45.67.89:3000
     ```
   - **Waiting Room Display (for the TV):**
     ```text
     http://123.45.67.89:3000/display
     ```
4. Notice it starts with **`http://`** (no `s` at the end) and ends with **`:3000`**.
5. Check the top of the page for the green pill saying **متصل مباشر** / **Live**.
6. You can now **close the black window** on your computer — the app will keep running 24/7 on the VPS! Even if the VPS restarts, the app turns itself back on automatically.

---

### Step 9.10: Simple Everyday VPS Commands (Save for Later)
Whenever you want to check on, update, or stop your app on the VPS:
1. Connect again with `ssh root@YOUR_IP_ADDRESS` (Step 9.3).
2. Go into the app folder:
   ```bash
   cd queue_with_websocket_and_redis
   ```
3. Pick what you want to do:

| What you want to do | Copy & paste this line |
| --- | --- |
| **Check if the app is running** | `docker compose ps` |
| **See live app messages (press `Ctrl + C` to exit)** | `docker compose logs -f app` |
| **Restart the app** | `docker compose restart` |
| **Stop the app** | `docker compose down` |
| **Start the app again** | `docker compose up -d` |
| **Update to the newest version from GitHub** | `git pull && docker compose up -d --build` |

---

### Step 9.11: Common VPS Problems & Simple Fixes

| Problem | Easy Fix |
| --- | --- |
| Nothing appears when typing the password | That is normal! Linux hides passwords completely. Type or paste it **once** and press **Enter**. |
| **`Permission denied`** when logging in | Double-check your username (usually `root`) and password. Remember uppercase/lowercase letters matter. You can reset the root password from your VPS provider's website dashboard if needed. |
| Browser says **"This site can't be reached"** or keeps spinning | 1. Make sure you typed **`http://`** (not `https://`) and **`:3000`** at the end.<br>2. Make sure you ran `ufw allow 3000/tcp`.<br>3. Log into your VPS provider's website and check if they have a **Cloud Firewall / Security Group** — if so, allow incoming **TCP port `3000`**. |
| Error says **`command not found: docker`** | Go back to **Step 9.5** and run `curl -fsSL https://get.docker.com \| sh`. |
| Error says **`no configuration file provided`** | You are not inside the app folder. Run `cd queue_with_websocket_and_redis` first, then try again. |
| The app works, then says **`غير متصل / Disconnected`** | Run `docker compose restart` inside the app folder, then refresh your browser (`F5`). |
| Error says **`permission denied`** before a docker command | If you are NOT logged in as `root`, add **`sudo `** in front of the command (for example: `sudo docker compose up -d --build`). |

> **Tip for Later (Optional):** If you later buy a custom web name (like `queue.myclinic.com`) or want the lock icon (`https://`), ask a developer to put **Nginx** or **Caddy** in front of port `3000` so you don't have to type `:3000` or the IP address.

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
