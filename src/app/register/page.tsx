import Link from 'next/link'
import { Church, User, Phone, Mail, MapPin, Calendar, Heart, ArrowRight, Sparkles } from 'lucide-react'

const CHURCHES = [
  "Grace Arena (Mother Church)",
  "Transformation Arena",
  "Dunamis Center",
  "Christ Ambassador Mobile",
  "Testimony Center",
  "Triumphant Arena",
  "Faith Arena",
  "Living World Church"
]

const CELLS = [
  "Kings Class 1",
  "Kings Class 2",
  "Ambassadors",
  "Life Builders",
  "Faith Cell",
  "Glory Cell"
]

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-indigo-600/10 via-purple-600/10 to-pink-600/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Member Onboarding Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Create Your Membership Profile
          </h1>
          <p className="mt-2 text-slate-400 text-sm max-w-xl mx-auto">
            Join the Grace Arena Group family. Register now to receive your instant digital ID and unique QR badge.
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800/80 shadow-2xl rounded-3xl p-6 sm:p-10 backdrop-blur-xl">
          <form className="space-y-8" action="/dashboard" method="GET">
            
            {/* Personal Details */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2 border-b border-slate-800 pb-2">
                <User className="w-5 h-5 text-indigo-400" />
                <span>Personal Information</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Title</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Brother</option>
                    <option>Sister</option>
                    <option>Pastor</option>
                    <option>Deacon</option>
                    <option>Deaconess</option>
                    <option>Dr.</option>
                    <option>Elder</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">First Name *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. David" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Last Name *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Oluwaseun" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Phone Number * (Composable)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input 
                      type="tel" 
                      required 
                      placeholder="08030000000" 
                      className="w-full pl-10 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Email Address (Optional)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input 
                      type="email" 
                      placeholder="david@example.com" 
                      className="w-full pl-10 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Church & Fellowship Assignment */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2 border-b border-slate-800 pb-2">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span>Church & Cell Assignment</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Select Church Branch *</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    {CHURCHES.map((church, i) => (
                      <option key={i} value={church}>{church}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Select Cell Fellowship *</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    {CELLS.map((cell, i) => (
                      <option key={i} value={cell}>{cell}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Dates & Marital Status */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2 border-b border-slate-800 pb-2">
                <Calendar className="w-5 h-5 text-pink-400" />
                <span>Milestones & Marital Status</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Birthday (Day & Month) *</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 15th October" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Marital Status *</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Wedding Anniversary (If Married)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 12th June (Year optional)" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-medium text-slate-400 mb-1">Is your spouse in church? (If married)</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="">-- Select Spouse (Optional / Register later) --</option>
                  <option value="spouse_1">Sister Sarah Oluwaseun</option>
                  <option value="spouse_2">Brother Michael Ade</option>
                </select>
                <p className="text-[11px] text-slate-500 mt-1">If your spouse hasn't registered yet, you can leave this blank and update it later anytime.</p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center items-center space-x-2 py-4 px-6 border border-transparent rounded-2xl shadow-xl shadow-indigo-600/30 text-base font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:scale-[1.01] transition-all"
              >
                <span>Complete Registration & Generate QR ID</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </form>

          <div className="mt-6 text-center">
            <Link href="/login" className="text-xs text-slate-400 hover:text-white transition">
              Already have an account? Sign in here →
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-slate-500 hover:text-slate-400 transition">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
