# Property Theka — Backend Specification

> **Purpose:** This document is the single source of truth for building the backend of the Property Theka mobile app. Paste this into a new backend repo and implement accordingly.
>
> **App concept:** A Mumbai-focused real estate marketplace for buying, renting, and finding PGs. Users discover properties, save them, chat with agents, schedule visits, and get price-drop alerts.

---

## 1. Tech Stack (Recommended)

| Layer | Choice | Reason |
|---|---|---|
| Runtime | Node.js 20+ (TypeScript) | Team familiarity, fast JSON APIs |
| Framework | Express.js or Fastify | Lightweight, well-documented |
| Database | PostgreSQL 16 | Relational data, geospatial queries via PostGIS |
| ORM | Prisma | TypeScript-first, clean migrations |
| Cache | Redis | Sessions, OTP codes, push notification queues |
| File storage | AWS S3 / Cloudflare R2 | Property photos |
| Real-time | Socket.IO over WebSocket | In-app messaging |
| Push notifications | Firebase Cloud Messaging (FCM) | Android + iOS |
| Auth | JWT (access + refresh tokens) | Stateless, mobile-friendly |
| OTP | Twilio SMS / MSG91 | Indian phone numbers (+91) |
| Search | PostgreSQL full-text search (pg_trgm) | Simple, no Elastic needed at MVP |
| Geospatial | PostGIS extension | Nearby properties query |

---

## 2. Database Schema

### 2.1 `users`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
phone           VARCHAR(15) UNIQUE NOT NULL          -- +91XXXXXXXXXX
email           VARCHAR(255) UNIQUE
name            VARCHAR(255)
avatar_url      TEXT
kyc_status      ENUM('unverified','pending','verified') DEFAULT 'unverified'
created_at      TIMESTAMPTZ DEFAULT now()
updated_at      TIMESTAMPTZ DEFAULT now()
```

### 2.2 `user_budgets`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id         UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE
property_type   ENUM('buy','rent','pg') DEFAULT 'buy'
price_range_min NUMERIC(12,2)                        -- in Lakhs
price_range_max NUMERIC(12,2)                        -- in Lakhs
bhk_options     TEXT[]                               -- ['1 BHK','2 BHK','3 BHK']
updated_at      TIMESTAMPTZ DEFAULT now()
```

### 2.3 `user_preferred_areas`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id         UUID REFERENCES users(id) ON DELETE CASCADE
area_name       VARCHAR(100) NOT NULL                -- 'Bandra West'
city            VARCHAR(100) DEFAULT 'Mumbai'
created_at      TIMESTAMPTZ DEFAULT now()
UNIQUE(user_id, area_name)
```

### 2.4 `user_notification_preferences`
```sql
id                    UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id               UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE
push_enabled          BOOLEAN DEFAULT true
price_drop_alerts     BOOLEAN DEFAULT true
new_listing_alerts    BOOLEAN DEFAULT true
market_digest         BOOLEAN DEFAULT false
updated_at            TIMESTAMPTZ DEFAULT now()
```

### 2.5 `user_device_tokens`
```sql
id          UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id     UUID REFERENCES users(id) ON DELETE CASCADE
token       TEXT UNIQUE NOT NULL                     -- FCM device token
platform    ENUM('ios','android') NOT NULL
created_at  TIMESTAMPTZ DEFAULT now()
```

### 2.6 `properties`
```sql
id              VARCHAR(20) PRIMARY KEY              -- PTH-XXXXX format
title           VARCHAR(255) NOT NULL
area            VARCHAR(100) NOT NULL                -- neighbourhood: 'Bandra West'
city            VARCHAR(100) NOT NULL DEFAULT 'Mumbai'
price           NUMERIC(12,2) NOT NULL               -- numeric value
unit            ENUM('Cr','L') NOT NULL              -- Crore or Lakhs
bhk             SMALLINT NOT NULL                    -- 1,2,3,4...
sqft            INTEGER NOT NULL
floor           VARCHAR(20)                          -- '14th', 'G+1'
latitude        DOUBLE PRECISION                     -- for map pins
longitude       DOUBLE PRECISION
type            ENUM('buy','rent','pg') NOT NULL DEFAULT 'buy'
tags            TEXT[]                               -- ['hot','premium','new']
features        TEXT[]                               -- ['Sea view','Pool',...]
rera_number     VARCHAR(50)
rera_verified   BOOLEAN DEFAULT false
agent_id        UUID REFERENCES agents(id)
status          ENUM('active','inactive','sold') DEFAULT 'active'
created_at      TIMESTAMPTZ DEFAULT now()
updated_at      TIMESTAMPTZ DEFAULT now()
```
> **PostGIS:** Add `ALTER TABLE properties ADD COLUMN location GEOMETRY(Point,4326);` and build a spatial index for nearby queries.

### 2.7 `property_photos`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
property_id     VARCHAR(20) REFERENCES properties(id) ON DELETE CASCADE
url             TEXT NOT NULL
is_primary      BOOLEAN DEFAULT false
sort_order      SMALLINT DEFAULT 0
created_at      TIMESTAMPTZ DEFAULT now()
```

