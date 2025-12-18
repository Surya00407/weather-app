
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [city, SetCity] = useState("delhi");
  const [weather, setWeather] = useState(null);

  const currentDate = new Date();
  const months = ["Jan","Feb","Mar","Apr","May","June","July","Aug","Sep","Oct","Nov","Dec"];
  const formattedDate = `${months[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;

  const API_KEY = "13c3f13e524119616cc6264916e37e19";

  const fetchWeatherData = async () => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      console.log(data);
      setWeather(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const handle = (e) => SetCity(e.target.value);

  const submit = (e) => {
    e.preventDefault();
    fetchWeatherData();
  };

    const getWeatherIconUrl = (main) => {
    switch (main) {
      case "Clouds":
        return "/thunder.png"; 
      case "Clear":
        return "/rain_with_cloud.png"; 
      case "Smoke":
        return "/Tornado.png"; 
      case "Haze":  
        return "/sun.png"; 
      default:
        return null;
    }
  };
  return (
    <div className="App">
      <div className="container">

        {weather ? (
          <>
            <h1 className="container_date">{formattedDate}</h1>

            <div className="weather_data">
              <h2 className="container_city">{weather.name}</h2>

              <img className="container_img" src={getWeatherIconUrl(weather.weather[0].main)} width="180" />

              <h2 className="container_degree">{weather.main.temp}°C</h2>
              <h2 className="container_per">{weather.weather[0].main}</h2>

              <form className="form" onSubmit={submit}>
                <input
                  type="text"
                  className="input"
                  placeholder="Enter your city"
                  onChange={handle}
                />
                <button type="submit">Get</button>
              </form>
            </div>
          </>
        ) : (
          <h2 style={{ color: "white", textAlign: "center" }}>Loading...</h2>
        )}

      </div>
    </div>
  );
}

export default App;
