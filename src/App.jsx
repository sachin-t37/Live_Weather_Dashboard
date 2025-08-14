import { useState } from 'react';
import Navbar from './components/Navbar';
import CityAndTime from './components/CityAndTime';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [cityName, setCityName] = useState('');
  const [lat, setLat] = useState(null);
  const [long, setLong] = useState(null);

  const handleCitySearch = (city) => {
    setCityName(city);
    setLat(null);
    setLong(null);
  };

  const handleLocationFetch = (latitude, longitude) => {
    setLat(latitude);
    setLong(longitude);
    setCityName('');
  };

  return (
    <div className="container mx-auto px-4">
      {/* <ToastContainer /> */}
      <div className="w-full">
        <Navbar onCitySearch={handleCitySearch} onLocationFetch={handleLocationFetch} />
      </div>
      <div>
        <CityAndTime
          cityName={cityName}
          lat={lat}
          long={long}
          setLat={setLat}
          setLong={setLong}
        />
      </div>
    </div>
  );
};

export default App;