### 2.8 `saved_properties`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id         UUID REFERENCES users(id) ON DELETE CASCADE
property_id     VARCHAR(20) REFERENCES properties(id) ON DELETE CASCADE
saved_at        TIMESTAMPTZ DEFAULT now()
UNIQUE(user_id, property_id)
```

### 2.9 `agents`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
name            VARCHAR(255) NOT NULL
phone           VARCHAR(15) UNIQUE NOT NULL
email           VARCHAR(255) UNIQUE
avatar_url      TEXT
bio             TEXT
experience_years SMALLINT
agency_name     VARCHAR(255)
created_at      TIMESTAMPTZ DEFAULT now()
```

### 2.10 `conversations`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id         UUID REFERENCES users(id) ON DELETE CASCADE
agent_id        UUID REFERENCES agents(id)
property_id     VARCHAR(20) REFERENCES properties(id)
last_message    TEXT
last_message_at TIMESTAMPTZ
unread_count    SMALLINT DEFAULT 0
created_at      TIMESTAMPTZ DEFAULT now()
UNIQUE(user_id, agent_id, property_id)
```

### 2.11 `messages`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE
from_user       BOOLEAN NOT NULL                     -- true = user, false = agent
text            TEXT NOT NULL
sent_at         TIMESTAMPTZ DEFAULT now()
read_at         TIMESTAMPTZ
```

### 2.12 `alerts`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id         UUID REFERENCES users(id) ON DELETE CASCADE
area            VARCHAR(100) NOT NULL
city            VARCHAR(100) DEFAULT 'Mumbai'
property_type   ENUM('buy','rent','pg') DEFAULT 'buy'
bhk             VARCHAR(20)                          -- '3 BHK' or null for any
price_min       NUMERIC(12,2)
price_max       NUMERIC(12,2)
enabled         BOOLEAN DEFAULT true
last_triggered  TIMESTAMPTZ
created_at      TIMESTAMPTZ DEFAULT now()
```

### 2.13 `visits`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id         UUID REFERENCES users(id) ON DELETE CASCADE
property_id     VARCHAR(20) REFERENCES properties(id)
agent_id        UUID REFERENCES agents(id)
visit_date      DATE NOT NULL
visit_time      TIME NOT NULL                        -- '10:00:00'
notes           TEXT
status          ENUM('pending','confirmed','cancelled','completed') DEFAULT 'pending'
created_at      TIMESTAMPTZ DEFAULT now()
updated_at      TIMESTAMPTZ DEFAULT now()
```

### 2.14 `kyc_documents`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
user_id         UUID REFERENCES users(id) ON DELETE CASCADE
doc_type        ENUM('aadhaar','pan','address_proof') NOT NULL
doc_url         TEXT NOT NULL                        -- S3 key
verified        BOOLEAN DEFAULT false
uploaded_at     TIMESTAMPTZ DEFAULT now()
verified_at     TIMESTAMPTZ
```

### 2.15 `market_insights`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
area            VARCHAR(100) NOT NULL
city            VARCHAR(100) DEFAULT 'Mumbai'
change_percent  NUMERIC(5,2)                         -- +4.2 = up 4.2%
period          VARCHAR(20) DEFAULT 'quarter'
headline        TEXT                                 -- 'Bandra West up 4.2% this quarter.'
published_at    TIMESTAMPTZ DEFAULT now()
```

