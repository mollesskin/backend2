const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/api/weather", async (req, res) => {
  const city = req.query.city || "London";
  try {
    
    const weatherResponse = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          units: "metric",
          appid: process.env.OPENWEATHER_API_KEY,
        },
      }
    );
    const weatherData = weatherResponse.data;

   
    let newsData = [];
    try {
     
      const newsResponse = await axios.get(
        "https://newsapi.org/v2/everything",
        {
          params: {
            q: city, 
            apiKey: process.env.NEWS_API_KEY, 
            pageSize: 3, 
            language: "en",
            sortBy: "publishedAt"
          }
        }
      );
      newsData = newsResponse.data.articles.slice(0, 3).map(article => ({
        title: article.title,
        description: article.description || "No description available",
        url: article.url,
        source: article.source.name,
        publishedAt: article.publishedAt
      }));
    } catch (newsErr) {
      console.log("News API error:", newsErr.message);
      
      try {
        
        newsData = [
          {
            title: "Weather in " + city,
            description: "Check out the latest weather updates for this region.",
            url: "#",
            source: "Weather App",
            publishedAt: new Date().toISOString()
          }
        ];
      } catch (fallbackErr) {
        console.log("Fallback news error:", fallbackErr.message);
        newsData = [];
      }
    }

   
    const formatTime = (timestamp, timezone) => {
      const date = new Date((timestamp + timezone) * 1000);
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        timeZone: 'UTC'
      });
    };

    res.json({
      
      weather: {
        temperature: weatherData.main.temp,
        feels_like: weatherData.main.feels_like,
        description: weatherData.weather[0].description,
        coordinates: weatherData.coord,
        wind_speed: weatherData.wind.speed,
        country: weatherData.sys.country,
        rain_3h: weatherData.rain ? weatherData.rain["3h"] || 0 : 0,
        humidity: weatherData.main.humidity,
        pressure: weatherData.main.pressure,
        sunrise: weatherData.sys.sunrise,
        sunset: weatherData.sys.sunset,
        sunrise_formatted: formatTime(weatherData.sys.sunrise, weatherData.timezone),
        sunset_formatted: formatTime(weatherData.sys.sunset, weatherData.timezone),
        city_name: weatherData.name,
        timezone: weatherData.timezone
      },
      
      
      news: newsData,
      
     
      api_info: {
        weather_source: "OpenWeather API",
        news_source: newsData.length > 0 ? "News API" : "Fallback Data",
        timestamp: new Date().toISOString()
      }
    });

  } catch (err) {
    console.log("error", err.message);
    res.status(500).json({ 
      error: "no city",
      details: err.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`server is running: http://localhost:${PORT}`);
});