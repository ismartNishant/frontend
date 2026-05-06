import { useState, type ReactElement, useEffect } from 'react'
import axios from 'axios'

interface Joke {
  id: number
  author: string
  joke: string
  category: string
}

const App = (): ReactElement => {

  const [jokes, setJokes] = useState<Joke[]>([]);

  useEffect(() => {
    axios.get('https://backend-basic-three.vercel.app/api/jokes')
      .then(response => {
        setJokes(response.data);
      })
      .catch(error => {
        console.error('Error fetching jokes:', error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl bg-slate-900/80 border border-slate-700 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-sm">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Joke Gallery</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Fresh Laughs for Your Day</h1>
            <p className="mt-4 text-slate-300 sm:text-lg">Scroll through a curated collection of fun one-liners and clever punchlines.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {jokes.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-dashed border-slate-700 bg-slate-950/60 p-10 text-center text-slate-400">
                Loading jokes... please wait.</div>
            ) : jokes.map((joke: Joke) => (
              <article key={joke.id} className="rounded-3xl border border-slate-700 bg-slate-950/90 p-6 shadow-xl shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30">
                <p className="text-lg leading-8 text-slate-100">“{joke.joke}”</p>
                <div className="mt-6 flex flex-col gap-2 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-medium text-slate-200">By {joke.author}</span>
                  <span className="inline-flex items-center rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-300 ring-1 ring-cyan-300/10">{joke.category}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App