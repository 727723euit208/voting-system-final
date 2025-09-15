# Online Voting System

A full-stack web application for creating and managing polls with real-time voting and results.

## Features

- **User Authentication**: Secure login/registration with JWT tokens
- **Role-Based Access**: Creator, Voter, and Admin roles
- **Poll Management**: Create, view, and manage polls
- **Real-time Voting**: Cast votes and see live results
- **Privacy Controls**: Public and private poll options
- **Responsive Design**: Clean UI with Tailwind CSS

## Technology Stack

### Backend
- **Framework**: Spring Boot 3.x
- **Database**: MySQL 8.x
- **Security**: Spring Security with JWT
- **API**: RESTful endpoints

### Frontend
- **Framework**: React.js 18
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router

## Setup Instructions

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8.x
- Maven

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Update database configuration in `src/main/resources/application.yml`:
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/voting_system?createDatabaseIfNotExist=true
       username: your_username
       password: your_password
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will start on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Polls
- `GET /api/polls/public` - Get public polls
- `POST /api/polls` - Create new poll (authenticated)
- `GET /api/polls/{id}` - Get poll by ID
- `POST /api/polls/{id}/vote` - Vote on poll
- `GET /api/polls/{id}/results` - Get poll results
- `GET /api/polls/my` - Get user's polls (authenticated)
- `PUT /api/polls/{id}/close` - Close poll (authenticated)

## User Roles

### Voter
- View public polls
- Vote in polls
- View poll results

### Creator
- All Voter permissions
- Create polls
- Manage own polls
- Close own polls

### Admin
- All Creator permissions
- Manage all polls
- Manage all users

## Database Schema

The application uses the following main entities:
- **users**: User accounts with roles
- **polls**: Poll questions and metadata
- **options**: Poll answer choices
- **votes**: Voting records

## Security Features

- JWT-based authentication
- BCrypt password hashing
- CORS configuration
- Role-based access control
- Input validation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.