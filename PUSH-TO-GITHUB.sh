#!/bin/bash

echo "🚀 School ERP System - GitHub Push Script"
echo "=========================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install git first."
    exit 1
fi

echo "📋 Pre-flight checks..."
echo ""

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git repository already initialized"
fi

# Create .gitignore if it doesn't exist
if [ ! -f ".gitignore" ]; then
    echo "⚠️  .gitignore not found. Please create it first!"
    exit 1
else
    echo "✅ .gitignore found"
fi

# Check for .env files in staging
if git ls-files | grep -q "\.env$"; then
    echo "❌ WARNING: .env files found in staging area!"
    echo "   Please remove them before pushing."
    exit 1
else
    echo "✅ No .env files in staging"
fi

echo ""
echo "📊 Repository status:"
git status --short

echo ""
read -p "🤔 Do you want to add all files? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "📦 Adding all files..."
    git add .
    echo "✅ Files added"
fi

echo ""
echo "📝 Creating commit..."
read -p "Enter commit message (or press Enter for default): " commit_message

if [ -z "$commit_message" ]; then
    commit_message="Initial commit: Complete School ERP System

- Complete MySQL database schema (60+ tables)
- Backend API with Node.js, Express, Sequelize
- React frontend with Material-UI
- Complete admission module (end-to-end)
- Email system (6 templates)
- SMS system (12 templates)
- Authentication with JWT
- File upload with AWS S3
- Payment integration with Razorpay
- Comprehensive documentation (200+ pages)
- All 7 user roles implemented
- Production-ready code"
fi

git commit -m "$commit_message"

if [ $? -eq 0 ]; then
    echo "✅ Commit created successfully"
else
    echo "❌ Commit failed"
    exit 1
fi

echo ""
echo "🌐 GitHub repository setup"
echo ""
read -p "Enter your GitHub username: " github_username
read -p "Enter repository name (default: school-erp-system): " repo_name

if [ -z "$repo_name" ]; then
    repo_name="school-erp-system"
fi

# Check if remote already exists
if git remote | grep -q "origin"; then
    echo "⚠️  Remote 'origin' already exists"
    read -p "Do you want to update it? (y/n): " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git remote remove origin
        git remote add origin "https://github.com/${github_username}/${repo_name}.git"
        echo "✅ Remote updated"
    fi
else
    git remote add origin "https://github.com/${github_username}/${repo_name}.git"
    echo "✅ Remote added"
fi

echo ""
echo "🌿 Setting up main branch..."
git branch -M main

echo ""
echo "📤 Ready to push to GitHub!"
echo ""
echo "Repository URL: https://github.com/${github_username}/${repo_name}"
echo ""
read -p "Push to GitHub now? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "📤 Pushing to GitHub..."
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "🎉 Successfully pushed to GitHub!"
        echo ""
        echo "🌟 Your repository is now at:"
        echo "   https://github.com/${github_username}/${repo_name}"
        echo ""
        echo "📋 Next steps:"
        echo "   1. Go to your GitHub repository"
        echo "   2. Add topics for better discoverability"
        echo "   3. Set up branch protection"
        echo "   4. Star your own repository!"
        echo "   5. Share with the world 🚀"
    else
        echo "❌ Push failed"
        echo ""
        echo "💡 Possible reasons:"
        echo "   - Repository doesn't exist on GitHub"
        echo "   - Authentication failed"
        echo "   - Network issues"
        echo ""
        echo "📖 Manual steps:"
        echo "   1. Create repository on GitHub: https://github.com/new"
        echo "   2. Run: git push -u origin main"
    fi
else
    echo ""
    echo "⏸️  Push cancelled. When ready, run:"
    echo "   git push -u origin main"
fi

echo ""
echo "✨ Script completed!"
