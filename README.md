# 🎓 Excellence Academy - School ERP System

A comprehensive, full-stack Education ERP system built with React.js, Node.js, and Laravel for managing all aspects of school operations including Admissions, Academics, Administration, and Library Management.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### 🎯 Admission Module
- Online admission application with document upload
- Integrated payment gateway (Razorpay/Stripe)
- Multi-round evaluation process
- Merit list generation
- Automated email and SMS notifications
- Admission confirmation and onboarding

### 📚 Academic Module
- **Teacher Features:**
  - Attendance marking (Biometric/RFID/Face ID)
  - Content upload and management
  - Assignment creation and grading
  - Online test creation
  - Report card generation
  - Bulk notifications

- **Student Features:**
  - Study material access
  - Online assignments submission
  - Online tests and quizzes
  - Grade viewing
  - Virtual classroom attendance

- **Parent Features:**
  - Real-time progress tracking
  - Performance benchmarking
  - Teacher appointment booking
  - Leave requests
  - Fee payment

### ⚙️ Administration Module
- Master data management (Classes, Sections, Subjects)
- Teacher and staff management
- Salary processing
- Fee management
- Transport and route management
- Hostel management
- Vendor and procurement
- Inventory management

### 📖 Library Module
- Book inventory management
- Issue and return tracking
- Late fee calculation
- Digital catalog
- Usage reports

### 📱 Communication Module
- Multi-channel notifications (Email, SMS, Push)
- In-app messaging
- Announcements
- Event management

## 🛠 Technology Stack

### Frontend
- **Framework:** React.js 18+
- **UI Library:** Material-UI (MUI)
- **State Management:** Redux Toolkit
- **Routing:** React Router v6
- **Form Handling:** React Hook Form + Yup
- **API Client:** Axios
- **Real-time:** Socket.io-client
- **Charts:** Recharts

### Backend API (Node.js)
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** MongoDB / PostgreSQL
- **ORM:** Mongoose / Sequelize
- **Authentication:** JWT + Passport.js
- **File Upload:** Multer + AWS S3
- **Email:** Nodemailer + SendGrid
- **SMS:** Twilio
- **Payment:** Razorpay
- **Real-time:** Socket.io
- **Documentation:** Swagger/OpenAPI

### Backend Admin Panel (Laravel)
- **Framework:** Laravel 10+
- **Admin Panel:** Filament 3
- **Database:** MySQL 8+
- **Authentication:** Laravel Sanctum
- **Queue:** Redis + Horizon
- **Cache:** Redis

### Infrastructure
- **Cloud:** AWS / Azure / GCP
- **CDN:** CloudFlare
- **Storage:** AWS S3 / Azure Blob
- **Monitoring:** New Relic / Datadog
- **CI/CD:** GitHub Actions
- **Containerization:** Docker + Kubernetes

## 🏗 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   School Website                         │
│              (React.js - Public Portal)                  │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────┐
│                  Backend API Layer                       │
│             (Node.js + Express.js)                       │
│              MongoDB / PostgreSQL                        │
└──────────────┬───────────────────────────┬──────────────┘
               │                           │
