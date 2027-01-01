# SplitMint

SplitMint is a full-stack expense-sharing prototype for recording group expenses, splitting costs, and calculating suggested settlements.

## Stack

- Client: React, Vite, React Router, Axios and Tailwind CSS (`client/`).
- Server: Node.js, Express, MongoDB via Mongoose, bcryptjs and JWT (`server/`).

## Run locally

Use Node.js 20 or newer, npm, and a running MongoDB instance.

```sh
git clone https://github.com/Ayushy21/splitmint_structure.git
cd splitmint_structure
cd server
npm ci
```

Create `server/.env` locally with these variables (choose your own secret):

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/splitmint
JWT_SECRET=replace-with-a-long-random-local-secret
```

Do not commit credentials or use production data. The server port must be 5000 for the client's current API configuration (`client/src/api.js`).

Start the API:

```sh
npm run dev
```

In a second terminal, from the repository root:

```sh
cd client
npm ci
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173). To check the client production build, run `npm run build` in `client/`.

## Quick manual check

1. Register a local test account and sign in.
2. Create a group and add two participants, Alice and Bob.
3. Add a ₹100 expense paid by Alice, split equally between both participants.
4. The balance response should show Alice +₹50 and Bob −₹50, with a suggested ₹50 settlement from Bob to Alice. The current UI displays participant IDs in the balance and settlement lists.
5. Try a custom split totalling less than the expense amount, or percentages not totalling 100: the API should reject it with HTTP 400.

## Split modes and balance behavior

The expense endpoint accepts `groupId`, `description`, `amount`, `payerParticipantId`, `splitMode` and an array of `splits` entries. Each entry contains a `participantId` and a numeric `value`.

For example, a ₹120 expense paid by Alice with a ₹40/₹80 custom split has this request body (replace the placeholders with the IDs returned by your local API):

```json
{
  "groupId": "<group-id>",
  "description": "Lunch",
  "amount": 120,
  "payerParticipantId": "<alice-id>",
  "splitMode": "custom",
  "splits": [
    { "participantId": "<alice-id>", "value": 40 },
    { "participantId": "<bob-id>", "value": 80 }
  ]
}
```

The expected net balances are Alice +₹80 and Bob −₹80, with a suggested ₹80 transfer from Bob to Alice.

- `equal`: divides the expense amount among the supplied split entries; their `value` fields are ignored by the balance calculation.
- `custom`: values are amounts and must sum to the expense total within the API's 0.01 tolerance (exclusive).
- `percentage`: values are percentage points and must sum to 100 within the same tolerance.
- A group supports at most three participants. Use valid participants from the same group and non-empty splits for local testing.
- Balances are recalculated from recorded expenses. Suggested settlements are rounded to two decimal places; they are not saved payment records.
- Avoid deleting participants or groups containing expenses in the prototype, because existing expense records are not automatically removed or reconciled.

These examples describe the current source behavior, not completed runtime tests. Financial-grade rounding, stronger validation and group-level access control would be needed before handling real expenses.

## API overview

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/auth/register` | Register an account |
| POST | `/auth/login` | Obtain a JWT |
| GET / POST | `/groups` | List or create groups |
| DELETE | `/groups/:id` | Delete a group |
| POST | `/groups/:id/participants` | Add a participant |
| DELETE | `/participants/:id` | Remove a participant |
| POST | `/expenses` | Record an expense |
| GET | `/groups/:id/expenses` | List group expenses |
| GET | `/groups/:id/balances` | Calculate balances and suggested settlements |

The current authentication middleware expects the raw JWT in the `Authorization` header, without a `Bearer ` prefix.

This is a local-development prototype. Before public deployment, review resource ownership checks, input validation, token handling, CORS and currency rounding. The manual check above describes expected behavior from the source; it is not a record of an executed test.
