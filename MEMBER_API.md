# Member app API (for the API teammate)

The mobile app **does not change the existing staff API**. It expects these read-only routes when you are ready to add them.

Base: `/api/member-app`  
Auth: `Authorization: Bearer <token>` after login.

Envelope (same as the rest of Chit Solution):

```json
{ "status": 101, "message": "Success", "data": {} }
```

## Login

`POST /api/member-app/login`

Body:

```json
{ "mobileNumber": "9876543210", "password": "member123" }
```

Use `tblMember.mobile_number` and the member password field.

`data`:

```json
{
  "token": "jwt",
  "member": {
    "memberId": 1,
    "memberCode": "MEM-000001",
    "memberName": "Example",
    "mobileNumber": "9876543210",
    "email": null,
    "branchName": "Main"
  }
}
```

## After login (all GET)

- `/api/member-app/profile`
- `/api/member-app/groups`
- `/api/member-app/collections`
- `/api/member-app/dues`
- `/api/member-app/receipts`

Until these exist, the app can run with `EXPO_PUBLIC_MEMBER_MOCK=1` (demo login: any 10-digit number + password `member123`).
