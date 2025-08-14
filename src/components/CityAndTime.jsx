import sunny from '../assets/sun.png';
import Clock from './Clock';
import sunrise from '../assets/sunrise.png';
import sunset from '../assets/sunset.png';
import humidity from '../assets/humidity.png';
import pressure from '../assets/pressure.png';
import Wind from '../assets/wind.png';
import uv from '../assets/uv.png';
import Forecast from './Forecast';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

const CityAndTime = ({ cityName, lat, long, setLat, setLong }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [uvIndex, setUvIndex] = useState(null);

  const fetchData = async (latitude, longitude) => {
    try {
      const encodedCity = encodeURIComponent(cityName);
      let url;

      if (cityName) {
        url = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=metric&appid=18376848855de4d7bb21e2948c7ae2a1`;
      } else if (latitude !== null && longitude !== null) {
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=18376848855de4d7bb21e2948c7ae2a1`;
      } else {
        toast.error("Missing city name or coordinates");
        return;
      }

      const currentWeather = await axios.get(url);
      setWeatherData(currentWeather.data);

      const { coord } = currentWeather.data;

      if (coord?.lat && coord?.lon) {
        setLat(coord.lat);
        setLong(coord.lon);
      }

      const forecastUrl = cityName
        ? `https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&units=metric&appid=18376848855de4d7bb21e2948c7ae2a1`
        : `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=18376848855de4d7bb21e2948c7ae2a1`;

      const forecast = await axios.get(forecastUrl);
      setForecastData(forecast.data);

      const uvUrl = `https://api.openweathermap.org/data/2.5/onecall?lat=${coord.lat}&lon=${coord.lon}&exclude=minutely,hourly,daily&appid=18376848855de4d7bb21e2948c7ae2a1`;
      const uvResponse = await axios.get(uvUrl);
      setUvIndex(uvResponse.data.current?.uvi ?? "N/A");
    } catch (err) {
      console.error("Fetch Error:", err);
      toast.error("Failed to fetch weather data.");
    }
  };

  useEffect(() => {
    if (!cityName && (lat === null || long === null)) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setLat(latitude);
          setLong(longitude);
          fetchData(latitude, longitude);
        },
        (error) => {
          console.log("Geolocation Error:", error);
          toast.error("Location access denied. Please enter a city name manually.");
        }
      );
    } else if (cityName || (lat !== null && long !== null)) {
      fetchData(lat, long);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityName]);

  if (!weatherData || !forecastData) {
    return (
      <div className='flex items-center justify-center text-white text-2xl md:text-6xl'>
        Loading...
      </div>
    );
  }

  const { main, weather, sys, wind } = weatherData;
  const { list } = forecastData;
  const weatherIconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <>
      <div className="flex flex-col xl:flex-row gap-4">
        {/* left section */}
        <div className="w-full xl:w-1/3 h-auto md:h-72 bg-[#050e1fde] shadow-2xl shadow-black rounded-lg text-white flex flex-col justify-between items-center p-4">
          <h1 className="text-2xl md:text-3xl font-bold">{cityName || weatherData.name}</h1>
          <img src={weatherIconUrl} alt="weather icon" className='w-24 select-none' />
          <Clock />
        </div>

        {/* right section */}
        <div className='flex-grow h-auto md:h-72 bg-[#050e1fde] shadow-2xl rounded-lg text-white p-4 flex flex-col justify-around md:flex-row items-center md:items-stretch gap-4'>
          {/* Temperature */}
          <div className='flex flex-col items-center justify-between gap-4'>
            <h1 className='text-5xl md:text-7xl font-bold'>{main.temp}&#8451;</h1>
            <p className='text-center'>
              Feels like: <span className='text-lg md:text-xl ml-2 font-bold'>{main.feels_like}&#8451;</span>
            </p>
            <div className='flex xl:flex-col md:flex-row items-center gap-4'>
              <div className='flex items-center gap-2'>
                <img src={sunrise} alt='sunrise' className='h-8 md:h-10 select-none' />
                <div className='text-center'>
                  <h3>Sunrise</h3>
                  <p>{new Date(sys.sunrise * 1000).toLocaleTimeString()}</p>
                </div>
              </div>
              <div className='flex items-center gap-2'>
                <img src={sunset} alt='sunset' className='h-8 md:h-10 select-none' />
                <div className='text-center'>
                  <h3>Sunset</h3>
                  <p>{new Date(sys.sunset * 1000).toLocaleTimeString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Icon and description */}
          <div className='flex flex-col justify-center items-center'>
            <img src={sunny} alt='sun' className='w-36 h-36 md:w-52 md:h-52 select-none' />
            <p className='font-bold text-xl md:text-3xl capitalize'>{weather[0].description}</p>
          </div>

          {/* Extra Info */}
          <div className='md:grid md:grid-cols-2 flex flex-row justify-between gap-4'>
            <div className='flex flex-col items-center gap-2'>
              <img src={humidity} alt='humidity' className='h-8 md:h-10 select-none' />
              <p>{main.humidity}%</p>
              <h6>Humidity</h6>
            </div>
            <div className='flex flex-col items-center gap-2'>
              <img src={Wind} alt='WindSpeed' className='h-8 md:h-10 select-none' />
              <p>{wind.speed} km/hr</p>
              <h6>Wind Speed</h6>
            </div>
            <div className='flex flex-col items-center gap-2'>
              <img src={pressure} alt='Pressure' className='h-8 md:h-10 select-none' />
              <p>{main.pressure} hPa</p>
              <h6>Pressure</h6>
            </div>
            <div className='flex flex-col items-center gap-2'>
              <img src={uv} alt='UV' className='h-8 md:h-10 select-none' />
              <p>{uvIndex}</p>
              <h6>UV Index</h6>
            </div>
          </div>
        </div>
      </div>

      <Forecast forecast={list} />
    </>
  );
};

export default CityAndTime;
