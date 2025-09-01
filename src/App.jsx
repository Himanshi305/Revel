import Navbar from "./components/navbar";
import "./App.css";
import "./index.css";
import LatestUpdates from "./components/latest-updates";
import LoadingScreen from "./components/LoadingScreen";
function App() {
  return (
    <LoadingScreen>
      <div className="relative">
        <main className="app-container overflow-x-hidden scrollbar-hide h-screen w-full flex justify-center items-center relative">
          <video
            className="w-full h-screen object-cover scale-125 relative"
            autoPlay
            loop
            muted
          >
            <source src="https://res.cloudinary.com/dwuljx2zv/video/upload/v1753012973/Whatif_fnupjz.mp4" type="video/mp4" />
          </video>
          <div style={{ fontFamily: "Akira, sans-serif", fontSize: "" }}>
            <h1 className="absolute top-20 md:top-16 left-8 md:left-15 p-5 font-bold text-black text-4xl md:text-6xl">
              WHAT'S NEW
            </h1>
          </div>
          <LatestUpdates />
          <Navbar />
        </main>
      </div>
    </LoadingScreen>
  );
}

export default App;
//ussereeffect real time fecthing krta hai
//userstate data store krta hai jo fetch kya h
