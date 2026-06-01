import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CurrentWeatherCard from "../components/CurrentWeatherCard";

const sampleWeather = {
  city: "Chennai",
  temp: 34,
  condition: "Partly Cloudy",
  humidity: 75,
  wind: 18,
  feelsLike: 38,
};

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <Navbar />
      <SearchBar />

      <CurrentWeatherCard
        weather={sampleWeather}
      />
    </div>
  );
};

export default Home;