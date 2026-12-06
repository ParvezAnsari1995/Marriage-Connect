# Marriage Connect

Starter monorepo for an India-wide matrimonial platform:
- `apps/web`: Next.js website (responsive starter UI)
- `apps/api`: NestJS REST API starter
- `apps/mobile`: Flutter Android starter
- `database`: PostgreSQL + Prisma schema
- `docker-compose.yml`: local PostgreSQL

## Important
This is a development starter, not a production-ready matrimonial service. Before public launch, complete OTP/SMS integration, moderation workflows, privacy/legal review, rate limiting, backups, security testing, payment verification and end-to-end operational monitoring. Never store OTPs or passwords in plaintext.

## Requirements
- Node.js 20+
- npm 10+
- Flutter stable
- Docker Desktop (or PostgreSQL 15+)

## 1. Start PostgreSQL
```bash
docker compose up -d
```

## 2. Start API
```bash
cd apps/api
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```
API: http://localhost:4000/api
Health: http://localhost:4000/api/health

The API currently provides profile browsing, sending/accepting interest, match listing and chat authorization examples. Authentication is intentionally scaffolded; connect Firebase Phone Auth or another verified OTP provider before enabling real users.

## 3. Start website
In a second terminal:
```bash
cd apps/web
cp .env.local.example .env.local
npm install
npm run dev
```
Website: http://localhost:3000

## 4. Start Android app
```bash
cd apps/mobile
flutter pub get
flutter run
```
Set `API_BASE_URL` in `lib/config.dart` for your environment. Android emulator commonly reaches host machine via `http://10.0.2.2:4000/api`.

## Project status
Included:
- Responsive homepage and profile discovery starter
- NestJS API structure
- Prisma relational schema
- Mutual-interest matching rules in service examples
- Flutter starter screen
- PostgreSQL Docker setup

Not yet included:
- Production OTP provider configuration
- Real-time Socket.IO chat client/server gateway
- Razorpay integration
- Admin moderation UI
- production deployment and Play Store signing

## Safety rules to preserve
- Members must be adults (18+).
- Do not reveal phone/email in public profile endpoints.
- Chat must only be available after mutual interest.
- Enforce authorization on the server, not just in the UI.
- Provide report, block, consent, account deletion and privacy controls.
