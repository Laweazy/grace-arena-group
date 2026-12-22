import Link from 'next/link'
import { Church, QrCode, Users, HeartHandshake, Shield, Sparkles, CheckCircle, Search, ScanLine, UserPlus, CreditCard, ArrowRight } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Church className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-white">Grace Arena Group</span>
              <span className="block text-xs text-indigo-400 font-medium">Group Admin & Member Portal</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Connected to Supabase DB</span>
            </div>
            <Link 
              href="/login" 
              className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 transition"
            >
              Sign Out
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full space-y-10">
        
        {/* Welcome Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-900/80 border border-indigo-500/20 relative overflow-hidden backdrop-blur-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] pointer-events-none rounded-full"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Dashboard Overview</span>
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                Welcome, Pastor David (Group Admin)
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Grace Arena (Mother Church) • ID: <code className="text-indigo-400 font-mono bg-indigo-950/50 px-2 py-0.5 rounded">GAG-HQ-01</code>
              </p>
            </div>

            <div className="flex items-center space-x-3 w-full md:w-auto">
              <Link 
                href="/scanner" 
                className="flex-1 md:flex-initial px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition flex items-center justify-center space-x-2"
              >
                <ScanLine className="w-4 h-4" />
                <span>Open Attendance Scanner</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
            <p className="text-xs text-slate-400 font-medium">Total Registered Members</p>
            <h3 className="text-3xl font-extrabold text-white mt-2">1,482</h3>
            <p className="text-xs text-emerald-400 mt-2 flex items-center space-x-1">
              <span>↑ +24 this week</span>
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
            <p className="text-xs text-slate-400 font-medium">Sunday Attendance (Last Service)</p>
            <h3 className="text-3xl font-extrabold text-white mt-2">1,120</h3>
            <p className="text-xs text-indigo-400 mt-2">QR Scanned: 985 | Manual: 135</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
            <p className="text-xs text-slate-400 font-medium">First Timers (This Month)</p>
            <h3 className="text-3xl font-extrabold text-white mt-2">48</h3>
            <p className="text-xs text-purple-400 mt-2">Ready for Discipleship integration</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
            <p className="text-xs text-slate-400 font-medium">Giving & Offerings (MTD)</p>
            <h3 className="text-3xl font-extrabold text-white mt-2">₦4.85M</h3>
            <p className="text-xs text-pink-400 mt-2">Split settled across 6 accounts</p>
          </div>
        </div>

        {/* Action Modules */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* QR & Attendance Module */}
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                <ScanLine className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Attendance & QR Scanner</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Scan member QR badges or enter unique IDs instantly for Sunday and weekday services. Quick intake for first-timers.
              </p>
            </div>
            <div className="space-y-3">
              <Link 
                href="/scanner" 
                className="w-full py-3 px-4 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-sm font-semibold transition flex items-center justify-center space-x-2"
              >
                <span>Launch Scanner Mode</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Member Management Module */}
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Members & First Timers</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Manage profiles across 8 church branches and cell fellowships. Filter by birthdays, wedding anniversaries, and cell groups.
              </p>
            </div>
            <div className="space-y-3">
              <Link 
                href="/register" 
                className="w-full py-3 px-4 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 text-sm font-semibold transition flex items-center justify-center space-x-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Onboard New Member</span>
              </Link>
            </div>
          </div>

          {/* Giving Portal Module */}
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-4">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Giving & Split Settlement</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Contribute Tithes, Offerings, Partnership, Special Seeds, Building Fund, or Welfare with automatic account routing.
              </p>
            </div>
            <div className="space-y-3">
              <Link 
                href="/giving" 
                className="w-full py-3 px-4 rounded-xl bg-pink-600/20 hover:bg-pink-600/30 border border-pink-500/30 text-pink-300 text-sm font-semibold transition flex items-center justify-center space-x-2"
              >
                <span>Give / View Giving Records</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </main>
    </div>
  )
}
