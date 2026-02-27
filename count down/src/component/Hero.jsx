import React, { useState } from "react";

function Hero() {
  const [value, setValue] = useState(0);

  return (
    <main className="h-screen flex justify-center items-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      
      <div className="backdrop-blur-lg bg-white/20 shadow-2xl border border-white/30 
      h-[420px] w-[500px] flex flex-col justify-center items-center gap-6 
      rounded-3xl transition-all duration-500 hover:scale-105">

        <h1 className="italic font-bold text-3xl text-white tracking-widest">
          COUNTER
        </h1>

        
        <div
          className={`text-8xl font-extrabold transition-all duration-300 ${
            value > 0
              ? "text-green-400"
              : value < 0
              ? "text-red-400"
              : "text-white"
          }`}
        >
          {value}
        </div>

        
        <div className="flex gap-5 text-white text-lg">

          <button
            className="px-6 py-2 rounded-lg bg-yellow-400 text-black font-semibold 
            hover:bg-yellow-500 active:scale-95 transition duration-200 shadow-lg"
            onClick={() => value > 0 && setValue(value - 1)}
          >
            Decrement
          </button>

          <button
            className="px-6 py-2 rounded-lg bg-red-600 font-semibold 
            hover:bg-red-700 active:scale-95 transition duration-200 shadow-lg"
            onClick={() => setValue(0)}
          >
            Reset
          </button>

          <button
            className="px-6 py-2 rounded-lg bg-green-600 font-semibold 
            hover:bg-green-700 active:scale-95 transition duration-200 shadow-lg"
            onClick={() => setValue(value + 1)}
          >
            Increment
          </button>

        </div>
      </div>
    </main>
  );
}

export default Hero;