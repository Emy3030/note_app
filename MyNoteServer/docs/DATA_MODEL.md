# Data Model — Design Reference

This document describes the intended shape of the database. It is **not**
a migration and is not run automatically. The actual schema is
implemented in Phase 5 as a Prisma schema + migration; until then, the
repository layer works against a minimal hand-created dev database.

## Current dev setup (Phase 2/3)

Since the dev Postgres database holds no data worth preserving, we use a
clean new database rather than altering an existing table:

```sql
CREATE DATABASE strides_notes_dev;
```
```sql
-- connected to strides_notes_dev:
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  color TEXT NOT NULL DEFAULT '#E0E7F4',
  is_auto_titled BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

Set `DB_NAME=strides_notes_dev` in `MyNoteServer/.env`.

## Target design (implemented in Phase 5, via Prisma)

### `notes`

| Field | Type | Notes |
|---|---|---|
| id | UUID, PK | client- or server-generated |
| user_id | UUID, nullable | nullable because auth is optional (Phase 6) |
| title | text | |
| content | text | |
| color | text | |
| is_auto_titled | boolean | |
| created_at | timestamptz | |
| updated_at | timestamptz | |
| deleted_at | timestamptz, nullable | soft delete — needed for offline sync (Phase 7) and Trash |
| version | integer | bumped on every accepted write, for conflict detection |
| is_dirty | boolean | client-side only concept, not a server column |
| last_synced_at | timestamptz, nullable | server-side bookkeeping |

### `reminders` (new entity, per project decision — not fields on `notes`)

One note can have many reminders.

| Field | Type | Notes |
|---|---|---|
| id | UUID, PK | |
| note_id | UUID, FK → notes.id | cascade delete |
| is_enabled | boolean | |
| recurrence_type | enum | one_time, hourly, every_x_hours, daily, every_x_days, weekly, monthly, yearly, weekdays, weekends, custom_days, custom |
| interval | integer, nullable | the "X" in "every X hours/days" |
| custom_days | text[], nullable | e.g. ['mon','wed','fri'] |
| start_date | timestamptz | |
| end_date | timestamptz, nullable | |
| time_of_day | time, nullable | |
| repeat_count | integer, nullable | null = unlimited |
| notification_sound | text, nullable | |
| vibration_enabled | boolean | |
| snooze_minutes | integer, nullable | |
| created_at / updated_at | timestamptz | |

### `users` (Phase 6)

Not designed in detail yet — email/password (bcrypt hash), created_at.
Optional: a note's `user_id` is null until the user creates an account,
at which point their local notes sync up and get attached.

## Why this is documented, not implemented, as raw SQL

Prisma (Phase 5) will define the actual source of truth for the schema
(`schema.prisma` + generated migrations). Hand-writing the full DDL now
would mean re-deriving it a second time in Prisma syntax later, with two
places that can drift. This document exists so the repository interfaces
(`noteRepository.ts`, `reminderRepository.ts`) are shaped correctly
without committing to a schema implementation that Phase 5 owns.
