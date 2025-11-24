# Spring WebSocket Chat

This repo contains a minimal WebSocket chat example:

- **server** - Spring Boot (Java 17, Maven) exposing ws://localhost:8080/chat
- **client** - React app connecting to the WebSocket endpoint

## Quick start

### Server
```
cd server
mvn spring-boot:run
```

### Client
```
cd client
npm install
npm start
```

Open the React app at http://localhost:3000 and the Spring Boot server at http://localhost:8080. Use multiple tabs to test real-time chat.

## How to push to GitHub
1. Create a new repo on GitHub (or from command line: `gh repo create spring-websocket-chat --public`)
2. From the project root:
```
git init
git add .
git commit -m "Initial commit - websocket chat"
git branch -M main
git remote add origin <YOUR_GIT_URL>
git push -u origin main
```
