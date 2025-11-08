import React from 'react';

const MatchmakingScreen: React.FC = () => {
  return (
    <div className="relative flex h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-hidden font-display">
      <header className="flex shrink-0 items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
        <div className="flex size-12 shrink-0 items-center">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBno6NEESmJGxkujqGaMn8uGmBCVGI0jK0N9YeWqfOgjyjNDDLB7ympO8jlpTVIYVr32bRW1JlPv7wgYr1ZDy-TtzCxno_CiLZ18YpJ9upCWiEGZxa2EkwSwIMTl9TuEwBaLuXFxo8_HQ-URzdPwn-hOJb7a0TRv-LwYA8lQUyYR2NKtemYnbd0pQ0rkgQDSYTT6HJRfac2aFPdGqU1i-zEAcZUrF--xkvyWQ-WFOHhfrSiWHp8c2_wAYbLZ98fn0fl7_dcT9rGQ6mR")' }}></div>
        </div>
        <h1 className="text-dark-gray dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Vibe LinkUP</h1>
        <div className="flex w-12 items-center justify-end">
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 bg-transparent text-dark-gray dark:text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
            <span className="material-symbols-outlined">forum</span>
          </button>
        </div>
      </header>
      <main className="flex flex-1 flex-col justify-between p-4 pt-0">
        <div className="relative flex-1">
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
            <div className="absolute left-8 top-12 -rotate-12 transform opacity-0">
              <p className="text-3xl font-extrabold uppercase tracking-wider text-red-500/80 border-4 border-red-500/80 rounded-xl px-4 py-1">NOPE</p>
            </div>
            <div className="absolute right-8 top-12 rotate-12 transform opacity-0">
              <p className="text-3xl font-extrabold uppercase tracking-wider text-green-400/80 border-4 border-green-400/80 rounded-xl px-4 py-1">LIKE</p>
            </div>
          </div>
          <div className="bg-cover bg-center flex h-full w-full flex-col items-stretch justify-end rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.4)]" style={{ backgroundImage: 'linear-gradient(0deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0) 40%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCAJfoZ8PTCO_OBKrsPrxICL9RUtd2l1e2BdPOnEPyonc2roF9-_uVohrUFIQTePLV1y1pKoa5PiLazD4f0SVFSQ37Md4RojFCi2ytvPpxliZx3497bzxcRyzRvIutaJx6Qx5sLlRQvEMxdnyrpUuaw1aSZO6k75SiySHAfniv_3uE6ZQZGny7KxvR6T-jhawDdITu5PmXYCuUA2ll4wzNvV8i7j3XxWOdG1WGZazITjd9aMmnCllqI_k1WJgzDmiVPejHh3iERgADQ")' }}>
            <div className="flex w-full items-end justify-between gap-4 p-5">
              <div className="flex max-w-[440px] flex-1 flex-col gap-1">
                <p className="text-white tracking-light text-2xl font-bold leading-tight max-w-[440px]">Jessica, 24</p>
                <p className="text-white text-base font-medium leading-normal">Lover of live music and hiking.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 shrink-0">
          <div className="flex items-center justify-around gap-2 px-2">
            <button className="flex flex-col items-center justify-center rounded-full bg-white dark:bg-dark-gray/50 size-14 shadow-md text-medium-gray dark:text-gray-300">
              <span className="material-symbols-outlined">replay</span>
            </button>
            <button className="flex flex-col items-center justify-center rounded-full bg-white dark:bg-dark-gray/50 size-16 shadow-lg text-medium-gray dark:text-gray-300">
              <span className="material-symbols-outlined action-icon">close</span>
            </button>
            <button className="flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary to-cranberry size-20 shadow-lg text-white">
              <span className="material-symbols-outlined action-icon">star</span>
            </button>
            <button className="flex flex-col items-center justify-center rounded-full bg-primary size-16 shadow-lg text-white">
              <span className="material-symbols-outlined action-icon">favorite</span>
            </button>
            <button className="flex flex-col items-center justify-center rounded-full bg-white dark:bg-dark-gray/50 size-14 shadow-md text-purple-500">
              <span className="material-symbols-outlined">bolt</span>
            </button>
          </div>
        </div>
      </main>
      <nav className="flex shrink-0 gap-2 border-t border-gray-200 dark:border-white/10 bg-background-light dark:bg-background-dark px-4 pb-3 pt-2">
        <a className="flex flex-1 flex-col items-center justify-end gap-1 rounded-full text-primary" href="#">
          <div className="flex h-8 items-center justify-center"><span className="material-symbols-outlined fill">style</span></div>
          <p className="text-primary text-xs font-bold leading-normal tracking-[0.015em]">Discover</p>
        </a>
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-medium-gray dark:text-gray-400" href="#">
          <div className="flex h-8 items-center justify-center"><span className="material-symbols-outlined">favorite</span></div>
          <p className="text-medium-gray dark:text-gray-400 text-xs font-medium leading-normal tracking-[0.015em]">Likes</p>
        </a>
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-medium-gray dark:text-gray-400" href="#">
          <div className="flex h-8 items-center justify-center"><span className="material-symbols-outlined">duo</span></div>
          <p className="text-medium-gray dark:text-gray-400 text-xs font-medium leading-normal tracking-[0.015em]">Live</p>
        </a>
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-medium-gray dark:text-gray-400" href="#">
          <div className="flex h-8 items-center justify-center"><span className="material-symbols-outlined">forum</span></div>
          <p className="text-medium-gray dark:text-gray-400 text-xs font-medium leading-normal tracking-[0.015em]">Messages</p>
        </a>
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-medium-gray dark:text-gray-400" href="#">
          <div className="flex h-8 items-center justify-center"><span className="material-symbols-outlined">person</span></div>
          <p className="text-medium-gray dark:text-gray-400 text-xs font-medium leading-normal tracking-[0.015em]">Profile</p>
        </a>
      </nav>
    </div>
  );
};

export default MatchmakingScreen;