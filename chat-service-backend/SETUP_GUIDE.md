# WiFi Network Setup Guide

Complete step-by-step guide for connecting multiple PCs over WiFi.

---

## 📋 Prerequisites Checklist

- [ ] All PCs connected to **the same WiFi router**
- [ ] Node.js installed on server PC
- [ ] MongoDB installed on server PC
- [ ] Port 3000 available
- [ ] Windows Firewall access (for configuration)

---

## 🖥️ Server PC Setup (Host)

### Step 1: Install and Configure

1. **Open terminal** in the backend folder:

```bash
cd chat-service-backend
```

2. **Install dependencies**:

```bash
pnpm install
```

3. **Create `.env` file** with this content:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/chat-service
CORS_ORIGIN=*
SOCKET_PING_TIMEOUT=60000
SOCKET_PING_INTERVAL=25000
```

### Step 2: Configure Windows Firewall

**Option A: PowerShell (Administrator)**

```powershell
New-NetFirewallRule -DisplayName "Chat Service Backend" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow
```

**Option B: GUI Method**

1. Search for "Windows Defender Firewall" → **Advanced settings**
2. **Inbound Rules** → **New Rule...**
3. Rule Type: **Port** → Next
4. Protocol: **TCP**, Specific local ports: **3000** → Next
5. Action: **Allow the connection** → Next
6. Profile: **Check all** (Domain, Private, Public) → Next
7. Name: **Chat Service Backend** → Finish

### Step 3: Start the Server

```bash
pnpm run dev
```

### Step 4: Note Your Network IP

**IMPORTANT:** Copy the Network Access URL (e.g., `http://192.168.1.100:3000`)

---

## 💻 Client PC Setup

### Step 1: Verify Network Connection

1. **Ensure you're on the same WiFi** as the server PC
2. **Test connection** by pinging the server:

```bash
ping 192.168.1.100
```

### Step 2: Test Backend Connection

Open browser and go to:

```
http://192.168.1.100:3000/health
```

You should see:

```json
{
  "status": "ok",
  "timestamp": "2024-...",
  "environment": "development"
}
```

### Step 3: Configure Frontend

In your frontend configuration, use the server's network IP:

```typescript
// Example frontend config
const API_BASE_URL = "http://192.168.1.100:3000";
const SOCKET_URL = "http://192.168.1.100:3000";
```

## 📱 Testing with Multiple Devices

### Quick Test Procedure

1. **Start server** on host PC
2. **Get network IP** from console output
3. **On client PC**, open browser:

   ```
   http://192.168.1.100:3000/health
   ```

   Should return `{ "status": "ok", ... }`

4. **Test Socket.IO** in browser console (F12):

   ```javascript
   const socket = io("http://192.168.1.100:3000");

   socket.on("connect", () => {
     console.log("✅ Socket.IO connected!");
     socket.emit("join", "testuser123");
   });

   socket.on("onlineUsers", (users) => {
     console.log("👥 Online users:", users);
   });
   ```

---

Before reporting issues, verify:

- [ ] Server PC shows "SERVER STARTED" message
- [ ] Network IP is displayed in server console
- [ ] Firewall rule for port 3000 is created
- [ ] MongoDB is running
- [ ] All devices on same WiFi network (check SSID)
- [ ] Can ping server from client: `ping 192.168.1.100`
- [ ] Health endpoint works: `http://192.168.1.100:3000/health`
- [ ] Socket.IO connection test succeeds
