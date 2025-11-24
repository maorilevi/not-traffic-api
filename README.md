# No Traffic API

A NestJS-based REST API for managing polygons with geographical coordinates. This application provides a robust backend service for storing and retrieving polygon data with optional background images.

## Features

- 🗺️ Store and manage polygons with coordinate points
- 📸 Optional base64 background image support
- 📚 Automatic API documentation with Swagger
- 🔄 CORS enabled for cross-origin requests
- 🚀 Built with NestJS and TypeScript
- 💾 MongoDB database for data persistence

## Table of Contents

- [Prerequisites](#prerequisites)
- [Database Setup](#database-setup)
  - [MongoDB Installation - Windows](#mongodb-installation---windows)
  - [MongoDB Installation - Mac](#mongodb-installation---mac)
  - [Verify MongoDB Installation](#verify-mongodb-installation)
- [Application Installation](#application-installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Environment Configuration](#environment-configuration)
- [Testing](#testing)

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (v6.0 or higher) - See installation instructions below
- **Git** (optional, for cloning the repository)

## Database Setup

This application uses **MongoDB** as its database. You need to have MongoDB installed and running on your local machine.

### MongoDB Installation - Windows

#### Option 1: MongoDB Community Server (Recommended)

1. **Download MongoDB**
   - Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Select "Windows" as the platform
   - Choose the latest version
   - Download the MSI installer

2. **Install MongoDB**
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - Install MongoDB as a Service (recommended)
   - Install MongoDB Compass (optional GUI tool)

3. **Verify Installation**
   ```bash
   # Open Command Prompt or PowerShell
   mongod --version
   ```

4. **Start MongoDB Service**
   ```bash
   # MongoDB should start automatically as a service
   # To manually start the service:
   net start MongoDB
   ```

#### Option 2: Using Chocolatey (Windows Package Manager)

```bash
# Install Chocolatey first if you don't have it
# Then install MongoDB:
choco install mongodb

# Start MongoDB service
net start MongoDB
```

### MongoDB Installation - Mac

#### Option 1: Using Homebrew (Recommended)

1. **Install Homebrew** (if not already installed)
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Install MongoDB**
   ```bash
   # Add MongoDB tap
   brew tap mongodb/brew
   
   # Install MongoDB Community Edition
   brew install mongodb-community@7.0
   ```

3. **Start MongoDB Service**
   ```bash
   # Start MongoDB as a service
   brew services start mongodb-community@7.0
   
   # Or run MongoDB manually (runs in foreground)
   mongod --config /opt/homebrew/etc/mongod.conf
   ```

4. **Verify Installation**
   ```bash
   mongosh --version
   mongo --version
   ```

#### Option 2: Manual Installation

1. **Download MongoDB**
   - Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Select "macOS" as the platform
   - Download the TGZ archive

2. **Extract and Install**
   ```bash
   # Extract the archive
   tar -zxvf mongodb-macos-*.tgz
   
   # Move to /usr/local
   sudo mv mongodb-macos-* /usr/local/mongodb
   
   # Create data directory
   sudo mkdir -p /usr/local/var/mongodb
   sudo mkdir -p /usr/local/var/log/mongodb
   
   # Set permissions
   sudo chown -R $(whoami) /usr/local/var/mongodb
   sudo chown -R $(whoami) /usr/local/var/log/mongodb
   ```

3. **Add MongoDB to PATH**
   ```bash
   # Add to ~/.zshrc or ~/.bash_profile
   echo 'export PATH="/usr/local/mongodb/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

4. **Start MongoDB**
   ```bash
   mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log --fork
   ```

### Verify MongoDB Installation

Regardless of your operating system, verify MongoDB is running:

```bash
# Connect to MongoDB shell
mongosh

# You should see:
# Current Mongosh Log ID: ...
# Connecting to: mongodb://127.0.0.1:27017
# Using MongoDB: ...

# Exit the shell
exit
```

## Application Installation

1. **Clone the repository** (or download the source code)
   ```bash
   git clone <repository-url>
   cd no-traffic-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   Or if you prefer yarn:
   ```bash
   yarn install
   ```

3. **Verify MongoDB is running**
   - Make sure MongoDB is running on `localhost:27017` (default port)
   - The application will automatically create the database `notraffic` on first connection

## Running the Application

### Development Mode (with hot-reload)

```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

### Production Mode

```bash
# Build the application
npm run build

# Run in production
npm run start:prod
```

### Debug Mode

```bash
npm run start:debug
```

## API Documentation

Once the application is running, you can access the interactive API documentation:

**Swagger UI**: [http://localhost:3000/api](http://localhost:3000/api)

The Swagger interface provides:
- 📖 Complete API endpoint documentation
- 🧪 Interactive API testing
- 📝 Request/response schemas
- 🔐 Authentication testing (if applicable)

## Project Structure

```
no-traffic-api/
├── src/
│   ├── app.module.ts              # Main application module
│   ├── main.ts                    # Application entry point
│   ├── interceptors/              # Custom interceptors
│   │   └── delay.interceptor.ts   # Request delay interceptor
│   └── polygons/                  # Polygons feature module
│       ├── polygons.controller.ts # REST API endpoints
│       ├── polygons.module.ts     # Polygons module configuration
│       ├── data-layer/            # Database abstraction layer
│       │   ├── data-layer.provider.ts
│       │   ├── i-data-layer.ts    # Data layer interface
│       │   └── mongo/             # MongoDB implementation
│       │       ├── mongo-polygon.service.ts
│       │       └── polygon.schema.ts  # MongoDB schema
│       ├── logic-layer/           # Business logic layer
│       │   ├── i-logic-layer.ts
│       │   ├── logic-layer.provider.ts
│       │   ├── logic-layer.service.ts
│       │   └── polygon.mapper.ts  # DTO to Entity mapper
│       └── models/                # Data models
│           ├── polygon.dto.ts     # Data Transfer Object
│           └── polygon.ts         # Domain model
├── test/                          # E2E tests
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## Environment Configuration

### Database Connection

The application connects to MongoDB using the following default configuration:

- **Host**: `localhost`
- **Port**: `27017`
- **Database**: `notraffic`
- **Connection String**: `mongodb://localhost:27017/notraffic`

To modify the database connection:

1. Edit `src/app.module.ts`
2. Update the MongoDB connection string:
   ```typescript
   MongooseModule.forRoot('mongodb://localhost:27017/notraffic')
   ```

### Application Port

The application runs on port `3000` by default. To change it:

1. Set the `PORT` environment variable:
   ```bash
   # Windows (Command Prompt)
   set PORT=4000
   npm run start:dev
   
   # Windows (PowerShell)
   $env:PORT=4000
   npm run start:dev
   
   # Mac/Linux
   PORT=4000 npm run start:dev
   ```

## Testing

Run the test suite:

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

## Additional Scripts

```bash
# Format code with Prettier
npm run format

# Lint code with ESLint
npm run lint

# Build the application
npm run build
```

## Troubleshooting

### MongoDB Connection Issues

**Problem**: Application fails to connect to MongoDB

**Solutions**:
1. Verify MongoDB is running:
   ```bash
   # Windows
   net start MongoDB
   
   # Mac (Homebrew)
   brew services start mongodb-community@7.0
   ```

2. Check if MongoDB is listening on port 27017:
   ```bash
   # Windows
   netstat -an | findstr "27017"
   
   # Mac/Linux
   lsof -i :27017
   ```

3. Test connection with MongoDB shell:
   ```bash
   mongosh mongodb://localhost:27017
   ```

### Port Already in Use

**Problem**: Port 3000 is already in use

**Solution**: Kill the process or use a different port:
```bash
# Windows - Find and kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux - Find and kill process
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=4000 npm run start:dev
```

### Installation Issues

**Problem**: npm install fails

**Solutions**:
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete node_modules and reinstall:
   ```bash
   # Windows
   rmdir /s /q node_modules
   del package-lock.json
   
   # Mac/Linux
   rm -rf node_modules package-lock.json
   
   npm install
   ```

## Support

For issues and questions:
- Check the [NestJS Documentation](https://docs.nestjs.com)
- Review [MongoDB Documentation](https://docs.mongodb.com)
- Open an issue in the project repository

## License

UNLICENSED - Private project
