#!/bin/bash

echo "🚀 School ERP - One-Click Demo Deployment"
echo "=========================================="
echo ""
echo "This script will help you create a live demo URL in minutes!"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "${YELLOW}⚠️  Git not initialized. Initializing...${NC}"
    git init
    git add .
    git commit -m "Initial commit: School ERP System"
    echo "${GREEN}✅ Git initialized${NC}"
fi

echo ""
echo "Choose your deployment platform:"
echo "================================"
echo ""
echo "1) ${GREEN}Railway + Vercel${NC} (RECOMMENDED - Easiest)"
echo "   ├─ Backend on Railway (with MySQL)"
echo "   └─ Frontend on Vercel"
echo ""
echo "2) ${BLUE}Render${NC} (All-in-one)"
echo "   └─ Both Backend & Frontend on Render"
echo ""
echo "3) ${YELLOW}Manual Setup${NC}"
echo "   └─ I'll give you step-by-step instructions"
echo ""
read -p "Enter your choice (1-3): " choice

case $choice in
    1)
        echo ""
        echo "${GREEN}🚂 Railway + Vercel Deployment${NC}"
        echo "=============================="
        echo ""
        
        # Check Railway CLI
        if ! command -v railway &> /dev/null; then
            echo "${YELLOW}📦 Installing Railway CLI...${NC}"
            npm install -g @railway/cli
        fi
        
        # Check Vercel CLI
        if ! command -v vercel &> /dev/null; then
            echo "${YELLOW}📦 Installing Vercel CLI...${NC}"
            npm install -g vercel
        fi
        
        echo ""
        echo "${BLUE}Step 1: Deploy Backend to Railway${NC}"
        echo "-----------------------------------"
        echo ""
        read -p "Have you created a Railway account? (y/n): " railway_account
        
        if [[ $railway_account != "y" ]]; then
            echo ""
            echo "Please:"
            echo "1. Go to https://railway.app"
            echo "2. Sign up (free)"
            echo "3. Come back here"
            echo ""
            read -p "Press Enter when ready..."
        fi
        
        echo ""
        echo "Logging into Railway..."
        railway login
        
        echo ""
        echo "Creating Railway project..."
        cd backend-api
        railway init
        
        echo ""
        echo "Adding MySQL database..."
        railway add mysql
        
        echo ""
        echo "Deploying backend..."
        railway up
        
        echo ""
        echo "${GREEN}✅ Backend deployed!${NC}"
        echo ""
        echo "Please copy your backend URL from Railway dashboard"
        read -p "Enter your Railway backend URL: " backend_url
        
        cd ..
        
        echo ""
        echo "${BLUE}Step 2: Deploy Frontend to Vercel${NC}"
        echo "-----------------------------------"
        echo ""
        
        cd frontend
        
        # Create .env for build
        echo "REACT_APP_API_URL=${backend_url}/api" > .env.production
        
        echo ""
        echo "Deploying to Vercel..."
        vercel --prod
        
        echo ""
        echo "${GREEN}🎉 DEPLOYMENT COMPLETE!${NC}"
        echo ""
        echo "Your demo URLs:"
        echo "Backend: ${backend_url}"
        echo "Frontend: Check output above ⬆️"
        echo ""
        echo "Next steps:"
        echo "1. Go to your Vercel dashboard"
        echo "2. Add environment variable: REACT_APP_API_URL = ${backend_url}/api"
        echo "3. Redeploy frontend"
        echo "4. Import database schema in Railway"
        echo ""
        ;;
        
    2)
        echo ""
        echo "${BLUE}🎨 Render Deployment${NC}"
        echo "===================="
        echo ""
        echo "To deploy to Render:"
        echo ""
        echo "1. Go to https://render.com"
        echo "2. Sign up (free)"
        echo "3. Click 'New Blueprint'"
        echo "4. Connect your GitHub repository"
        echo "5. Render will auto-detect and deploy!"
        echo ""
        echo "Your render.yaml file is already configured."
        echo ""
        read -p "Press Enter to open Render in browser..."
        open https://render.com 2>/dev/null || xdg-open https://render.com 2>/dev/null || echo "Visit: https://render.com"
        ;;
        
    3)
        echo ""
        echo "${YELLOW}📖 Manual Setup Instructions${NC}"
        echo "============================"
        echo ""
        echo "Please read: DEMO-DEPLOYMENT-GUIDE.md"
        echo ""
        echo "Quick commands:"
        echo ""
        echo "For Railway:"
        echo "  railway login"
        echo "  cd backend-api && railway init"
        echo "  railway add mysql"
        echo "  railway up"
        echo ""
        echo "For Vercel:"
        echo "  cd frontend"
        echo "  vercel --prod"
        echo ""
        ;;
        
    *)
        echo "${YELLOW}Invalid choice. Please run script again.${NC}"
        exit 1
        ;;
esac

echo ""
echo "${GREEN}✨ Script completed!${NC}"
echo ""
echo "📚 Need help? Check:"
echo "   - DEMO-DEPLOYMENT-GUIDE.md (detailed guide)"
echo "   - README.md (setup instructions)"
echo ""
echo "🎉 Happy deploying!"
