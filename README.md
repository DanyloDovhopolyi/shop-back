# Clothing Shop Backend API

A NestJS-based backend API for a clothing shop with authentication using JWT Bearer tokens and Google OAuth.

## Features

- ✅ **JWT Authentication**: Secure token-based authentication
- ✅ **Google OAuth**: Social login with Google
- ✅ **TypeORM**: PostgreSQL database integration
- ✅ **Swagger Documentation**: Interactive API documentation
- ✅ **User Management**: User registration, login, and profile management
- ✅ **Bearer Token Protection**: Automatic route protection with JWT guards
- ✅ **Clean Architecture**: Following NestJS best practices and design patterns

## Tech Stack

- **Framework**: NestJS 11
- **Database**: PostgreSQL with TypeORM
- **Authentication**: Passport.js (JWT + Google OAuth)
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Language**: TypeScript

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- Google OAuth credentials (for OAuth login)

## Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd shop-back
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

Copy the `.env.example` file and update with your credentials:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=shop_db

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=7d

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback

# App
PORT=3000
NODE_ENV=development
```

4. **Create the database**

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE shop_db;
```

## Getting Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
5. Configure the OAuth consent screen
6. Create OAuth 2.0 Client ID:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:3000/api/auth/google/callback`
7. Copy the Client ID and Client Secret to your `.env` file

## Running the Application

### Development mode

```bash
npm run start:dev
```

### Production mode

```bash
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

## API Documentation

Once the application is running, access the Swagger documentation at:

```
http://localhost:3000/api/docs
```

## API Endpoints

### Public Endpoints (No authentication required)

- `GET /` - Welcome message
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login with email/password
- `GET /api/auth/google` - Initiate Google OAuth login
- `GET /api/auth/google/callback` - Google OAuth callback

### Protected Endpoints (Requires Bearer token)

- `GET /api/auth/profile` - Get current user profile

## Usage Examples

### 1. Register a new user

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!"
  }'
```

Response:

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "provider": "local",
    "isEmailVerified": false
  }
}
```

### 3. Access protected endpoint

```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 4. Google OAuth Login

Open in browser:

```
http://localhost:3000/api/auth/google
```

## Project Structure

```
src/
├── config/                 # Configuration files
│   ├── app.config.ts
│   ├── database.config.ts
│   ├── jwt.config.ts
│   └── google.config.ts
├── modules/
│   ├── auth/              # Authentication module
│   │   ├── controllers/   # Auth controllers
│   │   ├── decorators/    # Custom decorators (@Public, @CurrentUser)
│   │   ├── guards/        # Auth guards (JWT, Google)
│   │   ├── models/        # DTOs
│   │   ├── services/      # Auth service
│   │   ├── strategies/    # Passport strategies (JWT, Google)
│   │   └── auth.module.ts
│   └── users/             # Users module
│       ├── entities/      # User entity
│       ├── users.service.ts
│       └── users.module.ts
├── app.module.ts          # Main application module
└── main.ts                # Application entry point
```

## Security Features

- **Password Hashing**: Passwords are hashed using bcrypt
- **JWT Tokens**: Secure token-based authentication
- **Global JWT Guard**: All routes are protected by default
- **Public Decorator**: Explicitly mark public routes with `@Public()`
- **Input Validation**: All inputs are validated using class-validator
- **CORS Enabled**: Cross-origin requests are supported

## Database Schema

### Users Table

| Column          | Type      | Description                                |
| --------------- | --------- | ------------------------------------------ |
| id              | UUID      | Primary key                                |
| email           | String    | Unique user email                          |
| password        | String    | Hashed password (nullable for OAuth users) |
| firstName       | String    | User's first name                          |
| lastName        | String    | User's last name                           |
| avatar          | String    | Profile picture URL                        |
| provider        | Enum      | Authentication provider (local/google)     |
| providerId      | String    | OAuth provider ID                          |
| isActive        | Boolean   | Account active status                      |
| isEmailVerified | Boolean   | Email verification status                  |
| createdAt       | Timestamp | Account creation date                      |
| updatedAt       | Timestamp | Last update date                           |

## Development

### Running tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Linting

```bash
npm run lint
```

### Formatting

```bash
npm run format
```

## Environment Variables

| Variable             | Description                          | Default                                        |
| -------------------- | ------------------------------------ | ---------------------------------------------- |
| PORT                 | Application port                     | 3000                                           |
| NODE_ENV             | Environment (development/production) | development                                    |
| DATABASE_HOST        | PostgreSQL host                      | localhost                                      |
| DATABASE_PORT        | PostgreSQL port                      | 5432                                           |
| DATABASE_USER        | Database user                        | postgres                                       |
| DATABASE_PASSWORD    | Database password                    | postgres                                       |
| DATABASE_NAME        | Database name                        | shop_db                                        |
| JWT_SECRET           | JWT secret key                       | Required                                       |
| JWT_EXPIRATION       | Token expiration time                | 7d                                             |
| GOOGLE_CLIENT_ID     | Google OAuth client ID               | Required for OAuth                             |
| GOOGLE_CLIENT_SECRET | Google OAuth client secret           | Required for OAuth                             |
| GOOGLE_CALLBACK_URL  | Google OAuth callback URL            | http://localhost:3000/api/auth/google/callback |

## Adding New Protected Routes

By default, all routes are protected. To make a route public, use the `@Public()` decorator:

```typescript
import { Public } from './modules/auth/decorators/public.decorator';

@Controller('products')
export class ProductsController {
  @Public()
  @Get()
  findAll() {
    // This endpoint is accessible without authentication
  }

  @Get('my-orders')
  getMyOrders(@CurrentUser() user: User) {
    // This endpoint requires authentication
  }
}
```

## Getting the Current User

Use the `@CurrentUser()` decorator to access the authenticated user:

```typescript
import { CurrentUser } from './modules/auth/decorators/current-user.decorator';
import { User } from './modules/users/entities/user.entity';

@Get('profile')
getProfile(@CurrentUser() user: User) {
  return user;
}
```

## Future Enhancements

- [ ] Email verification
- [ ] Password reset functionality
- [ ] Refresh tokens
- [ ] Role-based access control (RBAC)
- [ ] Rate limiting
- [ ] API versioning
- [ ] Logging system
- [ ] Product management endpoints
- [ ] Order management
- [ ] Shopping cart functionality

## License

[MIT](LICENSE)

## Support

For issues and questions, please create an issue in the repository.
