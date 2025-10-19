# 🚀 Smart BI Suite Setup Guide

## Quick Start (Recommended)

### Option 1: Docker (Easiest)
```bash
# Clone the repository
git clone <your-repo-url>
cd smart-bi-suite

# Start with Docker
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the backend
python main.py
```

#### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start the frontend
npm run dev
```

## Default Login Credentials
- **Username**: admin
- **Password**: SecurePass2024!

## Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill processes on ports 3000 and 8000
   npx kill-port 3000
   npx kill-port 8000
   ```

2. **Module not found errors**
   ```bash
   # Frontend
   cd frontend && npm install
   
   # Backend
   cd backend && pip install -r requirements.txt
   ```

3. **CORS errors**
   - Ensure backend is running on port 8000
   - Check NEXT_PUBLIC_API_URL in .env.local

### Environment Variables

**Frontend (.env.local)**
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Backend (.env)**
```
SECRET_KEY=your-secret-key-here
CORS_ORIGINS=http://localhost:3000
```

## Development

### Adding New Features
1. Backend: Add endpoints in `main.py`
2. Frontend: Create components in `src/components/`
3. API calls: Update `src/lib/api.ts`

### Testing
```bash
# Frontend
npm run lint

# Backend
python -m pytest  # If tests are added
```

## Production Deployment

### Vercel (Frontend)
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically

### Railway/Heroku (Backend)
1. Create new app
2. Connect repository
3. Set environment variables
4. Deploy

## Support

If you encounter issues:
1. Check the logs in terminal
2. Verify all dependencies are installed
3. Ensure ports 3000 and 8000 are available
4. Check environment variables are set correctly