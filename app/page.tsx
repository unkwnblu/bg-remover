import BackgroundRemover from "@/components/background-remover";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Ambient background effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Background Remover
          </h1>
          <p className="text-lg text-white/60 max-w-xl mx-auto">
            Remove backgrounds from images locally in your browser. <br />
            Powered by WebAssembly. No data leaves your device.
          </p>
        </div>

        <BackgroundRemover />

        <footer className="mt-20 text-sm text-white/30">
          Local AI Processing
        </footer>
      </div>
    </main>
  );
}
