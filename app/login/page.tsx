import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Lock, EyeOff, Hexagon } from "lucide-react";

export const metadata: Metadata = {
  title: "Login | Lumae Design Studio",
  description: "Sign in to continue to your workspace.",
};

export default async function LoginPage() {
  return (
    <main className="min-h-screen w-full flex bg-white font-sans text-neutral-900 overflow-hidden">
      {/* Left Panel - Brand & Collage */}
      <section className="hidden lg:flex w-[55%] bg-[#FDF9F3] relative flex-col justify-between overflow-hidden">
        
        {/* Top Logo */}
        <div className="absolute top-10 left-10 z-20 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1C2618] text-white flex items-center justify-center text-xl font-serif">L</div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight text-neutral-900 tracking-tight">Lumae</span>
            <span className="text-xs text-neutral-500 leading-tight">Design Studio</span>
          </div>
        </div>

        {/* Copy */}
        <div className="relative z-20 mt-48 ml-16 max-w-[400px]">
          <h1 className="text-[64px] leading-[1.05] tracking-tight text-[#1C2618] font-serif">
            Design<br/>
            <span className="text-[#E77B64] italic text-[72px] font-serif font-medium tracking-tight">beautiful.</span><br/>
            Together.
          </h1>
          <p className="mt-6 text-[17px] text-neutral-500 leading-relaxed pr-8 font-medium">
            The all-in-one workspace to create, collaborate and bring your ideas to life.
          </p>
        </div>

        {/* Plant Image Background Shape */}
        <div className="relative z-20 mt-auto ml-10 mb-0 flex items-end">
          <div className="w-[300px] h-[280px] bg-[#F2ECDC] rounded-tr-[150px] rounded-tl-[150px] absolute bottom-0 -left-10 z-0 opacity-70"></div>
          <img src="/plant-illustration.png" alt="Potted Plant" className="relative z-10 w-[240px] h-auto object-cover pb-0 translate-y-12 mix-blend-multiply" />
        </div>

      </section>

      {/* Right Panel - Login Form */}
      <section className="w-full lg:w-[45%] bg-white flex flex-col relative px-8 sm:px-16 md:px-24 py-10 overflow-y-auto">
        
        {/* Top Right Header */}
        <div className="flex justify-end items-center gap-4 text-[13px] w-full">
          <span className="text-neutral-500 font-medium">New to Lumae?</span>
          <Link href="/signup" className="bg-[#FBEBE7] text-[#D86146] px-5 py-2.5 rounded-lg font-semibold hover:bg-[#F6DFD8] transition-colors">
            Create account
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center max-w-[360px] mx-auto w-full mt-12 mb-8">
          
          <div className="text-center mb-10">
            <h2 className="text-[34px] font-serif font-normal text-[#1C2618] mb-2 flex items-center justify-center gap-2">
              Welcome back <span className="text-2xl inline-block">👋</span>
            </h2>
            <p className="text-neutral-500 text-[15px]">Sign in to continue to your workspace</p>
          </div>

          <div className="flex flex-col gap-3 mb-8">
            <button className="w-full flex items-center justify-center gap-3 border border-neutral-200 rounded-lg py-3 px-4 hover:bg-neutral-50 transition-colors font-medium text-[13px] text-neutral-700 shadow-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign in with Google
            </button>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-neutral-200 flex-1"></div>
            <span className="text-neutral-400 text-xs font-medium px-2">or</span>
            <div className="h-px bg-neutral-200 flex-1"></div>
          </div>

          <form className="flex flex-col gap-5">
            
            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-bold text-neutral-800">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                <input 
                  type="email" 
                  placeholder="you@example.com" 
                  className="w-full border border-neutral-200 rounded-lg py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 transition-shadow placeholder:text-neutral-400 shadow-sm"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-bold text-neutral-800">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                <input 
                  type="password" 
                  placeholder="Enter your password" 
                  className="w-full border border-neutral-200 rounded-lg py-3 pl-11 pr-10 text-sm focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 transition-shadow placeholder:text-neutral-400 shadow-sm"
                  required
                />
                <button type="button" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                  <EyeOff size={18} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between mt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 border border-neutral-300 rounded text-neutral-600 focus:ring-0" />
                <span className="text-[13px] text-neutral-500 font-medium">Remember me</span>
              </label>
              <Link href="/forgot" className="text-[13px] font-semibold text-[#3B664B] hover:text-[#2A4D38] transition-colors">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="w-full bg-[#1C2618] text-white rounded-lg py-3.5 mt-2 font-semibold text-sm hover:bg-black transition-colors shadow-md">
              Sign in
            </button>
          </form>

        </div>

        {/* Footer */}
        <div className="mt-auto pt-8 text-center flex items-center justify-center gap-2 text-neutral-500 text-[11px] font-medium">
          <Lock size={12} className="opacity-70" />
          <span>Your data is secure and encrypted</span>
        </div>

      </section>
    </main>
  );
}
