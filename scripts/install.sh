#!/bin/bash

# School ERP System - Complete Installation Script
# This script automates the installation and setup process

set -e  # Exit on error

echo "=================================================="
echo "  School ERP System - Installation Script"
echo "  Version 1.0"
echo "=================================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ $1${NC}"
}

# Check if running as root
if [[ $EUID -eq 0 ]]; then
   print_error "This script should NOT be run as root"
   exit 1
fi

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
echo "Checking prerequisites..."
echo ""

# Check Node.js
if command_exists node; then
    NODE_VERSION=$(node -v)
    print_success "Node.js installed: $NODE_VERSION"
else
    print_error "Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check npm
if command_exists npm; then
    NPM_VERSION=$(npm -v)
    print_success "npm installed: $NPM_VERSION"
else
    print_error "npm is not installed."
    exit 1
fi

# Check MySQL
if command_exists mysql; then
    MYSQL_VERSION=$(mysql --version)
    print_success "MySQL installed: $MYSQL_VERSION"
else
    print_error "MySQL is not installed. Please install MySQL 8+ first."
    exit 1
fi

# Check PHP
if command_exists php; then
    PHP_VERSION=$(php -v | head -n 1)
    print_success "PHP installed: $PHP_VERSION"
else
    print_error "PHP is not installed. Please install PHP 8.1+ first."
    exit 1
fi

# Check Composer
if command_exists composer; then
    COMPOSER_VERSION=$(composer --version | head -n 1)
    print_success "Composer installed: $COMPOSER_VERSION"
else
    print_error "Composer is not installed. Please install Composer first."
    exit 1
fi

echo ""
echo "All prerequisites are met!"
echo ""

# Ask user for database credentials
print_info "Please provide database credentials:"
read -p "MySQL Host [localhost]: " DB_HOST
DB_HOST=${DB_HOST:-localhost}

read -p "MySQL Port [3306]: " DB_PORT
DB_PORT=${DB_PORT:-3306}

read -p "MySQL Username [root]: " DB_USER
DB_USER=${DB_USER:-root}

read -sp "MySQL Password: " DB_PASSWORD
echo ""

read -p "Database Name [school_erp]: " DB_NAME
DB_NAME=${DB_NAME:-school_erp}

# Test MySQL connection
print_info "Testing MySQL connection..."
if mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p"$DB_PASSWORD" -e "SELECT 1" >/dev/null 2>&1; then
    print_success "MySQL connection successful"
else
    print_error "MySQL connection failed. Please check your credentials."
    exit 1
fi

echo ""
echo "=================================================="
echo "  Starting Installation..."
echo "=================================================="
echo ""

# Create database
print_info "Creating database..."
mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p"$DB_PASSWORD" -e "CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
print_success "Database created: $DB_NAME"

# Import schema
print_info "Importing database schema..."
mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < database/mysql-schema.sql
print_success "Database schema imported"

# Setup Backend API
echo ""
print_info "Setting up Backend API (Node.js)..."
cd backend-api

# Copy environment file
if [ ! -f .env ]; then
    cp ../.env.example .env
    
    # Update database credentials in .env
    sed -i "s/DB_HOST=.*/DB_HOST=$DB_HOST/" .env
    sed -i "s/DB_PORT=.*/DB_PORT=$DB_PORT/" .env
    sed -i "s/DB_USER=.*/DB_USER=$DB_USER/" .env
    sed -i "s/DB_PASSWORD=.*/DB_PASSWORD=$DB_PASSWORD/" .env
    sed -i "s/DB_NAME=.*/DB_NAME=$DB_NAME/" .env
    
    # Generate JWT secret
    JWT_SECRET=$(openssl rand -base64 32)
    sed -i "s/JWT_SECRET=.*/JWT_SECRET=$JWT_SECRET/" .env
    
    print_success "Environment file created"
fi

# Install dependencies
print_info "Installing Node.js dependencies..."
npm install
print_success "Dependencies installed"

# Create logs directory
mkdir -p logs
print_success "Logs directory created"

cd ..

# Setup Frontend
echo ""
print_info "Setting up Frontend (React.js)..."
cd frontend

# Copy environment file
if [ ! -f .env ]; then
    cat > .env << EOF
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
EOF
    print_success "Environment file created"
fi

# Install dependencies
print_info "Installing React dependencies..."
npm install
print_success "Dependencies installed"

cd ..

# Setup Laravel Admin Panel
echo ""
print_info "Setting up Admin Panel (Laravel)..."
cd backend-admin

# Copy environment file
if [ ! -f .env ]; then
    cp .env.example .env
    
    # Update database credentials
    sed -i "s/DB_HOST=.*/DB_HOST=$DB_HOST/" .env
    sed -i "s/DB_PORT=.*/DB_PORT=$DB_PORT/" .env
    sed -i "s/DB_DATABASE=.*/DB_DATABASE=${DB_NAME}_admin/" .env
    sed -i "s/DB_USERNAME=.*/DB_USERNAME=$DB_USER/" .env
    sed -i "s/DB_PASSWORD=.*/DB_PASSWORD=$DB_PASSWORD/" .env
    
    print_success "Environment file created"
fi

# Install Composer dependencies
print_info "Installing Composer dependencies..."
composer install --no-interaction --prefer-dist --optimize-autoloader
print_success "Composer dependencies installed"

# Generate application key
php artisan key:generate --no-interaction
print_success "Application key generated"

# Create admin database
mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p"$DB_PASSWORD" -e "CREATE DATABASE IF NOT EXISTS ${DB_NAME}_admin CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Run migrations
php artisan migrate --force
print_success "Migrations completed"

# Install npm dependencies
if [ -f package.json ]; then
    npm install
    npm run build
    print_success "Frontend assets built"
fi

cd ..

echo ""
echo "=================================================="
echo "  Installation Complete!"
echo "=================================================="
echo ""
print_success "School ERP System has been successfully installed"
echo ""
echo "Next steps:"
echo ""
echo "1. Start the Backend API:"
echo "   cd backend-api"
echo "   npm run dev"
echo ""
echo "2. Start the Frontend (new terminal):"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "3. Start the Laravel Admin (new terminal):"
echo "   cd backend-admin"
echo "   php artisan serve"
echo ""
echo "Access points:"
echo "  - Frontend:       http://localhost:3000"
echo "  - Backend API:    http://localhost:5000"
echo "  - Admin Panel:    http://localhost:8000"
echo ""
echo "Default credentials will be displayed after first run."
echo ""
echo "For detailed documentation, see README.md"
echo ""
print_success "Happy coding!"
