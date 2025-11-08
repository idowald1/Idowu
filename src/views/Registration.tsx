import React from 'react';
import { Link } from 'react-router-dom';

const RegistrationScreen: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      <div className="flex items-center p-4 pb-2 justify-between">
        <Link to="/" className="text-text-light-primary dark:text-text-dark-primary flex size-12 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </Link>
      </div>
      <h1 className="text-text-light-primary dark:text-text-dark-primary tracking-tight text-[32px] font-bold leading-tight px-4 text-left pb-3 pt-6">Join the Vibe</h1>
      <div className="flex flex-col gap-y-2 px-4">
        <div className="flex max-w-full flex-wrap items-end gap-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-text-light-primary dark:text-text-dark-primary text-base font-medium leading-normal pb-2">Email</p>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light-primary dark:text-text-dark-primary focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-component-light dark:bg-component-dark h-14 placeholder:text-text-light-secondary dark:placeholder:text-text-dark-secondary p-[15px] text-base font-normal leading-normal" placeholder="Enter your email" value="" />
          </label>
        </div>
        <div className="flex max-w-full flex-wrap items-end gap-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-text-light-primary dark:text-text-dark-primary text-base font-medium leading-normal pb-2">Username</p>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light-primary dark:text-text-dark-primary focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-component-light dark:bg-component-dark h-14 placeholder:text-text-light-secondary dark:placeholder:text-text-dark-secondary p-[15px] text-base font-normal leading-normal" placeholder="Choose a username" value="" />
          </label>
        </div>
        <div className="flex max-w-full flex-wrap items-end gap-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-text-light-primary dark:text-text-dark-primary text-base font-medium leading-normal pb-2">Password</p>
            <div className="flex w-full flex-1 items-stretch">
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg text-text-light-primary dark:text-text-dark-primary focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-component-light dark:bg-component-dark h-14 placeholder:text-text-light-secondary dark:placeholder:text-text-dark-secondary p-[15px] border-r-0 pr-2 text-base font-normal leading-normal" placeholder="Enter your password" type="password" value="" />
              <div className="text-text-light-secondary dark:text-text-dark-secondary flex border border-border-light dark:border-border-dark bg-component-light dark:bg-component-dark items-center justify-center pr-[15px] rounded-r-lg border-l-0">
                <span className="material-symbols-outlined text-2xl">visibility_off</span>
              </div>
            </div>
          </label>
        </div>
      </div>
      <div className="flex items-center justify-center gap-4 px-4 py-6">
        <div className="h-px flex-1 bg-border-light dark:bg-border-dark"></div>
        <p className="text-sm font-medium text-text-light-secondary dark:text-text-dark-secondary">OR</p>
        <div className="h-px flex-1 bg-border-light dark:bg-border-dark"></div>
      </div>
      <div className="flex flex-col gap-4 px-4">
        <button className="flex h-14 w-full items-center justify-center gap-3 rounded-lg border border-border-light dark:border-border-dark bg-component-light dark:bg-component-dark text-base font-medium text-text-light-primary dark:text-text-dark-primary transition-colors hover:bg-gray-50 dark:hover:bg-white/10">
          <img className="h-6 w-6" data-alt="Google logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0vH-FuvuTjnaVO4AOvbmxYoMwInqe0d9Pg-8c609gpsjEmQ2KJK_HXMK39sbYRMcYUvm070cJto34kbZUz7D41F8HTifk3SEVy3pmpzqTGSutHynH1Vn5y35QRB-LzBObUQVirG0TMYVa1td1_iq9aE8k_l0818EJRBYV2ZjBfRoE4bSOkWs7kQl4BWSOEExoi7ytIhdLgGpl5mW6vszxf0UesxM6eA4gMSNhNgpKlUKdoVOr0hi3DcIEosAxd-DgYCzKUtSyVR9u" />
          <span>Continue with Google</span>
        </button>
        <button className="flex h-14 w-full items-center justify-center gap-3 rounded-lg border border-border-light dark:border-border-dark bg-component-light dark:bg-component-dark text-base font-medium text-text-light-primary dark:text-text-dark-primary transition-colors hover:bg-gray-50 dark:hover:bg-white/10">
          <img className="h-6 w-6 dark:invert" data-alt="Apple logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhAMfE-ljr6GR_vz6Be3HOH8l_o4qGBJNk0vXotAEKYTJ0UZ_eQ8b_tSFZ5Hg4SVnInVIlTrl8UFkE5F9ZLxRIQCWYZdLzrb9D8Cyw7W80zA5XJWVasi-i8bFDbwoCEw610GcKVpT_taSMpxUyQYmvXeGWPmQ2EeB8GMvtfAcpHNeKt-xf8ztnQWE2J1ZM3W3kSyRwp7Z3CAcr5HVvYvq975ilKTqBgRJgw86FZGsqIbXM8kZFlx0X6XSbPcBHRdgVtVMjI5DSv4S0" />
          <span>Continue with Apple</span>
        </button>
        <button className="flex h-14 w-full items-center justify-center gap-3 rounded-lg border border-border-light dark:border-border-dark bg-component-light dark:bg-component-dark text-base font-medium text-text-light-primary dark:text-text-dark-primary transition-colors hover:bg-gray-50 dark:hover:bg-white/10">
          <img className="h-6 w-6" data-alt="Facebook logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMAXT5Ta-rQuNOXSNpfXCNTeLm5zUOlESWAgq8d1taS3p4yfWAzZzDBaWZfPoTfvackKH5100isI9Mlq0IjHDsbbNNKrdeX5KIYkGAVdcxWMENjwM7FXGasADOPoRWLsJFrswvwm9KUHaa-i9SXQ9XGumraAcTf429OHR9KydR1SNtamHI1baNaiuadgQj10CoR6PLIJ0R8Jx1hP2n2VCvExNw3SkwAPD59M4ucDyeJLTpgShNElo_x6k76edCJDmF2pOtn0lrHpLF" />
          <span>Continue with Facebook</span>
        </button>
      </div>
      <div className="flex-grow"></div>
      <div className="flex flex-col items-center gap-4 px-4 py-8">
        <button className="flex h-14 w-full items-center justify-center rounded-lg bg-gradient-to-r from-rose-pink to-cranberry text-base font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-100">
          Create Account
        </button>
        <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
          Already have an account? <Link className="font-bold text-primary hover:underline" to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default RegistrationScreen;