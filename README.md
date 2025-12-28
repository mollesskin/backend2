Weather & News Application

A full-stack web application that displays real-time weather data and relevant news for any city worldwide. Built with Node.js, Express, and modern web technologies.

 Live Demo
[Add your deployment link here if you deploy to Heroku/Render/Vercel]
Features

Weather Information
- Real-time temperature, humidity, and wind speed
- "Feels like" temperature
- Sunrise and sunset times
- 3-hour rain forecast
- Country and coordinates display

News Integration
- Latest news related to the searched city
- News source and publication date
- Direct links to full articles
- Fallback news when API is unavailable

User Experience
- Responsive design for all devices
- Intuitive search interface
- Real-time data updates
- Error handling and user feedback
- Modern, clean UI with gradients

Technologies Used

Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Axios** - HTTP client for API calls
- **dotenv** - Environment variable management
Frontend
- **HTML5** - Markup structure
- **CSS3** - Styling with modern features (Flexbox, Grid, gradients)
- **Vanilla JavaScript** - No frameworks for simplicity

APIs
- **OpenWeather API** - Weather data
- **News API** (with fallback) - News articles

Project Structure
server.js # Main server file
├── package.json # Dependencies and scripts
├── .env.example # Environment variables template
├── .gitignore # Git ignore rules
├── README.md # This file
└── public/ # Frontend files
├── index.html # Main HTML file
└── style.css # Stylesheet

