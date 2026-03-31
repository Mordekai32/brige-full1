export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {/* Main Card */}
      <div className="max-w-sm w-full bg-white rounded-3xl shadow-[0_20px_50px_rgba(30,58,138,0.1)] border border-slate-100 overflow-hidden">
        
        {/* Header with a rich blue gradient */}
        <div className="h-40 bg-linear-to-br from-blue-700 via-blue-600 to-indigo-600 flex flex-col items-center justify-center text-white p-6 text-center">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-3 backdrop-blur-md">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">System Active</h1>
        </div>

        {/* Content Area */}
        <div className="p-8">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Tailwind <span className="text-blue-600">Blue</span> Edition
          </h2>
          
          <p className="mt-3 text-slate-500 leading-relaxed text-sm">
            This layout uses <span className="font-semibold text-blue-700">Blue-600</span> for 
            actions and <span className="font-semibold text-slate-900">Slate-900</span> for 
            typography to create a high-contrast, professional look.
          </p>

          {/* Action Button */}
          <button className="mt-8 w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] cursor-pointer">
            View Analytics
          </button>
          
          <button className="mt-3 w-full py-2 text-blue-600 font-semibold text-sm hover:text-blue-800 transition-colors">
            Learn more
          </button>
        </div>
      </div>
    </div>
  );
}