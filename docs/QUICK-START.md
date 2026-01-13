# 🚀 Quick Setup Guide - School ERP System

## For Developers - Get Started in 15 Minutes!

### 📋 Checklist

Before starting, make sure you have:
- [ ] Node.js v18+ installed
- [ ] MongoDB running
- [ ] MySQL running  
- [ ] Redis running
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

### ⚡ Quick Start

#### 1. Clone and Setup (5 minutes)

```bash
# Clone repository
git clone https://github.com/excellence-academy/school-erp-system.git
cd school-erp-system

# Setup Backend API
cd backend-api
npm install
cp .env.example .env
npm run dev &

# Setup Frontend
cd ../frontend
npm install
cp .env.example .env
npm start &

# Setup Laravel Admin
cd ../backend-admin
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan serve
```

#### 2. Create Test Data (2 minutes)

```bash
# Backend API
cd backend-api
npm run seed:data

# This creates:
# - 1 Super Admin
# - 5 Teachers
# - 20 Students
# - 10 Parents
# - Sample applications
```

#### 3. Access the System (1 minute)

Open your browser:

| Component | URL | Default Login |
|-----------|-----|---------------|
| **Public Website** | http://localhost:3000 | N/A |
| **Student Portal** | http://localhost:3000/login | student@test.com / student123 |
| **Teacher Portal** | http://localhost:3000/login | teacher@test.com / teacher123 |
| **Parent Portal** | http://localhost:3000/login | parent@test.com / parent123 |
| **Laravel Admin** | http://localhost:8000/admin | admin@test.com / admin123 |
| **API Docs** | http://localhost:5000/api-docs | N/A |

### 🔧 Minimal Configuration

Only edit these in `.env` files for quick testing:

**backend-api/.env**
```env
MONGODB_URI=mongodb://localhost:27017/school-erp
JWT_SECRET=test-secret-key-change-in-production
PORT=5000
```

**frontend/.env**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

**backend-admin/.env**
```env
DB_DATABASE=school_erp_admin
DB_USERNAME=root
DB_PASSWORD=
APP_URL=http://localhost:8000
```

### 📱 Test Workflows

#### Test Admission Flow

1. Go to http://localhost:3000
2. Click "Apply for Admission"
3. Fill the form (use test data)
4. Skip payment (use test mode)
5. Login to admin panel
6. Review application
7. Evaluate and confirm

#### Test Academic Features

1. Login as Teacher
2. Mark attendance
3. Create assignment
4. Grade submissions
5. Login as Student
6. View assignments
7. Submit work

#### Test Parent Portal

1. Login as Parent
2. View child's progress
3. Pay fees (test mode)
4. Book teacher appointment
5. Apply for leave

### 🐛 Common Issues

#### Issue: MongoDB connection failed
```bash
# Start MongoDB
sudo systemctl start mongod
# OR on Mac
brew services start mongodb-community
```

#### Issue: Port already in use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

#### Issue: Laravel migration error
```bash
cd backend-admin
php artisan migrate:fresh --seed
```

#### Issue: React build fails
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### 🧪 Running Tests

```bash
# Backend API
cd backend-api
npm test

# Frontend
cd frontend
npm test

# Laravel
cd backend-admin
php artisan test
```

### 📚 Next Steps

1. Read the [Full Documentation](README.md)
2. Review [API Documentation](http://localhost:5000/api-docs)
3. Check [FRD Document](docs/Education-ERP-FRD.md)
4. Explore [Code Structure](#)
5. Join team Slack channel

### 🛠 Development Tools

**Recommended VS Code Extensions:**
- ESLint
- Prettier
- PHP Intelephense
- MongoDB for VS Code
- REST Client
- GitLens

**Useful Commands:**
```bash
# View all running processes
pm2 list

# View logs
npm run logs

# Restart services
npm run restart

# Format code
npm run format

# Lint code
npm run lint
```

### 🎨 Project Structure

```
school-erp-system/
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store
│   │   └── utils/          # Utilities
│   └── public/
├── backend-api/            # Node.js API
│   ├── controllers/        # Request handlers
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Helper functions
│   └── server.js           # Entry point
├── backend-admin/          # Laravel admin
│   ├── app/
│   │   ├── Http/
│   │   ├── Models/
│   │   └── Filament/       # Admin panel
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   └── routes/
└── docs/                   # Documentation
```

### 💡 Tips

1. **Hot Reload:** All servers support hot reload. Just save and see changes!
2. **Database:** Use MongoDB Compass for MongoDB, MySQL Workbench for MySQL
3. **API Testing:** Use Postman collection (import from `/docs/postman`)
4. **Debugging:** Use VS Code debugger (configs in `.vscode/`)
5. **Git Workflow:** Create feature branches, never push to main

### 🆘 Getting Help

1. Check [Troubleshooting Guide](docs/TROUBLESHOOTING.md)
2. Review [FAQ](docs/FAQ.md)
3. Ask in team Slack
4. Create GitHub issue
5. Email: dev-support@excellenceacademy.edu

---

**Happy Coding! 🚀**
