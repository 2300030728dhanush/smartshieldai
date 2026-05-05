<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/shield-check.svg" width="80" alt="SmartShield Logo">
  <h1>🛡️ SmartShield AI</h1>
  <h3>The Ultimate Gig Worker Protection & Parametric Insurance Platform</h3>
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
  [![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
  [![Flask](https://img.shields.io/badge/Flask-AI_Engine-000000?logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
</div>

<br/>

> A full-stack, AI-powered platform designed to protect gig workers (delivery partners, drivers) from sudden income loss due to extreme real-world disruptions like severe weather, hazardous AQI, and local disasters.

## ✨ Core Features
- 🗺️ **Live Disruption Radar:** Dynamic, animated map interface showing real-time AI demand zones and active hazards.
- 💸 **Parametric Insurance Automation:** Secure infrastructure that automatically maps out lost working hours during local hazard warnings, instantly triggering earnings payouts.
- 🧠 **AI Routing Engine:** A Python intelligence layer that processes location data to navigate drivers to active "Safe Zones".
- 📱 **Premium Dashboard Interface:** Fully glassmorphism-styled UI with responsive layout, custom `lucide-react` icons, micro-animations, and live updating components.

## 🏗️ Architecture

This repository operates on a modern microservice-like structure containing 3 major pillars:
1. `/frontend` – **React + Vite** (Vanilla CSS built with premium glassmorphism tokens).
2. `/backend` – **Node.js + Express** (RESTful architecture, handling Auth, Wallet, and Health endpoints).
3. `/ai_service` – **Python + Flask** (Machine Learning inference and AI predictive routing logic).

---

## 🚀 Quick Start Guide

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [Python 3.x](https://www.python.org/) installed before proceeding.

### 1. Boot up the Node Backend (Port 5000)
```bash
cd backend
npm install
npm run start
```

### 2. Boot up the AI ML Service (Port 8000)
```bash
cd ai_service
pip install -r requirements.txt
python app.py
```

### 3. Launch the Frontend Application (Port 5173)
```bash
cd frontend
npm install
npm run dev
```
> Navigate to `http://localhost:5173` in your browser. Use `demo@smartshield.ai` and password `demo` to access the full platform!

---

## 🤝 Contributing
Contributions, issues, and feature requests are highly welcome!
1. Fork this repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License
Distributed under the **MIT License**. See `LICENSE` for more information.
