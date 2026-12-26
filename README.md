# Chit Solution — member app

Read-only mobile app for **members**. Sign in with **mobile number + password**.

Members can view:

- Groups
- Collections
- Dues
- Payment receipts
- Profile

Nothing is written back to the server from this app. The staff API in `api/` is not modified.

## Run

```bash
cd mobile
yarn
yarn start
```

Then open **Expo Go 58** (same SDK as this project), or press `a` / `i` for Android / iOS.

### Demo login (mock on)

`EXPO_PUBLIC_MEMBER_MOCK=1` in `.env`

- Mobile: any 10-digit number (example `9876543210`)
- Password: `member123`

### Live API (when the teammate adds member routes)

Set:

```
EXPO_PUBLIC_MEMBER_MOCK=0
EXPO_PUBLIC_API_URL=http://YOUR_LAN_IP:5000/api
```

See `MEMBER_API.md` for the contract (`/api/member-app/...`).
