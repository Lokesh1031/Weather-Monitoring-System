Requirements
------------                                            ----> https://weathermonitoringsystem1.vercel.app
HTML
CSS
JAVA SCRIPT with API Integeration
for API Integeration use the WeatherAPI from ---- open Weathermap website for free API

Project work flow or Structure
------------------------------

1.User opens Weather Monitoring System

2.Web application loads

3.Enter city name

4.Example: Hyderabad

5.JavaScript fetch()

6.Sends request to OpenWeatherMap API

7.OpenWeatherMap API

8.JavaScript processes JSON responses

9.Extracts and formats the required information

10.Weather Dashboard

11.Displays live weather, air quality and forecasts



project folder structure
------------------------

WeatherMonitoringSystem/
│
├── index.html
├── index.css
├── 2148933766.jpg
├── calendar.png
├── cloud.png
├── cloudy.png
├── eye.png
├── flood.png
├── search.png
├── sun.png
├── time.png
└── wind (1).png



Architecture Diagram
--------------------
                  USER
                    |
                    v
             WEB BROWSER
                    |
                    v
          FRONTEND APPLICATION
             (HTML, CSS, JS)
                    |
          +---------+---------+
          |                   |
          v                   v
     User Interface      JavaScript Logic
          |                   |
          |                   v
          |             Fetch API Requests
          |                   |
          |                   v
          |          OPENWEATHERMAP API
          |                   |
          |          +--------+--------+
          |          |        |        |
          |          v        v        v
          |       Current  Forecast  Air Quality
          |       Weather   Data       Data
          |          |        |        |
          |          +--------+--------+
          |                   |
          |                   v
          |             JSON Response
          |                   |
          |                   v
          |          JavaScript Processing
          |                   |
          +-------------------+
                    |
                    v
           DISPLAY WEATHER DATA
                    |
          +---------+----------+
          |         |          |
          v         v          v
       Current   5-Day      Hourly
       Weather  Forecast   Forecast
          |
          v
     Weather Metrics
   (Humidity, Pressure,
    Visibility, Wind,
    Sunrise, Sunset, AQI)



Deployment Architecture
-----------------------
       DEVELOPER
           |
           v
      LOCAL PROJECT
           |
           v
         GITHUB
      (Source Code)
           |
           v
         VERCEL
      (Deployment)
           |
           v
     LIVE WEBSITE
           |
           v
      WEB BROWSER
           |
           v
   WEATHER MONITORING
         SYSTEM
           |
           v
   OPENWEATHERMAP API
