export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-20">

        <div className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-800 rounded-full text-sm text-zinc-400">
          Powered by Mantle AI Agent Skills
        </div>

        <h1 className="mt-8 text-6xl font-bold tracking-tight">
          QUANTLE
        </h1>

        <p className="mt-6 text-2xl text-zinc-300 max-w-3xl">
          Quantifying the Future of Onchain Finance
        </p>

        <p className="mt-6 text-zinc-500 max-w-2xl">
          AI-powered research agent for tokenized assets,
          RWAs, market narratives, and ecosystem intelligence.
        </p>

        <div className="flex gap-4 mt-10">
          <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold">
            Generate Research
          </button>

          <button className="px-6 py-3 rounded-xl border border-zinc-700">
            Explore Narratives
          </button>
        </div>

      </div>
    </main>
  )
}