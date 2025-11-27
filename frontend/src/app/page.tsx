
import Spline from '@splinetool/react-spline/next';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section avec Spline */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        
        {/* Spline 3D en arrière-plan */}
        <div className="absolute inset-0 z-0">
          <Spline scene="https://prod.spline.design/6PTbKPq7OIDz85Vt/scene.splinecode" />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/40 z-10" />
        
        {/* Boutons */}
        <div className="relative z-20 text-center px-6 mt-50 max-w-4xl">
          <div className="flex gap-4 justify-center">
            <button className="px-15 py-3  bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all hover:scale-105">
              Commencer
            </button>
            <button className="px-15 py-3 border border-white/30 hover:border-white/60 text-white rounded-full font-medium transition-all hover:bg-white/10">
              Documentation
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}