# IT Incident Tracker – Back End (REST API)

Back end for INFR3120 Project Part 2. Built by **Ebenezar Uju**.
Stack: Node.js, Express, MongoDB Atlas (Mongoose), JWT auth, bcrypt.

## Run locally
```
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm start              # http://localhost:3000
```

## API
| Method | Endpoint | Auth | Body |
|---|---|---|---|
| POST | /api/auth/register | – | `{ username, email, password }` |
| POST | /api/auth/login | – | `{ username, password }` (username or email) |
| GET | /api/incidents | – | – |
| GET | /api/incidents/:id | – | – |
| POST | /api/incidents | Bearer token | `{ title, description, category, priority, status }` |
| PUT | /api/incidents/:id | Bearer token | any of the fields above |
| DELETE | /api/incidents/:id | Bearer token | – |

Register and login return `{ token, user }`. Protected requests need the header
`Authorization: Bearer <token>`; without it the API answers `401`.

Allowed values: category `Hardware | Software | Network | Security | Other`,
priority `Low | Medium | High | Critical`, status `Open | In Progress | Resolved | Closed`.

## Sources
- Express, Mongoose, jsonwebtoken and bcryptjs official documentation.
- Structure based on INFR3120 lecture code (routes / models / middleware).
