# [Project name]

_Replace the heading above with the project's name, and this line with one sentence describing what this app does for users._

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` (Postgres), `JWT_SECRET` (32+ chars, signs session tokens), `PORT`, `CORS_ORIGIN` (comma-separated allowed origins), `ANTHROPIC_API_KEY`. Optional: `ANTHROPIC_MODEL` (defaults to `claude-opus-4-8`). See `.env.example`.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Auth: email/password, Argon2id hashing, JWT in an httpOnly/secure/SameSite cookie, DB-backed sessions for revocation
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- DB schema (source of truth): `lib/db/src/schema/*.ts`
- API contract (source of truth): `lib/api-spec/openapi.yaml` — run `pnpm --filter @workspace/api-spec run codegen` after editing to regenerate `lib/api-zod` and `lib/api-client-react`
- Auth logic: `artifacts/api-server/src/routes/auth.ts`, `src/middlewares/require-auth.ts`, `src/lib/{password,jwt,cookies}.ts`
- Env var loading/validation: `artifacts/api-server/src/lib/env.ts` (fails fast at boot if anything required is missing)
- Gameplay business logic (framework-agnostic, no Express types): `artifacts/api-server/src/services/*.ts` — routes stay thin and call into these
- Scenario/challenge content pool: `artifacts/api-server/src/services/scenario-content.ts` (server-authoritative; the frontend only ever sees it via `GET /challenges/next`)
- AI Financial Assistant: `artifacts/api-server/src/services/ai/*.ts` — `ai-provider.ts` is the provider-agnostic interface, `anthropic-provider.ts` is the only file touching the Anthropic SDK or `ANTHROPIC_API_KEY`, `provider-factory.ts` is the single instantiation point, `context.ts` assembles server-side user context, `prompts.ts` builds system prompts from that context, `schemas.ts` defines the structured-output contracts (JSON Schema + zod pair per shape)

## Architecture decisions

- Sessions are JWTs (short-lived claims: user id + session id) stored in an httpOnly, Secure (prod), SameSite=Lax cookie — never read by frontend JS, never sent as a bearer token. Each JWT is paired with a row in the `sessions` table so logout/revocation actually invalidates access server-side; a bare stateless JWT can't be revoked before it expires.
- Passwords are hashed with Argon2id (not bcrypt) — the current PHC-recommended default, more resistant to GPU/ASIC cracking.
- The frontend never talks to the LLM provider directly — only to our backend API. The backend's LLM integration (Phase 3+) is isolated behind a provider interface so swapping providers doesn't touch route or frontend code.
- **Gameplay is entirely server-authoritative.** A "challenge" is a server-issued, single-use ticket (`challenge_instances`, 30 min TTL) — the client can't submit an arbitrary `{scenarioId, choiceId}` and collect XP, because `POST /decisions` requires a valid `challengeId` and a DB **unique constraint** on `decisions.challenge_instance_id` means a challenge resolves at most once, even under concurrent duplicate submissions. Choice consequences (`balanceDiff`/`scoreDiff`/`tags`) are hidden from `GET /challenges/next` and only revealed after deciding.
- **XP is an append-only ledger** (`xp_events`), not just a counter, with a unique `(source_type, source_id)` constraint — awarding XP twice for the same decision fails at the DB level instead of double-crediting. `user_progress` is the fast-read materialized summary, updated in the same transaction as the ledger insert, with row-level locking (`SELECT ... FOR UPDATE`) to prevent lost updates from concurrent requests.
- XP always increases (progression currency); `score` (0-1000) moves up or down per choice (decision-quality currency) — kept as two separate numbers deliberately so the level bar never goes backwards.
- Streak days use UTC calendar dates, not the user's local timezone — a known simplification, revisit if day-boundary-at-local-midnight matters more than assumed.
- Behavior profile, detected patterns, and mood are computed on read from decision history (`services/behavior-profile.ts`), never stored — a second source of truth that could drift from the actual decisions isn't worth the read-speed savings at this scale.
- API responses return **structured codes, not baked-in bilingual strings**, for anything computed/templated (`reasonCode`, `moodCode`, pattern `id`) — bilingual copy stays in the frontend's i18n system. Scenario/choice *content* (the actual prompts) stays bilingual `{en, ar}` since that's real content, not a computed insight.
- **AI structured outputs use hand-written JSON Schema, not zod-to-JSON-schema conversion.** Anthropic's strict tool-use rejects numeric/string-length constraints that a straightforward zod→JSON-Schema conversion would include, so `services/ai/schemas.ts` keeps a hand-written JSON Schema (for the Anthropic tool call) and a separate zod schema (to validate the parsed response) per structured shape — same shape asserted twice, deliberately, rather than one auto-derived from the other.
- **AI-generated daily/weekly challenges are idempotent per period** (`ai_challenges`, unique on `(userId, kind, periodStart)`) — same reasoning as the Phase 2 challenge-ticket pattern, except here the cost being protected is a real Anthropic API call, not just XP integrity.
- **AI context excludes PII** — `context.ts` never includes email, only product/behavior data (level, streak, decision patterns). Chat/coaching conversation history persists in `ai_messages` as one continuous thread per user (not multiple named chats) — this is what lets the assistant "remember the user's journey."
- A simple in-memory per-user sliding-window rate limit (`middlewares/ai-rate-limit.ts`, 20 req/10 min) guards all `/ai/*` routes — AI calls cost real money per request. Known limitation: in-memory only, won't coordinate across multiple server instances; would need Redis for that.

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
