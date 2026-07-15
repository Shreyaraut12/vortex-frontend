export default function Home() {
  return (
 <div className="min-h-screen text-white font-sans" style={{background: '#0a0a0a'}}>

     

      {/* Hero */}
   <div 
className="relative flex flex-col items-center justify-center text-center px-8 pt-16 pb-40 overflow-hidden"
  style={{
  background: 'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.6) 0%, rgba(139, 92, 246, 0.25) 40%, transparent 70%), #0a0a0a'
}}
>

  <nav className="flex justify-center w-full px-10 pt-0 pb-4">
  <div className="flex items-center gap-10 bg-white/8 border border-white/15 backdrop-blur-md px-8 py-3.5 rounded-full">
    <div className="flex items-center gap-2">
      <div className="w-5 h-5 bg-blue-500 rounded-sm rotate-12"/>
      <span className="text-sm font-semibold text-white">Vortex</span>
    </div>
    <div className="flex items-center gap-8">
      <a href="#features" className="text-sm text-gray-300 hover:text-white transition-colors">Features</a>
      <a href="#how" className="text-sm text-gray-300 hover:text-white transition-colors">How it works</a>
      <a href="/login" className="text-sm text-gray-300 hover:text-white transition-colors">Login</a>
    </div>
    <a href="/register" className="text-sm bg-white text-black px-5 py-2 rounded-full hover:bg-gray-100 transition-colors font-medium">
      Get started
    </a>
  </div>
</nav>

        
        {/* Background gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"/>
        <div className="absolute top-20 left-1/4 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"/>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-4 py-1.5 rounded-full text-xs text-gray-400 mb-8">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full"/>
          Now with AI-powered commit assistance
        </div>

        {/* Heading */}
     <h1 className="text-6xl font-bold leading-tight max-w-3xl mb-6 tracking-tight">
  Understand Git from the{' '}
  <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 py-2 inline-block">
    inside out
  </span>
</h1>

        {/* Subtext */}
        <p className="text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
          Vortex is a Git-inspired version control system that teaches you 
          how Git actually works — through real SHA-256 hashing, commit chains, 
          and AI that explains every concept as you use it.
        </p>

        {/* CTA */}
        <div className="flex gap-3 mb-20">
          <a href="/learn" className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-lg text-sm font-medium transition-colors">
            Start learning
          </a>
          <a href="/login" className="border border-white/10 hover:border-white/20 bg-white/5 px-6 py-3 rounded-lg text-sm font-medium transition-colors text-gray-300">
            Sign in
          </a>
        </div>

        {/* Product mockup */}
        <div className="w-full max-w-4xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-[#111111]">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 px-4 py-3 bg-[#1a1a1a] border-b border-white/5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70"/>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"/>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70"/>
            <div className="flex-1 mx-4 bg-white/5 rounded px-3 py-1 text-xs text-gray-500">
              vortex-frontend-jade.vercel.app
            </div>
          </div>
          {/* App content */}
          <div className="p-6 text-left">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-sm font-medium text-gray-300">Commit History</h3>
              <div className="text-xs bg-blue-600/20 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full">
                + New Commit
              </div>
            </div>
            <div className="space-y-3">
              {[
                { msg: 'feat(auth): add JWT middleware', hash: 'a3f8c9d', files: 2, parent: null },
                { msg: 'fix(api): handle CORS for production', hash: '7b2e1f4', files: 1, parent: 'a3f8c9d' },
                { msg: 'chore: initial project setup', hash: '1c4d8e2', files: 5, parent: '7b2e1f4' },
              ].map(commit => (
                <div key={commit.hash} className="flex justify-between items-start bg-white/3 border border-white/5 p-4 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-white mb-1">{commit.msg}</p>
                    <p className="text-xs text-gray-500">{commit.files} files changed</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-mono text-blue-400">{commit.hash}</p>
                    {commit.parent ? (
                      <p className="text-xs text-gray-600 mt-1">parent: {commit.parent}</p>
                    ) : (
                      <p className="text-xs text-green-500/70 mt-1">initial commit</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="px-10 py-24 max-w-5xl mx-auto">
        <p className="text-xs text-gray-500 uppercase tracking-widest text-center mb-3">Why Vortex</p>
        <h2 className="text-3xl font-bold text-center mb-16 tracking-tight">
          Git concepts, finally demystified
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: 'Real SHA-256 hashing',
              desc: 'Every commit generates an actual cryptographic hash — identical to how Git works internally.'
            },
            {
              title: 'Commit chains',
              desc: 'Each commit references its parent, forming the linked structure that powers Git history and time travel.'
            },
            {
              title: 'AI commit assistant',
              desc: 'Suggests commit messages in conventional format and explains the reasoning — so you learn the standard, not just copy it.'
            },
            {
              title: 'Branch pointers',
              desc: 'Understand that a branch is just a pointer to a commit — one of the most misunderstood concepts in Git.'
            },
            {
              title: 'Built for students',
              desc: 'Designed for engineering students in India preparing for placements and real-world development workflows.'
            },
            {
              title: 'Open to extend',
              desc: 'Interactive terminal, visual branch graphs, and gamification coming soon — built in public.'
            }
          ].map(f => (
            <div key={f.title} className="p-5 border border-white/5 bg-white/2 rounded-xl hover:border-white/10 transition-colors">
              <h3 className="text-sm font-semibold mb-2 text-white">{f.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div id="how" className="px-10 py-20 border-t border-white/5">
        <p className="text-xs text-gray-500 uppercase tracking-widest text-center mb-3">How it works</p>
        <h2 className="text-3xl font-bold text-center mb-16 tracking-tight">Three steps to Git clarity</h2>
        <div className="flex flex-col md:flex-row gap-6 max-w-3xl mx-auto">
          {[
            { n: '01', title: 'Create a repository', desc: 'Start a project. Equivalent to git init — but you can see exactly what gets stored.' },
            { n: '02', title: 'Commit your work', desc: 'Every save generates a real SHA-256 hash and links to the previous commit.' },
            { n: '03', title: 'Understand as you go', desc: 'AI explains what just happened under the hood — no more blind copy-pasting commands.' }
          ].map(s => (
            <div key={s.n} className="flex-1 p-6 border border-white/5 rounded-xl">
              <p className="text-3xl font-bold text-white/10 mb-4 font-mono">{s.n}</p>
              <h3 className="text-sm font-semibold mb-2">{s.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="px-10 py-24 text-center border-t border-white/5">
        <h2 className="text-3xl font-bold mb-4 tracking-tight">Ready to actually understand Git?</h2>
        <p className="text-gray-400 text-sm mb-8">Free forever. No credit card required.</p>
        <a href="/register" className="bg-white text-black px-8 py-3 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
          Get started for free
        </a>
      </div>

      {/* Footer */}
      <div className="border-t border-white/5 px-10 py-6 flex justify-between items-center text-xs text-gray-600">
        <span>Vortex — Built by Shreya Raut</span>
        <a href="https://github.com/Shreyaraut12/vortex-backend" className="hover:text-gray-400 transition-colors">
          GitHub
        </a>
      </div>

    </div>
  )
}