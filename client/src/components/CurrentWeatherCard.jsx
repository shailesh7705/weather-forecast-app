import { motion } from "framer-motion";
import { WiDaySunny } from "react-icons/wi";

const CurrentWeatherCard = ({ weather }) => {
  if (!weather) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="
        mt-8
        bg-white/10
        backdrop-blur-xl
        rounded-3xl
        p-8
        shadow-2xl
        border border-white/10
      "
    >
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-white text-3xl font-bold">
            {weather.city}
          </h2>

          <p className="text-gray-300 mt-2">
            {weather.condition}
          </p>
        </div>

        <WiDaySunny
          className="text-yellow-400"
          size={90}
        />
      </div>

      <h1 className="text-white text-7xl font-bold mt-8">
        {weather.temp}°
      </h1>

      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="bg-white/10 rounded-xl p-4">
          <p className="text-gray-400">Humidity</p>
          <p className="text-white font-semibold">
            {weather.humidity}%
          </p>
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <p className="text-gray-400">Wind</p>
          <p className="text-white font-semibold">
            {weather.wind} km/h
          </p>
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <p className="text-gray-400">Feels Like</p>
          <p className="text-white font-semibold">
            {weather.feelsLike}°
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default CurrentWeatherCard;