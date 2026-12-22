import Link from 'next/link'
import { QrCode, ScanLine, ArrowLeft, CheckCircle2, UserCheck, AlertCircle } from 'lucide-react'

export default function ScannerPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/dashboard" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <span className="font-bold text-lg text-white">Attendance Scanner Portal</span>
              <span className="block text-xs text-indigo-400 font-medium">Computer Vision QR & Unique ID Check-in</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Scanner Ready</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 flex-grow w-full space-y-8">
        
        {/* Scanner Viewfinder Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-indigo-500/5 pointer-events-none"></div>

          <div className="max-w-md mx-auto space-y-6 relative z-10">
            <div className="w-24 h-24 rounded-3xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mx-auto shadow-inner animate-pulse">
              <ScanLine className="w-12 h-12" />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-white">Scan Member QR or Unique ID</h2>
              <p className="text-slate-400 text-sm mt-2">
                Position member digital badge in front of camera or enter unique ID / Phone number below.
              </p>
            </div>

            <div className="flex space-x-3">
              <input
                type="text"
                placeholder="Enter Unique ID (e.g. GAG-HQ-01) or Phone"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition shadow-lg shadow-indigo-600/30">
                Mark Present
              </button>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center space-x-1.5 text-purple-400">
                <UserCheck className="w-4 h-4" />
                <span>First Timer? Quick Register Mode Enabled</span>
              </span>
              <Link href="/register" className="text-indigo-400 hover:underline font-medium">
                + New First Timer
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Attendance Log */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-4">Recent Attendance Check-ins (Today)</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
                  DO
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Brother David Oluwaseun</h4>
                  <p className="text-xs text-slate-400">Grace Arena (Mother Church) • QR Scanned</p>
                </div>
              </div>
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                Just Now
              </span>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold text-sm">
                  SA
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Sister Sarah Ade</h4>
                  <p className="text-xs text-slate-400">Transformation Arena • Unique ID: GAG-TA-12</p>
                </div>
              </div>
              <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full">
                2 mins ago
              </span>
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}
