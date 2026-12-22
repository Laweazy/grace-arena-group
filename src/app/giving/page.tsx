import Link from 'next/link'
import { CreditCard, ArrowLeft, Heart, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'

const GIVING_TYPES = [
  { id: 'tithe', name: 'Tithes', description: 'Direct 10% tithe contribution', color: 'from-indigo-600 to-purple-600' },
  { id: 'offering', name: 'Offering', description: 'Sunday & Midweek service offerings', color: 'from-purple-600 to-pink-600' },
  { id: 'partnership', name: 'Partnership', description: 'Ministry partnership & propagation', color: 'from-pink-600 to-rose-600' },
  { id: 'special_seed', name: 'Special Seed', description: 'Faith seed & prophetic offerings', color: 'from-amber-600 to-orange-600' },
  { id: 'church_project', name: 'Church Project', description: 'Building & infrastructure fund', color: 'from-emerald-600 to-teal-600' },
  { id: 'welfare', name: 'Welfare', description: 'Community outreach & charity', color: 'from-blue-600 to-indigo-600' },
]

export default function GivingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/dashboard" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <span className="font-bold text-lg text-white">Secure Giving Portal</span>
              <span className="block text-xs text-pink-400 font-medium">Split-Settlement Gateway</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>256-Bit Encrypted Gateway</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 flex-grow w-full space-y-8">
        
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/10 blur-[100px] pointer-events-none rounded-full"></div>

          <div className="relative z-10 space-y-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-300 text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Honor the Lord with Your Substance</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white">Make an Offering or Contribution</h2>
              <p className="text-slate-400 text-sm mt-1">
                Choose your giving category below. Funds are automatically routed to their respective dedicated accounts.
              </p>
            </div>

            <form className="space-y-6">
              {/* Category Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {GIVING_TYPES.map((type) => (
                  <label 
                    key={type.id} 
                    className="relative flex flex-col p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-pink-500/50 cursor-pointer transition group"
                  >
                    <input type="radio" name="giving_type" value={type.id} className="peer sr-only" defaultChecked={type.id === 'tithe'} />
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent peer-checked:border-pink-500 transition pointer-events-none"></div>
                    <span className="font-bold text-white text-base group-hover:text-pink-400 transition">{type.name}</span>
                    <span className="text-xs text-slate-400 mt-1">{type.description}</span>
                  </label>
                ))}
              </div>

              {/* Amount Input */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Amount (₦) *</label>
                  <input
                    type="number"
                    placeholder="e.g. 50000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Full Name / Member ID (Optional for Anonymous)</label>
                  <input
                    type="text"
                    placeholder="Brother David (GAG-HQ-01)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>

              <div>
                <button
                  type="button"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 font-semibold text-white shadow-xl shadow-pink-600/25 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 text-base"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Proceed to Secure Payment (₦0.00)</span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </main>
    </div>
  )
}
