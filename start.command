#!/bin/bash
# Double-click this file to run the website on this Mac.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

if ! command -v npm >/dev/null; then
  echo "Node.js is missing. Install it from https://nodejs.org, then open this file again."
  read -r -p "Press Return to close."
  exit 1
fi

# Needed the first time only.
[ -d node_modules ] || npm install || { read -r -p "Install failed. Check your internet, then press Return."; exit 1; }

port=3000
while lsof -iTCP:$port -sTCP:LISTEN >/dev/null 2>&1; do port=$((port + 1)); done

# Opens the browser as soon as the site answers.
( for _ in $(seq 60); do curl -s -o /dev/null "http://localhost:$port" && open "http://localhost:$port" && break; sleep 1; done ) &

echo "Starting the website at http://localhost:$port"
echo "Keep this window open while you use it. To stop, press Control and C."
npm run dev -- -p "$port"
