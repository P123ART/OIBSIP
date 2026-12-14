# SecureAuth — Oasis Infobyte Level 2 Task 4
Author: Parth Pandey

## Run locally
Install Node.js 22.13+ (22 LTS recommended). In this folder run `npm install` then `npm start`. Open http://localhost:3000. Do not use Live Server.

Register, log out, log in again, try duplicate email and incorrect password, and visit /dashboard after logout to verify access protection. SQLite creates data/users.sqlite automatically. bcryptjs implements bcrypt hashing without native build tools. Sessions use Express MemoryStore and expire after one hour; restarting the server signs users out but preserves accounts. This is a local educational demo, not production-ready: production needs HTTPS, secure cookies, persistent session storage, managed secrets and stronger abuse controls. Do not commit data or node_modules. Add your own screenshots after testing.