---

## 3. Authentication Flow

### OTP-based phone login (primary)

```
1. POST /auth/request-otp  { phone: "+919876543210" }
   → generate 6-digit OTP, store in Redis with TTL 5min
   → send SMS via Twilio/MSG91
   → response: { message: "OTP sent", expiresIn: 300 }

2. POST /auth/verify-otp  { phone, otp }
   → validate OTP from Redis
   → if valid: upsert user, issue accessToken (15min) + refreshToken (30days)
   → response: { accessToken, refreshToken, user: UserDTO, isNew: boolean }

3. POST /auth/refresh  { refreshToken }
   → validate refresh token (store in Redis or DB)
   → issue new accessToken
   → response: { accessToken }

4. DELETE /auth/logout  (authenticated)
   → invalidate refresh token in Redis
   → delete device token
```

### JWT payload
```json
{
  "sub": "uuid",
  "phone": "+919876543210",
  "iat": 1234567890,
  "exp": 1234568790
}
```

### Middleware
All protected routes use `Authorization: Bearer <accessToken>` header.

---

## 4. API Endpoints

**Base URL:** `https://api.propertytheka.in/v1`

**Common headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
Accept-Language: en
```

**Common response envelope:**
```json
{ "success": true, "data": { ... } }
{ "success": false, "error": { "code": "NOT_FOUND", "message": "Property not found" } }
```

**Pagination:** `?page=1&limit=20` → response includes `{ data: [], meta: { total, page, limit, hasMore } }`

---

### 4.1 Auth

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/request-otp` | No | Send OTP to phone |
| POST | `/auth/verify-otp` | No | Verify OTP, issue tokens |
| POST | `/auth/refresh` | No | Refresh access token |
| DELETE | `/auth/logout` | Yes | Invalidate session |

#### POST `/auth/request-otp`
```json
// Request
{ "phone": "+919876543210" }

// Response 200
{ "success": true, "data": { "message": "OTP sent", "expiresIn": 300 } }
```

#### POST `/auth/verify-otp`
```json
// Request
{ "phone": "+919876543210", "otp": "483920" }

// Response 200
{
  "success": true,
  "data": {
    "accessToken": "eyJ...",
    "refreshToken": "eyJ...",
    "isNew": false,
    "user": {
      "id": "uuid",
      "phone": "+919876543210",
      "name": "Akshit Singh",
      "email": "akshit1742@gmail.com",
      "avatarUrl": null,
      "kycStatus": "verified"
    }
  }
}
```

---

### 4.2 User Profile

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/users/me` | Yes | Get own profile + stats |
| PATCH | `/users/me` | Yes | Update name / email / avatar |
| GET | `/users/me/stats` | Yes | Saved count, enquiries, visits |
| GET | `/users/me/budget` | Yes | Get budget preferences |
| PATCH | `/users/me/budget` | Yes | Update budget preferences |
| GET | `/users/me/preferred-areas` | Yes | Get preferred areas list |
| PATCH | `/users/me/preferred-areas` | Yes | Replace preferred areas list |
| GET | `/users/me/preferences` | Yes | Notification preferences |
| PATCH | `/users/me/preferences` | Yes | Update notification preferences |
| POST | `/users/me/device-tokens` | Yes | Register FCM token |
| DELETE | `/users/me/device-tokens/:token` | Yes | Remove device token |

#### GET `/users/me`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "phone": "+919876543210",
    "name": "Akshit Singh",
    "email": "akshit1742@gmail.com",
    "avatarUrl": null,
    "kycStatus": "verified",
    "stats": { "saved": 6, "enquiries": 5, "visits": 2 },
    "budget": {
      "propertyType": "buy",
      "priceRangeMin": 200,
      "priceRangeMax": 350,
      "bhkOptions": ["3 BHK"]
    },
    "preferredAreas": ["Bandra West", "Juhu", "Lower Parel"],
    "preferences": {
      "pushEnabled": true,
      "priceDropAlerts": true,
      "newListingAlerts": true,
      "marketDigest": false
    }
  }
}
```

