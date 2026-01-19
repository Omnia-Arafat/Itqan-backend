# Itqan Academy Backend

## 🌟 Overview

Itqan Academy Backend is a comprehensive multi-tenant Quran learning management system built with NestJS. The platform enables multiple Islamic academies to operate independently while providing a unified experience for students, teachers, and administrators. It serves as the backbone for managing Quran memorization, live sessions, progress tracking, and academy administration.

## 🎯 Core Concept

The system operates on a **multi-tenant architecture** where:
- **Itqan** serves as the main platform hosting multiple academies
- Each **Academy** can have its own branding, teachers, and students
- **Users** can have different roles across different academies
- **Halaqas** (study circles) are the core learning units within each academy
- **Live Sessions** enable real-time Quran learning through video conferencing

## 🏗️ System Architecture

### Multi-Tenant Structure
```
Itqan Platform
├── Itqan Academy (Default)
├── Academy A
├── Academy B
└── Academy C
    ├── Teachers
    ├── Students
    ├── Halaqas
    └── Sessions
```

### User Flow
1. **Registration**: Users register with role selection (Student/Teacher/Admin)
2. **Academy Association**: Users can join existing academies or create new ones
3. **Halaqa Enrollment**: Students join study circles (Halaqas)
4. **Session Participation**: Attend live or scheduled Quran learning sessions
5. **Progress Tracking**: Monitor memorization progress across Quran chapters

## 👥 User Accounts & Roles

### Student
- Join multiple academies
- Enroll in Halaqas
- Attend live sessions
- Track memorization progress
- Submit join requests to teachers/halaqas

### Teacher
- Manage Halaqas (study circles)
- Conduct live sessions
- Track student progress
- Approve/reject join requests
- Schedule recurring sessions

### Academy Admin
- Manage academy profile and branding
- Oversee teachers and students
- Configure academy settings
- Monitor academy-wide progress

### Platform Admin (Itqan)
- Manage all academies
- System-wide administration
- User management across platform
- Analytics and reporting

## 🚀 Core Features

### 📚 Academy Management
- **Multi-tenant architecture** supporting independent academies
- **Custom branding** for each academy
- **Domain-based routing** for academy-specific access
- **Academy-wide user management**

### 🎓 Learning Management
- **Halaqa (Study Circle) Management**: Create and manage study groups
- **Live Sessions**: Real-time video conferencing with Jitsi Meet integration
- **Session Scheduling**: Recurring and one-time session planning
- **Attendance Tracking**: Monitor student participation

### 📊 Progress Tracking
- **Quran Memorization Progress**: Track progress by Juz, Surah, and page
- **Performance Analytics**: Individual and group progress reports
- **Milestone Tracking**: Achievement badges and certificates
- **Weakness Identification**: Areas needing improvement

### 🔐 Authentication & Authorization
- **JWT-based authentication**
- **Role-based access control (RBAC)**
- **Multi-academy role management**
- **Secure password handling with bcrypt**

### 📱 Join Request System
- **Flexible join requests**: Students can request to join specific teachers, halaqas, or any available teacher
- **Request management**: Teachers and admins can approve/reject/reassign requests
- **Automated matching**: System can suggest optimal teacher-student pairings

## 🛠️ Technology Stack

### Backend Framework
- **NestJS**: Progressive Node.js framework for scalable server-side applications
- **TypeScript**: Type-safe JavaScript for better development experience
- **Express**: Fast, unopinionated web framework for Node.js

### Database & ORM
- **Prisma**: Next-generation ORM for type-safe database access
- **SQLite**: Development database (easily switchable to PostgreSQL for production)
- **Database Migrations**: Version-controlled schema changes

### Authentication & Security
- **Passport.js**: Authentication middleware
- **JWT (JSON Web Tokens)**: Stateless authentication
- **bcrypt**: Password hashing and salting
- **Class Validator**: Input validation and sanitization

