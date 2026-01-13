#!/bin/bash

echo "Creating complete School ERP structure..."

# Backend API directories
mkdir -p backend-api/{models,controllers,routes,middleware,utils,config,tests,logs}
mkdir -p backend-api/uploads/{applications,students,teachers,assignments,library}

# Frontend directories  
mkdir -p frontend/src/{components,pages,services,store,utils,assets,hooks,contexts}
mkdir -p frontend/src/components/{common,forms,layout,dashboard}
mkdir -p frontend/src/pages/{auth,student,teacher,parent,admin,public}
mkdir -p frontend/public/{images,documents}

# Laravel Admin directories
mkdir -p backend-admin/app/{Models,Http/Controllers,Filament}
mkdir -p backend-admin/{database/migrations,database/seeders,routes,resources/views}
mkdir -p backend-admin/storage/{logs,app,framework}

# Database directories
mkdir -p database/{migrations,seeds,backups}

# Documentation directories
mkdir -p docs/{api,user-guides,technical,images}

# Deployment directories
mkdir -p deployment/{docker,nginx,scripts}

# Tests directories
mkdir -p tests/{unit,integration,e2e}

echo "✓ Directory structure created successfully!"