#### PATCH `/users/me`
```json
// Request (all fields optional)
{ "name": "Akshit Singh", "email": "akshit1742@gmail.com" }
```

#### PATCH `/users/me/budget`
```json
// Request
{
  "propertyType": "buy",
  "priceRangeMin": 200,
  "priceRangeMax": 350,
  "bhkOptions": ["2 BHK", "3 BHK"]
}
```

#### PATCH `/users/me/preferred-areas`
```json
// Request — replaces entire list
{ "areas": ["Bandra West", "Juhu", "Powai"] }
```

#### PATCH `/users/me/preferences`
```json
// Request (all optional)
{
  "pushEnabled": true,
  "priceDropAlerts": false,
  "newListingAlerts": true,
  "marketDigest": false
}
```

---

### 4.3 Properties

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/properties` | No | List properties with filters |
| GET | `/properties/featured` | No | Featured / hot listings (max 10) |
| GET | `/properties/nearby` | No | Listings near coordinates |
| GET | `/properties/:id` | No | Single property detail |
| POST | `/properties` | Admin | Create listing |
| PATCH | `/properties/:id` | Admin | Update listing |
| DELETE | `/properties/:id` | Admin | Soft-delete listing |

#### GET `/properties` — Query params
```
type        = buy | rent | pg
bhk         = 1,2,3,4       (comma-separated)
minPrice    = 100            (in Lakhs)
maxPrice    = 400
area        = Bandra West    (exact match)
city        = Mumbai
tags        = hot,premium    (comma-separated)
search      = penthouse      (full-text title/area search)
page        = 1
limit       = 20
sortBy      = price_asc | price_desc | newest | sqft_asc
```

#### Response — property object shape
```json
{
  "id": "PTH-29481",
  "title": "The Marlow Penthouse",
  "area": "Bandra West",
  "city": "Mumbai",
  "price": 2.4,
  "unit": "Cr",
  "bhk": 3,
  "sqft": 1840,
  "floor": "14th",
  "latitude": 19.0596,
  "longitude": 72.8295,
  "type": "buy",
  "tags": ["hot", "premium"],
  "features": ["Sea view", "Pool", "Pet friendly", "Furnished", "Gym"],
  "reraNumber": "MH01234567",
  "reraVerified": true,
  "photos": [
    { "url": "https://...", "isPrimary": true }
  ],
  "agent": {
    "id": "uuid",
    "name": "Rahul Mehta",
    "phone": "+919876543210",
    "experienceYears": 8,
    "agencyName": "Mehta Properties"
  },
  "isSaved": false,
  "createdAt": "2025-01-15T10:30:00Z"
}
```
> `isSaved` is only populated when the request is authenticated.

#### GET `/properties/nearby`
```
lat     = 19.076    (required)
lng     = 72.8777   (required)
radius  = 10        (km, default 10)
limit   = 20
```

---

### 4.4 Saved Properties

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/users/me/saved` | Yes | All saved properties |
| POST | `/users/me/saved/:propertyId` | Yes | Save a property |
| DELETE | `/users/me/saved/:propertyId` | Yes | Unsave a property |

#### GET `/users/me/saved`
Returns full property objects (same shape as `/properties` list items).

---