### API & Integration
- **RESTful APIs**: Standard HTTP methods for resource management
- **Axios**: HTTP client for external API integration
- **Quran API Integration**: External service for Quran text and audio

### Testing & Quality
- **Jest**: JavaScript testing framework
- **Supertest**: HTTP assertion library for API testing
- **ESLint**: Code linting and style enforcement
- **Prettier**: Code formatting

## 📁 Project Structure

```
src/
├── academies/          # Academy management module
├── auth/              # Authentication and authorization
├── enrollments/       # Student-Halaqa enrollment management
├── halaqas/          # Study circle management
├── join-requests/    # Join request system
├── progress/         # Progress tracking and analytics
├── quran/           # Quran content and API integration
├── sessions/        # Live session management
├── users/           # User management and profiles
├── app.module.ts    # Main application module
├── main.ts         # Application entry point
└── prisma.service.ts # Database service
```

## 🗄️ Database Schema

### Core Entities
- **User**: Platform users with roles and academy associations
- **Academy**: Independent educational institutions
- **Halaqa**: Study circles within academies
- **Enrollment**: Student-Halaqa relationships
- **Session**: Live or scheduled learning sessions
- **Progress**: Quran memorization tracking
- **JoinRequest**: Student requests to join teachers/halaqas

### Key Relationships
- Users belong to Academies (many-to-many through roles)
- Teachers manage Halaqas within their Academy
- Students enroll in Halaqas
- Sessions belong to Halaqas
- Progress tracks individual student advancement

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- SQLite (for development)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Itqan-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment setup**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Database setup**
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed database (optional)
npx prisma db seed
```

5. **Start development server**
```bash
npm run start:dev
```

The server will start on `http://localhost:3000`

### Environment Variables

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-jwt-secret-key"
JWT_EXPIRES_IN="7d"
QURAN_API_URL="https://api.quran.com"
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/profile` - Get user profile

### Academy Management
- `GET /academies` - List all academies
- `POST /academies` - Create new academy
- `PUT /academies/:id` - Update academy
- `DELETE /academies/:id` - Delete academy

### Halaqa Management
- `GET /halaqas` - List halaqas
- `POST /halaqas` - Create halaqa
- `PUT /halaqas/:id` - Update halaqa
- `DELETE /halaqas/:id` - Delete halaqa

### Session Management
- `GET /sessions` - List sessions
- `POST /sessions` - Create session
- `PUT /sessions/:id/start` - Start live session
- `PUT /sessions/:id/end` - End session

### Progress Tracking
- `GET /progress/:userId` - Get user progress
- `POST /progress` - Update progress
- `GET /progress/analytics` - Progress analytics

## 🧪 Testing

### Run Tests
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

### Test Structure
- **Unit Tests**: Individual component testing
- **Integration Tests**: API endpoint testing
- **E2E Tests**: Full application flow testing

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start:prod
```

### Docker Deployment
```bash
# Build image
docker build -t itqan-backend .

# Run container
docker run -p 3000:3000 itqan-backend
```

### Environment Configuration
- Switch to PostgreSQL for production
- Configure proper JWT secrets
- Set up SSL certificates
- Configure CORS for frontend domain

## 🔧 Development

### Code Style
- ESLint configuration for code quality
- Prettier for consistent formatting
- TypeScript for type safety
- Conventional commit messages

### Database Management
```bash
# Create migration
npx prisma migrate dev --name migration-name

# Reset database
npx prisma migrate reset

# View database
npx prisma studio
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation wiki

## 🔮 Roadmap

### Upcoming Features
- **Advanced Analytics**: Detailed progress reports and insights
- **Mobile API**: Enhanced mobile app support
- **Notification System**: Real-time notifications for sessions and progress
- **Gamification**: Achievement system and leaderboards
- **Multi-language Support**: Arabic and English interface
- **Advanced Scheduling**: Complex recurring session patterns
- **Integration APIs**: Third-party academy system integration

---

**Built with ❤️ for the Islamic education community**