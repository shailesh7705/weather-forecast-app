import { WiDayCloudy } from "react-icons/wi";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center mb-8">
      <div className="flex items-center gap-2">
        <WiDayCloudy size={40} className="text-yellow-400" />

        <h1 className="text-white text-2xl font-bold">
          SkyCast
        </h1>
      </div>

      <button className="bg-white/10 backdrop-blur-lg px-4 py-2 rounded-xl text-white">
        Dark Mode
      </button>
    </nav>
  );
};

export default Navbar;