import React from 'react';
import { Link } from 'react-router-dom';

const LoginScreen: React.FC = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col items-center group/design-root overflow-x-hidden p-4">
      <div className="flex flex-col w-full max-w-md mx-auto">
        <h1 className="text-dark-charcoal dark:text-white tracking-light text-[32px] font-bold leading-tight px-4 text-center pb-3 pt-12 sm:pt-20">Welcome Back!</h1>
        <div className="flex flex-col gap-4 mt-8">
          <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-dark-charcoal dark:text-gray-300 text-base font-medium leading-normal pb-2">Username or Email</p>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-dark-charcoal dark:text-white dark:bg-background-dark/50 focus:outline-0 focus:ring-0 border border-blush dark:border-gray-700 bg-white focus:border-rose-pink dark:focus:border-rose-pink h-14 placeholder:text-muted-gray p-[15px] text-base font-normal leading-normal" placeholder="Enter your username or email" value="" />
            </label>
          </div>
          <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-dark-charcoal dark:text-gray-300 text-base font-medium leading-normal pb-2">Password</p>
              <div className="flex w-full flex-1 items-stretch">
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-l-xl text-dark-charcoal dark:text-white dark:bg-background-dark/50 focus:outline-0 focus:ring-0 border border-blush dark:border-gray-700 bg-white focus:border-rose-pink dark:focus:border-rose-pink h-14 placeholder:text-muted-gray p-[15px] border-r-0 pr-2 text-base font-normal leading-normal" placeholder="Enter your password" type="password" value="" />
                <div className="text-muted-gray flex border border-blush dark:border-gray-700 bg-white dark:bg-background-dark/50 items-center justify-center pr-[15px] rounded-r-xl border-l-0">
                  <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>visibility</span>
                </div>
              </div>
            </label>
          </div>
          <div className="px-4 text-right">
            <p className="text-muted-gray dark:text-gray-400 text-sm font-normal leading-normal pb-3 pt-1 underline cursor-pointer">Forgot Password?</p>
          </div>
          <div className="flex px-4 py-3 mt-4">
            <Link to="/discover" className="gradient-button flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 flex-1 text-white text-lg font-bold leading-normal tracking-[0.015em] shadow-md hover:shadow-lg transition-shadow">
              <span className="truncate">Log In</span>
            </Link>
          </div>
        </div>
        <div className="flex items-center px-4 py-6">
          <hr className="flex-grow border-t border-blush dark:border-gray-700" />
          <span className="px-4 text-muted-gray dark:text-gray-400 text-sm">OR</span>
          <hr className="flex-grow border-t border-blush dark:border-gray-700" />
        </div>
        <div className="flex flex-col gap-4 px-4">
          <button className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-white dark:bg-background-dark/50 border border-blush dark:border-gray-700 text-dark-charcoal dark:text-white text-base font-medium leading-normal tracking-[0.015em] gap-3">
            <img alt="Google logo" className="h-6 w-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArZHLrqtd7pX6qld8aYgBE65sjIb_UR0XaK6UvpIyqtttbpI8W2TVHFTJlLir-4tqAXjjGTJTXty6COLvq0WCvNmwsWukIitFydayR5mmmZS1rH89kkDa90o4Fhxn3pOtGXN6Jwl0IzhoR8Twvxj8Wta06hZe6YrZvUvBJjH1-cpiWmyPAgC-HEthBGp0whm4N84MTmk15G5AMtEJwwrPKXmd--unKedT0veYlypxc-nkPV5bttz2u4njjqgHurdIlhGd48shcNHvj" />
            <span className="truncate">Continue with Google</span>
          </button>
          <button className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-white dark:bg-background-dark/50 border border-blush dark:border-gray-700 text-dark-charcoal dark:text-white text-base font-medium leading-normal tracking-[0.015em] gap-3">
            <img alt="Apple logo" className="h-6 w-6 dark:invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBD5AQbURMK93YL6o_s6ddSAN84gRKY1BHi800cVJX2pRseMUcovERbxVIQcXTUacxxbOnBlm-rv55OoGVnG6b78R9aZwNXueyP-Oio9rui76bLVL9bgq0Qpu__a0WdxDErIlMPRPKlvoOaLK-irvmMpvC2SnGtoGMuddnqA_i0esTVeUnRu6uWIeNrlWTbz4f-RcApi0OPxb2zWs4oVeKu5ffj8Z5e8rSbn2uBSHWz5ZjDITxYsV6hdy4Onq0eC2ni6trkoADUnFj" />
            <span className="truncate">Continue with Apple</span>
          </button>
          <button className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-white dark:bg-background-dark/50 border border-blush dark:border-gray-700 text-dark-charcoal dark:text-white text-base font-medium leading-normal tracking-[0.015em] gap-3">
            <img alt="Facebook logo" className="h-6 w-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrfsl5Th37IjWh1H58mITteAJ93lh-feQfM6NUqYolNYx8xxngLcY7BiLUU-Qb28hI__LJRFhw1jLaSvZ9wxPeM-ffZNYD68JVEFnYRGHpbyiwSqXjXfJVXMo__TWxxg77Isx3en7Gs-I-gBxZu02_fCdhd67PHOoIGkfyvlswrZ7ePKLUx2oFGe1TBuK_w0ydzSZrfVvMZRQShctyBKLsXBj2S5OD3uWbzUgxw7Ezi3FhkhSYBHj7SewjMyKMAE6Cg2ki6lKwSDtO" />
            <span className="truncate">Continue with Facebook</span>
          </button>
        </div>
        <div className="text-center mt-12 pb-8">
          <p className="text-muted-gray dark:text-gray-400 text-base">
            Don't have an account? <Link className="font-bold text-rose-pink" to="/register">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;