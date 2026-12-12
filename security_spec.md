# Security Specification & Payload-First Verification (`pv-ratgeber`)

## 1. Data Invariants

1. **Public Write-Only Telemetry (`/analyticsEvents/{eventId}`)**:
   - Public site visitors may ONLY `create` documents in `/analyticsEvents/{eventId}` with an explicit allowlist of keys (`hasAll` + `hasOnly`), strict string length bounds, enum allowlists (`eventType`, `deviceType`), valid `eventId` format (`^[a-zA-Z0-9_-]+$`), valid `visitorId` format (`^[a-zA-Z0-9_-]{8,64}$`), and server-enforced timestamp `createdAt == request.time`.
   - Unauthenticated and non-admin authenticated users are strictly denied `get`, `list`, `update`, and `delete` on `/analyticsEvents/{eventId}`.
   - Events are immutable once created (`allow update: if false`).
2. **Admin-Only Read & Management (`/analyticsEvents/{eventId}`, `/admins/{userId}`)**:
   - Only verified admins (`isAdmin()`: either present in `/admins/{request.auth.uid}` or authenticated with verified email `mueller@mueller-systems.eu` and `request.auth.token.email_verified == true`) may `get`, `list`, or `delete` analytics events and manage `/admins/{userId}`.
3. **Default Deny Catch-All**:
   - All unmatched paths (`/{document=**}`) default to `allow read, write: if false;`.

## 2. The "Dirty Dozen" Payloads (Expected: `PERMISSION_DENIED`)

1. Unauthenticated `list` query on `/analyticsEvents` (blocks scraping visitor logs).
2. Non-admin signed-in user `get` or `list` on `/analyticsEvents` (blocks unauthorized authenticated reads).
3. Admin-email spoofed token where `email == "mueller@mueller-systems.eu"` but `email_verified == false` (blocks email spoofing).
4. Shadow/ghost field injection on `create /analyticsEvents/{id}` with extra field `isAdmin: true`.
5. Missing required field on `create /analyticsEvents/{id}` (omitting `createdAt`).
6. Client-forged timestamp on `create /analyticsEvents/{id}` (`createdAt != request.time`).
7. Invalid `eventType` enum value (`"admin_login"`) on `create /analyticsEvents/{id}`.
8. Oversized string poisoning (`targetLabel` > 160 chars or `targetUrl` > 300 chars) on `create /analyticsEvents/{id}`.
9. Path ID poisoning on `create /analyticsEvents/{1500_char_id}` (`isValidId` blocks > 128 chars or invalid characters).
10. Update attempt on existing `/analyticsEvents/{id}` by anonymous or non-admin user (immutable log).
11. Non-admin self-promotion `create` on `/admins/{uid}` (`role: "admin"`).
12. Unauthenticated `delete` on `/analyticsEvents/{id}` or `/admins/{uid}`.
