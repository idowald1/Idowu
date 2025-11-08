import React from 'react';
import { Link } from 'react-router-dom';

const WelcomeScreen: React.FC = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="absolute inset-0 z-0 gradient-bg opacity-20 dark:opacity-30"></div>
      <div className="relative z-10 flex flex-col items-center justify-between flex-grow w-full px-4 py-8">
        <div className="flex-grow"></div>
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 mb-6 rounded-xl flex items-center justify-center bg-primary/20 backdrop-blur-sm">
            <span className="material-symbols-outlined text-primary text-6xl">
              electric_bolt
            </span>
          </div>
          <h1 className="text-[#181013] dark:text-white tracking-tight text-4xl font-extrabold leading-tight">Vibe LinkUP</h1>
          <h2 className="text-[#181013] dark:text-gray-300 tracking-light text-[28px] font-bold leading-tight pt-5 pb-3">Connect Your Vibe</h2>
        </div>
        <div className="flex-grow"></div>
        <div className="w-full max-w-md">
          <div className="flex flex-1 gap-3 max-w-[480px] flex-col items-stretch py-3">
            <Link to="/register" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] w-full">
              <span className="truncate">Sign Up</span>
            </Link>
            <Link to="/login" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-5 bg-primary/20 text-primary dark:bg-white/10 dark:text-white text-base font-bold leading-normal tracking-[0.015em] w-full">
              <span className="truncate">Log In</span>
            </Link>
          </div>
          <p className="text-[#8d5e6b] dark:text-gray-400 text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center underline">Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;