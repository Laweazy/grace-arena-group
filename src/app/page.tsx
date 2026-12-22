import Link from 'next/link'
import { Shield, Church, Users, QrCode, HeartHandshake, BookOpen, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Church className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Grace Arena Group
              </span>
              <span className="block text-xs text-indigo-400 font-medium tracking-wide">
                CHURCH & DISCIPLESHIP PORTAL
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link 
              href="/login" 
              className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 rounded-lg transition"
            >
              Sign In
            </Link>
            <Link 
              href="/register" 
              className="relative group overflow-hidden rounded-xl p-[1px] focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl transition-all duration-300 group-hover:scale-105"></span>
              <span className="relative px-5 py-2 rounded-xl bg-slate-950 transition-all duration-300 group-hover:bg-opacity-80 flex items-center space-x-2 text-sm font-semibold text-white">
                <span>Member Portal</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 flex-grow flex items-center">
        {/* Background Glowing Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-pink-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-8 animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span>Stunning, Modern & Rock-Solid Church Experience</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1] mb-8">
            Welcome to the Future of <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Grace Arena Group</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-normal leading-relaxed">
            Your seamless digital home for membership onboarding, lightning-fast QR code attendance tracking, secure multi-account giving, and transformative discipleship schools.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/register" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 font-semibold text-white shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] transition-all flex items-center justify-center space-x-3"
            >
              <span>Join / Register Profile</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/scanner" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-slate-800 font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center space-x-3"
            >
              <QrCode className="w-5 h-5 text-indigo-400" />
              <span>Admin Scanner Portal</span>
            </Link>
          </div>

          {/* Feature Grid Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 text-left">
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm relative group hover:border-indigo-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Smart Member Profiles</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Instant digital ID generation, unique QR badges, cell fellowships, wedding & birthday anniversaries tracking, and profile self-updates.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm relative group hover:border-purple-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition">
                <QrCode className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">QR & ID Attendance</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Rapid check-ins for regular members and seamless first-timer registration desks powered by optical scanners and unique ID lookups.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm relative group hover:border-pink-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Multi-Account Giving</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Secure online giving partitioned across Tithes, Offerings, Partnership, Special Seeds, Building Fund, and Welfare with automatic split settlement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Grace Arena Group. All rights reserved.</p>
          <div className="flex items-center space-x-6 text-xs">
            <span className="flex items-center space-x-1.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Vercel + Supabase Connected</span>
            </span>
            <Link href="/dashboard" className="hover:text-slate-300">Admin Dashboard</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
