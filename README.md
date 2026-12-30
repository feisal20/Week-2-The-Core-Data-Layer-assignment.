# Umoja Community — Week 2: The Core Data Layer

This NestJS project replaces the in-memory community array with MongoDB and adds Users and Memberships.

## Requirements
- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string

## Run
```bash
npm install
```
Copy `.env.example` to `.env` and set `MONGODB_URI`, then:
```bash
npm run start:dev
```
The API uses the global `/api` prefix and runs on port `3000` by default.

## Endpoints

### Create a user
`POST /api/users`
```json
{
  "name": "Abdi Noor Abdullahi",
  "email": "abdi@example.com",
  "profile": {
    "firstName": "Abdi",
    "lastName": "Abdullahi",
    "location": "Dagahaley"
  },
  "skills": ["Data entry", "Microsoft Office"]
}
```
No password fields are included in this week's User schema.

### Get a user
`GET /api/users/:id`

### Create a community
`POST /api/communities`
```json
{
  "name": "Dagahaley Learners",
  "description": "A learning and support community",
  "createdBy": "PASTE_USER_OBJECT_ID_HERE"
}
```
The service creates a slug from the name and automatically creates an `admin` membership for the creator.

### List/search communities
`GET /api/communities`
`GET /api/communities?search=learners`

### Get/update a community
`GET /api/communities/:id`
`PATCH /api/communities/:id`
```json
{ "name": "Dagahaley Learning Community" }
```

### Add a member
`POST /api/communities/:id/members`
```json
{ "userId": "PASTE_USER_OBJECT_ID_HERE" }
```

## Important implementation notes
- User profile is an embedded subdocument; skills are stored as a string array.
- Community has a unique slug and a text index on `name` and `description`.
- Membership has a unique compound index on `{ communityId, userId }`.
- All request bodies use DTOs and global validation rejects unknown fields.
- Invalid route ObjectIds return HTTP `400`.
- MongoDB duplicate-key errors (`11000`) return HTTP `409 Conflict`.
- This is the Week 2 acting-user implementation: `createdBy` is supplied in the community request body. Authentication will replace it in a later week.

## Suggested submission checks
1. Create a user and copy the returned `_id`.
2. Create a community using that `_id` as `createdBy`.
3. Add another user as a member.
4. Try adding the same user to the same community again; expect `409 Conflict`.
5. Try `GET /api/users/not-an-id`; expect `400 Bad Request`.
6. Try creating another community whose name produces the same slug; expect `409 Conflict`.
