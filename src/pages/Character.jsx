import React from "react";
import Navbar from "../components/navbar";
import CharacterCard from "../components/charactercard";
import { characters } from "../data/char_data";
import LoadingScreen from "../components/LoadingScreen";

function Character() {
  return (
    <LoadingScreen>
      <div className="relative scrollbar-hide overflow-x-hidden min-h-screen">
        {/* Background Video */}
        <div className="fixed inset-0 w-screen h-screen -z-10">
          <video
            className="w-full h-full object-cover"
            src="https://res.cloudinary.com/dwuljx2zv/video/upload/v1753012316/character_cpnl7z.mp4"
            autoPlay
            loop
            muted
          />
        </div>

        {/* Grid of Characters */}
        <div className="w-full max-w-7xl mx-auto pt-8 pb-32 px-2 sm:px-4 grid grid-cols-4 gap-4 sm:gap-6">
          {characters.map((char) => (
            <div key={char.name} className="flex justify-center">
              <CharacterCard character={char} />
            </div>
          ))}
        </div>
        <Navbar />
      </div>
    </LoadingScreen>
  );
}

export default Character;
