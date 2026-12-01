# MyTube Backend

A Node.js, Express, and MongoDB backend service for a video-hosting platform (`My_tube`), featuring JWT-based authentication, password hashing, and media uploads via Multer and Cloudinary.

## Tech Stack

- **Runtime & Framework:** Node.js (ES Modules), Express v5
- **Database & ODM:** MongoDB, Mongoose, `mongoose-aggregate-paginate-v2`
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `cors`
- **File Uploads & Media Storage:** `multer`, Cloudinary
- **Tooling:** `dotenv`, `nodemon`, `prettier`

## Features

- **User Registration & Media Upload:** Registers users with `multipart/form-data`, storing required `avatar` and optional `coverImage` files temporarily in `public/temp` via Multer before uploading to Cloudinary.
- **JWT Authentication:** Issues `accessToken` and `refreshToken` on login, delivered both in `httpOnly` cookies and in the JSON response.
- **Protected Routes:** `verifyJWT` middleware authenticates requests using either the `accessToken` cookie or the `Authorization: Bearer <token>` header.
- **Data Modeling:** Mongoose schemas for `User` (with watch history and password/token helper methods) and `Video` (with aggregate pagination plugin support).
- **Standardized Utilities:** Centralized `asyncHandler`, `ApiError`, and `ApiResponce` helpers for consistent request handling and responses.

## Project Structure

```text
Backend/
├── public/
│   └── temp/                 # Temporary storage for Multer file uploads
├── src/
│   ├── controllers/
│   │   └── user.controller.js
│   ├── db/
│   │   └── index.js          # MongoDB connection setup
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── multer.middleware.js
│   ├── models/
│   │   ├── user.model.js
│   │   └── video.model.js
│   ├── routes/
│   │   └── user.routes.js
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponce.js
│   │   ├── asyncHandler.js
│   │   └── cloudnary.js
│   ├── app.js                # Express app configuration & route mounting
│   ├── constants.js          # Database name constant (My_tube)
│   └── index.js              # Entry point (env loading, DB connect, server listen)
├── .gitignore
├── .prettierrc
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended for ES module support)
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)
- [Cloudinary](https://cloudinary.com/) account for media hosting

### Installation

1. Clone the repository and navigate to the project folder:

   ```bash
   cd Backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and configure the required environment variables:

   ```env
   PORT=8000
   MONGODB_URI=mongodb://localhost:27017
   CORS_ORIGIN=*

   ACCESS_TOKEN_SECRET=your_access_token_secret
   ACCESS_TOKEN_EXPIRY=1d
   REFRESH_TOKEN_SECRET=your_refresh_token_secret
   REFRESH_TOKEN_EXPIRY=10d

   ClOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   ClOUDINARY_API_KEY=your_cloudinary_api_key
   ClOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

   > **Note:** `src/utils/cloudnary.js` currently reads `ClOUDINARY_CLOUD_NAME`, `ClOUDINARY_API_KEY`, and `ClOUDINARY_API_SECRET` (with a lowercase `l` in `ClOUDINARY`). Match those exact variable names in your `.env` file. Also, `MONGODB_URI` is combined with `DB_NAME` (`My_tube`) in `src/db/index.js`, so omit a trailing slash.

### Running the Server

Start the development server with `nodemon`:

```bash
npm run dev
```

By default, the server listens on `http://localhost:8000` (or the port specified in `PORT`).

## API Reference

Base route for user endpoints: `/api/v1/users`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/users/register` | Public | Register a new user (`multipart/form-data`) |
| `POST` | `/api/v1/users/login` | Public | Log in and receive access & refresh tokens |
| `POST` | `/api/v1/users/logout` | Protected (`verifyJWT`) | Log out and clear auth cookies & refresh token |

### `POST /api/v1/users/register`

Expects `multipart/form-data` with the following fields:

- **Text fields:** `fullName`, `email`, `username`, `password` (all required)
- **File fields:**
  - `avatar` (required, max 1 file)
  - `coverImage` (optional, max 1 file)

### `POST /api/v1/users/login`

Expects a JSON body with user credentials (`username` and `password`), sets `accessToken` and `refreshToken` as `httpOnly` cookies, and returns the user profile along with both tokens.

### `POST /api/v1/users/logout`

Requires a valid JWT (`accessToken` cookie or `Authorization: Bearer <token>` header). Unsets `refreshToken` on the user document and clears the `accessToken` and `refreshToken` cookies.

## Data Models

### User (`src/models/user.model.js`)

| Field | Type | Notes |
| --- | --- | --- |
| `username` | `String` | Required, unique, lowercase, trimmed, indexed |
| `email` | `String` | Required, unique, lowercase, trimmed |
| `fullName` | `String` | Required, trimmed, indexed |
| `avatar` | `String` | Required (Cloudinary URL) |
| `coverImage` | `String` | Optional (Cloudinary URL) |
| `watchHistory` | `[ObjectId]` | References `Video` |
| `password` | `String` | Required, hashed with `bcrypt` before save |
| `refreshToken` | `String` | Stored refresh JWT |

### Video (`src/models/video.model.js`)

| Field | Type | Notes |
| --- | --- | --- |
| `videoFile` | `String` | Required |
| `thumbnail` | `String` | Required |
| `title` | `String` | Required |
| `description` | `String` | Required |
| `duration` | `Number` | Required |
| `views` | `Number` | Defaults to `0` |
| `isPublished` | `Boolean` | Defaults to `true` |
| `owner` | `ObjectId` | References `User` |

## Code Formatting

Formatting rules are defined in `.prettierrc` (double quotes, semicolons, 2-space indentation, ES5 trailing commas).

## License

ISC