### 4.5 Conversations & Messages

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/conversations` | Yes | All conversations for user |
| POST | `/conversations` | Yes | Start a conversation (enquire) |
| GET | `/conversations/:id` | Yes | Single conversation + messages |
| POST | `/conversations/:id/messages` | Yes | Send a message |
| PATCH | `/conversations/:id/read` | Yes | Mark messages as read |

#### GET `/conversations`
```json
{
  "success": true,
  "data": [
    {
      "id": "conv-uuid",
      "agent": { "id": "uuid", "name": "Rahul Mehta", "avatarUrl": null },
      "property": { "id": "PTH-29481", "title": "The Marlow Penthouse" },
      "lastMessage": "We can schedule a visit this Saturday.",
      "lastMessageAt": "2025-05-29T10:42:00Z",
      "unreadCount": 2
    }
  ]
}
```

#### POST `/conversations`
```json
// Request — start a new enquiry
{ "propertyId": "PTH-29481", "agentId": "uuid", "initialMessage": "Hi, interested in this property." }

// Response 201
{ "success": true, "data": { "conversationId": "conv-uuid" } }
```

#### GET `/conversations/:id`
```json
{
  "success": true,
  "data": {
    "id": "conv-uuid",
    "agent": { "id": "uuid", "name": "Rahul Mehta" },
    "property": { "id": "PTH-29481", "title": "The Marlow Penthouse", "price": 2.4, "unit": "Cr" },
    "messages": [
      {
        "id": "msg-uuid",
        "text": "Hi, I am interested in the Marlow Penthouse.",
        "fromMe": true,
        "sentAt": "2025-05-29T10:30:00Z",
        "readAt": "2025-05-29T10:31:00Z"
      }
    ]
  }
}
```

#### POST `/conversations/:id/messages`
```json
// Request
{ "text": "Yes, when are you available?" }

// Response 201
{
  "success": true,
  "data": {
    "id": "msg-uuid",
    "text": "Yes, when are you available?",
    "fromMe": true,
    "sentAt": "2025-05-29T10:38:00Z"
  }
}
```

---

### 4.6 Alerts

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/users/me/alerts` | Yes | All search alerts |
| POST | `/users/me/alerts` | Yes | Create a new alert |
| PATCH | `/users/me/alerts/:id` | Yes | Toggle enabled / update criteria |
| DELETE | `/users/me/alerts/:id` | Yes | Delete an alert |

#### POST `/users/me/alerts`
```json
// Request
{
  "area": "Bandra West",
  "propertyType": "buy",
  "bhk": "3 BHK",
  "priceMin": 200,
  "priceMax": 400
}

// Response 201
{ "success": true, "data": { "id": "alert-uuid", "enabled": true } }
```

#### PATCH `/users/me/alerts/:id`
```json
// Toggle or update
{ "enabled": false }
```

---

### 4.7 Visits

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/users/me/visits` | Yes | All scheduled visits |
| POST | `/visits` | Yes | Schedule a visit |
| PATCH | `/visits/:id` | Yes | Reschedule or cancel |

#### POST `/visits`
```json
// Request
{
  "propertyId": "PTH-29481",
  "visitDate": "2025-06-05",
  "visitTime": "10:00",
  "notes": "Please show the sea-facing side."
}

// Response 201
{
  "success": true,
  "data": {
    "id": "visit-uuid",
    "status": "pending",
    "property": { "id": "PTH-29481", "title": "The Marlow Penthouse" },
    "visitDate": "2025-06-05",
    "visitTime": "10:00",
    "agent": { "name": "Rahul Mehta", "phone": "+919876543210" }
  }
}
```

#### PATCH `/visits/:id`
```json
// Reschedule
{ "visitDate": "2025-06-06", "visitTime": "14:30" }

// Cancel
{ "status": "cancelled" }
```

---

### 4.8 KYC

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/users/me/kyc` | Yes | KYC status + documents |
| POST | `/users/me/kyc/documents` | Yes | Upload a document (multipart/form-data) |

#### GET `/users/me/kyc`
```json
{
  "success": true,
  "data": {
    "status": "verified",
    "documents": [
      { "type": "aadhaar", "verified": true, "uploadedAt": "2025-01-10T09:00:00Z" },
      { "type": "pan",     "verified": true, "uploadedAt": "2025-01-10T09:05:00Z" }
    ]
  }
}
```

#### POST `/users/me/kyc/documents`
```
Content-Type: multipart/form-data
Fields: docType (aadhaar | pan | address_proof), file (image/pdf)
```

