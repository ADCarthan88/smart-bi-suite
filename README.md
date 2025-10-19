# 🚀 Smart BI Suite - Next-Gen Analytics Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.1.0-black)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115.6-009688)](https://fastapi.tiangolo.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0.0-61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.14-38B2AC)](https://tailwindcss.com/)

A modern, enterprise-grade Business Intelligence platform built with cutting-edge technologies. Features real-time analytics, interactive dashboards, and secure authentication.

## ✨ Features

- 🎨 **Modern UI/UX** - Glass morphism design with vivid colors and smooth animations
- 📊 **Real-time Analytics** - Live data updates with WebSocket connections
- 🔐 **Enterprise Security** - JWT authentication, rate limiting, and security headers
- 📱 **Responsive Design** - Fully scalable across all devices
- ⚡ **High Performance** - Built with Next.js 15 and FastAPI
- 🎭 **Interactive Components** - Framer Motion animations and micro-interactions

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with Turbopack
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Zustand** - Lightweight state management
- **Recharts** - Composable charting library

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation using Python type hints
- **Argon2** - Secure password hashing
- **JWT** - JSON Web Token authentication
- **WebSockets** - Real-time communication
- **SQLAlchemy** - SQL toolkit and ORM

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.11+
- Docker (optional)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/smart-bi-suite.git
cd smart-bi-suite
```

2. **Backend Setup**
```bash
cd backend
pip install -r requirements.txt
python main.py
```

3. **Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```

4. **Docker Setup (Alternative)**
```bash
docker-compose up --build
```

### Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## 📁 Project Structure

```
smart-bi-suite/
├── backend/                 # FastAPI backend
│   ├── main.py             # Main application
│   ├── auth.py             # Authentication logic
│   ├── security.py         # Security middleware
│   └── requirements.txt    # Python dependencies
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/           # App router pages
│   │   ├── components/    # Reusable components
│   │   └── lib/          # Utilities and hooks
│   ├── package.json      # Node dependencies
│   └── tailwind.config.js # Tailwind configuration
├── docker-compose.yml     # Docker orchestration
└── README.md             # Project documentation
```

## 🔐 Authentication

Default credentials for testing:
- **Username**: admin
- **Password**: SecurePass2024!

## 🎯 Key Features Showcase

### Real-time Dashboard
- Live metrics with animated counters
- Interactive charts with hover effects
- Glass morphism design elements
- Responsive grid layout

### Security Features
- JWT token authentication
- Rate limiting (100 requests/minute)
- Security headers (XSS, CSRF protection)
- Argon2 password hashing
- Input validation and sanitization

### Modern UI Components
- Interactive buttons with ripple effects
- Animated metrics with spring physics
- Glass cards with backdrop blur
- Smooth page transitions

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Bundle Size**: Optimized with tree shaking
- **Load Time**: < 2s initial page load
- **Real-time Updates**: WebSocket connections

## 🔧 Development

### Available Scripts

**Frontend:**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

**Backend:**
```bash
python main.py       # Start development server
uvicorn main:app --reload  # Alternative start command
```

## 🚀 Deployment

### Vercel (Frontend)
```bash
npm run build
# Deploy to Vercel
```

### Railway/Heroku (Backend)
```bash
# Configure environment variables
# Deploy using platform-specific commands
```

### Docker Production
```bash
docker-compose -f docker-compose.prod.yml up
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by enterprise BI platforms
- Designed for scalability and performance

## 📞 Contact

- **GitHub**: [@yourusername](https://github.com/yourusername)
- **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- **Email**: your.email@example.com

---

⭐ **Star this repository if you find it helpful!**