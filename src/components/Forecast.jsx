import React from 'react';

const Forecast = ({ forecast }) => {
  if (!forecast || !Array.isArray(forecast)) {
    return <p className="text-white">No forecast data available</p>;
  }

  const dailyForecast = forecast.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString();
    if (!acc.find(f => f.date === date)) {
      acc.push({
        temperature: `${item.main.temp}`,
        day: new Date(item.dt * 1000).toLocaleDateString("en-EN", { weekday: 'short' }),
        date: date,
        icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
      });
    }
    return acc;
  }, []).slice(0, 5);

  const hourlycast = forecast.slice(0, 5).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
    degree: `${item.main.temp}`,
    windSpeed: `${item.wind.speed}`,
  }));

  return (
    <div className="flex flex-col lg:flex-row">
      <div className="xl:w-96 w-full h-auto px-4 py-4 bg-[#050e1fde] shadow-2xl shadow-black m-4 mt-10 rounded-lg text-white">
        <h2 className='flex items-center justify-center font-bold text-2xl'>5 Days Forecast:</h2>
        {dailyForecast.map((cast, index) => (
          <div key={index} className="flex flex-row justify-between items-center p-2">
            <img src={cast.icon} alt="icon" className='select-none w-16 h-16' />
            <p className="font-bold items-center">{cast.temperature}°C</p>
            <p className="font-bold">{cast.day}, {cast.date}</p>
          </div>
        ))}
      </div>

      <div className='flex-grow h-auto px-4 py-4 bg-[#050e1fde] shadow-2xl m-4 mt-10 rounded-lg text-white hidden lg:block'>
        <h1 className='text-2xl font-bold mb-4 flex items-center justify-center'>Hourly Forecast</h1>
        <div className='flex justify-around items-center gap-4 mt-14 flex-wrap'>
          {hourlycast.map((hour, index) => (
            <div key={index} className='flex flex-col items-center gap-3 bg-[#1c2938] rounded-lg p-4 w-28 text-center shadow-md'>
              <p className='text-sm font-medium'>{hour.time}</p>
              <img src={hour.icon} alt='hourlyforecastIcon' className='w-16 h-16 select-none' />
              <p className='text-sm font-medium'>{hour.windSpeed} Km/hr</p>
              <p className='text-sm font-medium'>{hour.degree}°C</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forecast;
