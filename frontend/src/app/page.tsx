import SplineScene from '@/components/SplineScene';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Spline prend tout l'écran */}
      <div className="fixed inset-0">
        <SplineScene />
      </div>
      
      {/* Boutons */}
      <div className="fixed bottom-32 left-0 right-0 flex justify-center gap-4 pointer-events-none">
        <Link 
          href="/api-tester"
          className="pointer-events-auto px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white rounded-full font-medium transition-all hover:scale-105"
        >
          Commencer
        </Link>
        <a 
          href="http://localhost:3001/api-docs" 
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto px-8 py-3 border border-white/30 hover:border-white/60 text-white rounded-full font-medium transition-all hover:bg-white/10 backdrop-blur-sm"
        >
          Documentation
        </a>
      </div>
    </main>
  );
}