┌──────────────┴────────────┐  ┌──────────┴──────────────┐
│   ERP Frontend Portal     │  │  Admin Panel (Laravel)   │
│      (React.js)           │  │   PHP + MySQL/MariaDB    │
│  - Student Dashboard      │  │  - Super Admin           │
│  - Teacher Dashboard      │  │  - System Configuration  │
│  - Parent Dashboard       │  │  - Master Data Mgmt      │
└───────────────────────────┘  └─────────────────────────┘
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - OR **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- **PHP** (v8.1 or higher) - [Download](https://www.php.net/downloads.php)
- **Composer** - [Download](https://getcomposer.org/download/)
- **MySQL** (v8 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **Redis** - [Download](https://redis.io/download)
- **Git** - [Download](https://git-scm.com/downloads/)

### Optional Tools
- **Docker** - [Download](https://www.docker.com/get-started)
- **Postman** - For API testing - [Download](https://www.postman.com/downloads/)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/excellence-academy/school-erp-system.git
cd school-erp-system
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
# or
yarn install
```

### 3. Install Backend API Dependencies

```bash
cd ../backend-api
npm install
# or
yarn install
```

### 4. Install Laravel Admin Panel Dependencies

```bash
cd ../backend-admin
composer install
npm install
npm run build
```

### 5. Database Setup

#### For MongoDB (Backend API)
```bash
# Start MongoDB service
mongod

# Create database (automatic on first connection)
```

#### For MySQL (Laravel Admin)
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE school_erp_admin;
exit;
```

## ⚙️ Configuration

### 1. Environment Variables

#### Backend API (.env)
```bash
cd backend-api
cp .env.example .env
```

Edit `.env` file and configure:
```env
# Database
MONGODB_URI=mongodb://localhost:27017/school-erp

# JWT
JWT_SECRET=your-super-secret-key

# Email (Gmail example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Twilio SMS
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# Razorpay
RAZORPAY_KEY_ID=your-key-id
RAZORPAY_KEY_SECRET=your-key-secret

# AWS S3
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=ap-south-1
AWS_S3_BUCKET=school-erp-bucket
```

#### Laravel Admin (.env)
```bash
cd ../backend-admin
cp .env.example .env
php artisan key:generate
```

Edit `.env` file:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=school_erp_admin
DB_USERNAME=root
DB_PASSWORD=your-password

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379
```

#### Frontend (.env)
```bash
cd ../frontend
```

Create `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 2. Run Database Migrations

#### Laravel Admin
```bash
cd backend-admin
php artisan migrate
php artisan db:seed
```

### 3. Create Admin User

```bash
# Backend API
cd backend-api
npm run create-admin
# Follow prompts to create admin user

# Laravel Admin
cd ../backend-admin
php artisan make:filament-user
# Follow prompts
```

## 🏃 Running the Application

### Development Mode

#### 1. Start Backend API Server
```bash
cd backend-api
npm run dev
# Server runs on http://localhost:5000
```

#### 2. Start Laravel Admin Panel
```bash
cd backend-admin
php artisan serve
# Runs on http://localhost:8000

# In a new terminal, start queue worker
php artisan queue:work

# In another terminal, start Horizon (optional)
php artisan horizon
```

#### 3. Start Frontend Application
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

#### 4. Start Redis (if not already running)
```bash
redis-server
```

### Production Mode

#### Using Docker Compose
```bash
docker-compose up -d
```

#### Manual Deployment
See [Deployment Guide](#deployment) below.

## 📝 API Documentation

### Access Swagger Documentation
Once the backend API is running, visit:
```
http://localhost:5000/api-docs
```

### Key API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh token

#### Admission
- `POST /api/admission/apply` - Submit application
- `GET /api/admission/applications` - Get all applications
- `GET /api/admission/application/:id` - Get application by ID
- `POST /api/admission/evaluate/:id` - Evaluate application
- `POST /api/admission/confirm/:id` - Confirm admission

#### Academic
- `POST /api/academic/attendance` - Mark attendance
- `POST /api/academic/assignment` - Create assignment
- `GET /api/academic/assignments` - Get assignments
- `POST /api/academic/grade` - Submit grades

#### Fees
- `GET /api/fee/structure/:studentId` - Get fee structure
- `POST /api/fee/payment` - Process payment
- `GET /api/fee/receipt/:id` - Get receipt

## 🚢 Deployment

### Prerequisites for Production
- Domain name
- SSL certificate
- Cloud server (AWS EC2, Azure VM, or DigitalOcean Droplet)
- S3 bucket or equivalent storage
- Email service (SendGrid, AWS SES)
- SMS service (Twilio, MSG91)

### Step 1: Server Setup (Ubuntu 22.04)

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Install Nginx
sudo apt install -y nginx

# Install PHP and extensions
sudo apt install -y php8.1-fpm php8.1-mysql php8.1-mbstring php8.1-xml php8.1-bcmath php8.1-curl php8.1-zip php8.1-redis

# Install Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# Install MySQL
sudo apt install -y mysql-server
sudo mysql_secure_installation

# Install Redis
sudo apt install -y redis-server
sudo systemctl enable redis-server

# Install PM2 (for Node.js process management)
sudo npm install -g pm2
```

### Step 2: Deploy Backend API

```bash
# Clone repository
cd /var/www
sudo git clone https://github.com/excellence-academy/school-erp-system.git
cd school-erp-system/backend-api

# Install dependencies
npm install --production

# Configure environment
sudo nano .env
# Update all production values

# Start with PM2
pm2 start server.js --name school-erp-api
pm2 save
pm2 startup
```

### Step 3: Deploy Laravel Admin

```bash
cd /var/www/school-erp-system/backend-admin

# Install dependencies
composer install --optimize-autoloader --no-dev

# Configure environment
sudo nano .env
# Update production values

# Generate key
php artisan key:generate

# Run migrations
php artisan migrate --force

# Optimize
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Set permissions
sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 775 storage bootstrap/cache

# Start Horizon
pm2 start "php artisan horizon" --name laravel-horizon
```

### Step 4: Deploy Frontend

```bash
cd /var/www/school-erp-system/frontend

# Install dependencies
npm install

# Build production
npm run build

# Move build to Nginx
sudo mv build /var/www/school-website
```

### Step 5: Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/school-erp
```

```nginx
# Frontend
server {
    listen 80;
    server_name excellenceacademy.edu www.excellenceacademy.edu;
    root /var/www/school-website;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Laravel Admin
server {
    listen 80;
    server_name admin.excellenceacademy.edu;
    root /var/www/school-erp-system/backend-admin/public;
    index index.php;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/school-erp /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 6: SSL Setup (Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d excellenceacademy.edu -d www.excellenceacademy.edu -d admin.excellenceacademy.edu
```

### Step 7: Setup Monitoring

```bash
# PM2 Monitoring
pm2 install pm2-server-monit

# Setup automated backups
sudo nano /etc/cron.daily/school-erp-backup
```

```bash
#!/bin/bash
# Backup script
mongodump --out /backups/mongodb/$(date +%Y%m%d)
mysqldump -u root school_erp_admin > /backups/mysql/school_erp_$(date +%Y%m%d).sql
aws s3 sync /backups s3://school-erp-backups/
```

```bash
sudo chmod +x /etc/cron.daily/school-erp-backup
```

## 🧪 Testing

### Backend API Tests
```bash
cd backend-api
npm test
npm run test:coverage
```

### Frontend Tests
```bash
cd frontend
npm test
npm run test:coverage
```

### Laravel Tests
```bash
cd backend-admin
php artisan test
```

## 📊 Monitoring & Logs

### View Logs

#### Backend API
```bash
pm2 logs school-erp-api
# or
tail -f logs/app.log
```

#### Laravel
```bash
tail -f storage/logs/laravel.log
```

#### Nginx
```bash
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

### Monitoring Dashboard
- PM2: `pm2 monit`
- Laravel Horizon: `http://admin.excellenceacademy.edu/horizon`

## 🔒 Security Best Practices

1. **Environment Variables**
   - Never commit `.env` files
   - Use strong, unique keys for production
   - Rotate secrets regularly

2. **Database**
   - Use strong passwords
   - Enable SSL/TLS connections
   - Regular backups

3. **API Security**
   - Rate limiting enabled
   - CORS configured
   - Helmet.js for security headers
   - Input validation on all endpoints

4. **File Uploads**
   - Validate file types
   - Limit file sizes
   - Scan for viruses
   - Store in secure S3 bucket

5. **Authentication**
   - Implement 2FA for admin users
   - Strong password policy
   - Session management
   - JWT token rotation

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Project Lead:** Excellence Academy Technology Team
- **Backend Developer:** [Your Name]
- **Frontend Developer:** [Your Name]
- **DevOps Engineer:** [Your Name]

## 📞 Support

For support, email support@excellenceacademy.edu or join our Slack channel.

## 🙏 Acknowledgments

- All contributors
- Open source community
- Libraries and frameworks used

---

**Made with ❤️ by Excellence Academy**
