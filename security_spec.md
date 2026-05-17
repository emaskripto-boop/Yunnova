# Security Spec - GamerPortal

## Data Invariants
- Each user can only read and write their own profile (`/users/{userId}`).
- Games can be read by anyone (authenticated or not) but only written by admins (not implemented in UI but rules should reflect this).
- User balance can only be updated by the system (or through specific actions if implemented, but for now, we'll keep it simple: users can't edit their own balance).

## The Dirty Dozen Payloads (Targeting users collection)
1. Set balance to 9999999 as a user.
2. Update another user's email.
3. Delete the games collection.
4. Create a game with a 1MB name string.
5. Update displayName to a 1MB string.
6. Inject a non-existent category into a game.
7. Set UID in document data differently from request.auth.uid.
8. Read private data of another user.
9. List all users (social engineering risk).
10. Update a game icon to a malicious URL (if validation exists).
11. Bypass email verification (if enforced).
12. Orphaned writes (creating a user without a UID).

## Rules Logic
- `isValidUser`: checks `uid`, `email`, `displayName`, `balance`.
- `isOwner(userId)`: `request.auth.uid == userId`.
- `games`: Public read, no write.
- `users`: Owner read/write (balance restricted).
