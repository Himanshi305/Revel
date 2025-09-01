import Navbar from "../components/navbar";
import Swipper from "../components/swipper";
import LoadingScreen from "../components/LoadingScreen";

function Phases() {
  return (
    <LoadingScreen>
      <>
        <div className="bg-black w-screen min-h-screen h-full overflow-hidden relative">
          <video
            src="https://res.cloudinary.com/dwuljx2zv/video/upload/v1753012932/moon_o3jhqk.mp4"
            autoPlay
            loop
            muted
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <Swipper/>
        </div>
        <Navbar />
      </>
    </LoadingScreen>
  );
}

export default Phases;