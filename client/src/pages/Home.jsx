import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CurrentWeatherCard from "../components/CurrentWeatherCard";
import Loader from "../components/Loader";

import { getWeather } from "../services/weatherService";

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserWeather();
  }, []);

  const getUserWeather = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          const data = await getWeather(lat, lon);

          setWeather({
            city: "Current Location",
            temp: data.current.temperature_2m,
            humidity:
              data.current.relative_humidity_2m,
            wind:
              data.current.wind_speed_10m,
            feelsLike:
              data.current.temperature_2m,
            condition: "Live Weather",
          });

          setLoading(false);
        } catch (err) {
          console.log(err);
          setLoading(false);
        }
      },
      (error) => {
        console.log(error);
        setLoading(false);
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <Navbar />
      <SearchBar />

      {loading ? (
        <Loader />
      ) : (
        <CurrentWeatherCard
          weather={weather}
        />
      )}
    </div>
  );
};

export default Home;