---

### 4.9 Market Insights

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/insights/latest` | No | Latest market insight (home screen strip) |
| GET | `/insights` | No | All insights (paginated) |

#### GET `/insights/latest`
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "area": "Bandra West",
    "city": "Mumbai",
    "changePercent": 4.2,
    "period": "quarter",
    "headline": "Bandra West up 4.2% this quarter."
  }
}
```

---

### 4.10 Agents

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/agents/:id` | No | Agent profile |

---

## 5. Real-time Messaging (Socket.IO)

### Connection
```
ws://api.propertytheka.in
Auth: { token: "<accessToken>" }  // handshake auth
```

### Events (server → client)
```
new_message     { conversationId, message: MessageDTO }
message_read    { conversationId, readAt }
agent_typing    { conversationId }
agent_online    { agentId, online: boolean }
```

### Events (client → server)
```
join_conversation   { conversationId }
leave_conversation  { conversationId }
typing              { conversationId }
```

### Flow
1. Client connects with JWT in handshake
2. Server validates token, creates socket session keyed to `userId`
3. On `POST /conversations/:id/messages`:
   - Save to DB
   - Emit `new_message` to both user's socket AND agent's socket room
   - If agent is offline: trigger FCM push notification

---

## 6. Push Notifications (FCM)

### Trigger points

| Event | Notification |
|---|---|
| Agent replies to message | "Rahul Mehta replied: 'We can schedule...'" |
| New property matches alert | "New 3 BHK in Bandra West — ₹2.4 Cr" |
| Property price drops | "Price drop: Marlow Penthouse now ₹2.1 Cr" |
| Visit confirmed by agent | "Visit confirmed for 5 Jun at 10:00 AM" |
| Visit reminder (24h before) | "Reminder: Visit tomorrow at 10:00 AM" |
| Weekly market digest | "Mumbai market digest: Bandra up 4.2%" |

### FCM payload shape
```json
{
  "notification": {
    "title": "New match in Bandra West",
    "body": "3 BHK · ₹2.4 Cr · The Marlow Penthouse"
  },
  "data": {
    "type": "PROPERTY_MATCH",
    "propertyId": "PTH-29481",
    "screen": "detail"
  }
}
```

### Deep link data `type` values
```
NEW_MESSAGE         → open conversation
PROPERTY_MATCH      → open property detail
PRICE_DROP          → open property detail
VISIT_CONFIRMED     → open visits list
VISIT_REMINDER      → open visits list
MARKET_DIGEST       → open home screen
```

---

## 7. Background Jobs (Cron)

| Job | Schedule | Description |
|---|---|---|
| `check-alerts` | Every 2 hours | Query new properties, match against alerts, send FCM |
| `send-visit-reminders` | Daily 8 AM IST | Push reminders for visits scheduled next day |
| `generate-market-digest` | Every Monday 9 AM IST | Compute area price changes, send to subscribed users |
| `expire-otp` | Redis handles TTL | No explicit job needed |
| `cleanup-inactive-tokens` | Weekly | Remove expired/invalid FCM tokens from DB |

---

## 8. Business Logic Rules

### Property ID format
```
PTH-XXXXX  where XXXXX is a zero-padded random 5-digit number
Example:   PTH-29481
```

### Price representation
- Stored in **Lakhs** as `NUMERIC(12,2)` in the database
- `unit = 'Cr'` → display value is `price / 100` Crores (e.g., `240.00` → `₹2.40 Cr`)
- `unit = 'L'`  → display value is `price` Lakhs (e.g., `78.00` → `₹78 L`)
- API returns the raw numeric value + unit string; the mobile app formats the display

### Saved property count
- `users.me/stats.saved` = `COUNT(*) FROM saved_properties WHERE user_id = ?`
- Enquiries = `COUNT(*) FROM conversations WHERE user_id = ?`
- Visits = `COUNT(*) FROM visits WHERE user_id = ? AND status != 'cancelled'`

### Conversation deduplication
- Only one conversation allowed per `(user_id, agent_id, property_id)` triplet
- `POST /conversations` should upsert (return existing if already exists, with `isNew: false`)

### Alert matching logic
```
When a new property is saved to DB:
1. Query alerts WHERE:
   area = property.area (or preferred area in user's list)
   AND property_type matches (or null = any)
   AND bhk matches (or null = any)
   AND property.price BETWEEN price_min AND price_max (or null = any)
   AND enabled = true
2. For each matching alert: push FCM to that user's device tokens
3. Update alert.last_triggered = now()
```

### Price drop detection
```
When a property's price is updated via PATCH /properties/:id:
1. Compare new price with old price
2. If new price < old price:
   a. Find all users who have this property in saved_properties
   b. Send FCM 'PRICE_DROP' notification if their push prefs allow it
```

---

## 9. File Uploads (S3)

### Property photos
```
Upload flow:
1. Admin POST /admin/properties/:id/photos (multipart)
2. Server: resize to 800×600 max, compress to WebP, upload to S3
3. Store S3 key in property_photos table
4. Return CDN URL (CloudFront or R2 public URL)

S3 key pattern:  properties/{propertyId}/{uuid}.webp
```

### KYC documents
```
S3 key pattern:  kyc/{userId}/{docType}/{uuid}.{ext}
Access: private (pre-signed URLs for admin review only)
```

### User avatars
```
S3 key pattern:  avatars/{userId}.webp
Access: public-read
```

---

## 10. Validation Rules

| Field | Rule |
|---|---|
| `phone` | Must match `/^\+91[6-9]\d{9}$/` |
| `otp` | 6 digits, numeric |
| `email` | Standard RFC 5322 |
| `property.price` | > 0, max 100000 (100000 Lakhs = 1000 Cr) |
| `property.bhk` | 1–10 |
| `property.sqft` | 100–100000 |
| `visit.visitDate` | Must be >= tomorrow's date |
| `visit.visitTime` | 09:00–19:00 IST only |
| `message.text` | 1–2000 chars |
| `alert` | At least one filter field must be set |
| `preferred_areas` | Max 15 areas per user |

---

## 11. Error Codes

```
AUTH_INVALID_OTP       400  OTP is wrong or expired
AUTH_EXPIRED_TOKEN     401  JWT expired
AUTH_MISSING_TOKEN     401  No Authorization header
AUTH_FORBIDDEN         403  Insufficient permissions
NOT_FOUND              404  Resource not found
CONFLICT               409  Duplicate (e.g. conversation already exists)
VALIDATION_ERROR       422  Request body failed validation
RATE_LIMITED           429  Too many OTP requests
INTERNAL_ERROR         500  Unexpected server error
```

---

## 12. Rate Limiting

| Endpoint | Limit |
|---|---|
| `POST /auth/request-otp` | 3 requests per phone per 10 min |
| `POST /auth/verify-otp` | 5 attempts per phone per 10 min |
| All authenticated endpoints | 200 req/min per user |
| Public property list | 60 req/min per IP |

---

## 13. Environment Variables

```env
# App
NODE_ENV=production
PORT=3000
API_BASE_URL=https://api.propertytheka.in/v1

# Database
DATABASE_URL=postgresql://user:pass@host:5432/propertytheka

# Redis
REDIS_URL=redis://host:6379

# JWT
JWT_ACCESS_SECRET=<32+ char random string>
JWT_REFRESH_SECRET=<32+ char random string>
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=30d

# OTP (Twilio or MSG91)
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...

# AWS S3
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_REGION=ap-south-1
S3_BUCKET=propertytheka-assets
CDN_BASE_URL=https://assets.propertytheka.in

# Firebase (FCM)
FIREBASE_PROJECT_ID=propertytheka
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@...
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."

# CORS
ALLOWED_ORIGINS=https://propertytheka.in,propertytheka://
```

---

## 14. Folder Structure (Recommended)

```
src/
├── config/
│   ├── database.ts          -- Prisma client
│   ├── redis.ts
│   └── firebase.ts
├── middleware/
│   ├── auth.ts              -- JWT verification
│   ├── rateLimit.ts
│   └── validate.ts          -- Zod schema validation
├── modules/
│   ├── auth/
│   │   ├── auth.router.ts
│   │   ├── auth.service.ts
│   │   └── auth.schema.ts   -- Zod schemas
│   ├── users/
│   ├── properties/
│   ├── saved/
│   ├── conversations/
│   ├── alerts/
│   ├── visits/
│   ├── kyc/
│   ├── insights/
│   └── notifications/
├── jobs/
│   ├── checkAlerts.ts
│   ├── visitReminders.ts
│   └── marketDigest.ts
├── sockets/
│   └── chat.socket.ts
├── utils/
│   ├── otp.ts
│   ├── s3.ts
│   ├── fcm.ts
│   └── pagination.ts
└── app.ts
prisma/
├── schema.prisma
└── migrations/
```

---

## 15. Indian-specific Notes

- All phone numbers are Indian mobile: `+91` prefix, 10 digits starting with 6–9
- Prices are in **Indian Rupee (₹)** — stored as Lakhs numerically
- RERA verification is Maharashtra RERA (`MahaRERA`) — format: `P51900XXXXX`
- Indian Standard Time (IST) = UTC+5:30 — store all timestamps as UTC, convert in app
- Property types include **PG** (Paying Guest / hostel), which is India-specific
- Area names are Mumbai neighbourhoods: Bandra West/East, Juhu, Versova, Andheri, Powai, Lower Parel, Worli, Dadar, Prabhadevi, Chembur, etc.

---

## 16. Admin Panel Endpoints (for listing management)

> These require an admin role in the JWT payload: `"role": "admin"`

| Method | Path | Description |
|---|---|---|
| POST | `/admin/properties` | Create new listing |
| PATCH | `/admin/properties/:id` | Edit listing details |
| DELETE | `/admin/properties/:id` | Soft delete (sets status = inactive) |
| POST | `/admin/properties/:id/photos` | Upload photos |
| DELETE | `/admin/properties/:id/photos/:photoId` | Remove photo |
| GET | `/admin/users` | List all users |
| PATCH | `/admin/users/:id/kyc` | Verify or reject KYC |
| POST | `/admin/insights` | Publish a market insight |
| GET | `/admin/visits` | All scheduled visits |
| PATCH | `/admin/visits/:id` | Confirm or cancel visit |

---

## 17. Mobile App ↔ API Mapping

This table maps every screen in the React Native app to the API calls it needs.

| Screen | API calls |
|---|---|
| **SplashScreen** | none |
| **HomeScreen** | `GET /properties/featured`, `GET /properties?type=buy&nearby`, `GET /insights/latest` |
| **MapScreen** | `GET /properties?fields=id,lat,lng,price,unit` (lightweight pins) |
| **DetailScreen** | `GET /properties/:id`, `POST /users/me/saved/:id` or `DELETE ...`, `POST /conversations` |
| **SavedScreen** | `GET /users/me/saved`, `DELETE /users/me/saved/:id` |
| **SearchScreen** | `GET /properties` with filters |
| **MessagesScreen** | `GET /conversations`, `GET /conversations/:id`, `POST /conversations/:id/messages` |
| **ProfileScreen** | `GET /users/me` (stats, budget, areas sub-counts) |
| **EditProfileScreen** | `PATCH /users/me` |
| **BudgetScreen** | `GET /users/me/budget`, `PATCH /users/me/budget` |
| **AlertsScreen** | `GET /users/me/alerts`, `POST /users/me/alerts`, `PATCH .../:id`, `DELETE .../:id` |
| **PreferredAreasScreen** | `GET /users/me/preferred-areas`, `PATCH /users/me/preferred-areas` |
| **ScheduleVisitScreen** | `GET /properties/:id`, `POST /visits` |
| **PreferencesScreen** | `GET /users/me/preferences`, `PATCH /users/me/preferences`, `DELETE /auth/logout` |

---

*End of specification. Version 1.0 — May 2026.*
