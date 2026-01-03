import { useScroll, useTransform, motion } from 'framer-motion';
import {
  Hash,
  Share2,
  ArrowRight,
  Activity,
  Zap,
  Fingerprint
} from 'lucide-react';

const REPEAT_COUNT = 1000000;

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black/40 backdrop-blur-xl px-6 py-4 flex justify-between items-center">
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="w-9 h-9 border border-cyan-500/50 rounded flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
        <Hash className="text-cyan-400 w-5 h-5" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-bold text-lg tracking-tight text-white uppercase">offminded</span>
        <span className="text-[10px] text-cyan-500/70 font-mono">LATENT SPACE NOTES</span>
      </div>
    </div>
    <div className="hidden md:flex gap-10 text-[11px] font-mono tracking-widest uppercase text-white/50">
      {['Logbook', 'Architectures', 'Principles', 'Hardware'].map((item) => (
        <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 transition-colors">/{item}</a>
      ))}
    </div>
    <div className="flex gap-4">
       <button className="p-2 text-white/40 hover:text-white transition-colors">
         <Share2 size={18} />
       </button>
       <button className="px-5 py-2 border border-white/10 hover:border-cyan-500/50 text-white text-[11px] font-mono tracking-tighter uppercase rounded transition-all">
         Subscribe
       </button>
    </div>
  </nav>
);

const BlogCard = ({ date, category, title, snippet, tags }) => (
  <motion.div
    whileHover={{ x: 10 }}
    className="group p-8 border-l border-white/10 hover:border-cyan-500 transition-all cursor-pointer relative bg-white/0 hover:bg-white/[0.02]"
  >
    <div className="flex items-center gap-4 mb-4">
      <span className="text-[10px] font-mono text-cyan-500/80">{date}</span>
      <span className="w-1 h-1 rounded-full bg-white/20" />
      <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{category}</span>
    </div>
    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{title}</h3>
    <p className="text-white/50 text-sm leading-relaxed mb-6 line-clamp-2">{snippet}</p>
    <div className="flex gap-3">
      {tags.map(tag => (
        <span key={tag} className="text-[9px] font-mono px-2 py-1 bg-white/5 text-white/30 border border-white/5 rounded">#{tag}</span>
      ))}
    </div>
  </motion.div>
);

const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 500]);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-black px-6">
      <motion.div style={{ y }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[140px] animate-pulse delay-700" />
      </motion.div>

      <div className="relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono text-cyan-400 mb-12 uppercase tracking-[0.2em]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          Latent Note #2026.01.03 // offminded.ai
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-10 leading-[0.9] uppercase"
        >
          Summoning <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">ghosts</span>, <br />
          not building <span className="text-white/20">animals.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="max-w-2xl mx-auto border-t border-white/10 pt-10"
        >
          <p className="text-sm md:text-lg font-mono text-white/50 leading-relaxed uppercase tracking-widest">
            Observations on LLM psychology, structured state space models, and the transition from brute force to elegant architecture.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
        >
          <button className="px-10 py-4 bg-white text-black font-bold rounded flex items-center justify-center gap-2 hover:bg-cyan-400 transition-all uppercase text-xs tracking-widest">
            Read Logbook <ArrowRight size={16} />
          </button>
          <button className="px-10 py-4 bg-white/5 text-white font-bold rounded border border-white/10 hover:bg-white/10 transition-all backdrop-blur-md uppercase text-xs tracking-widest">
            View Research
          </button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: REPEAT_COUNT, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-mono">Expand Stream</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-cyan-500 to-transparent" />
      </motion.div>
    </section>
  );
};

const WritingSection = () => {
  return (
    <section id="logbook" className="py-32 px-6 max-w-7xl mx-auto grid lg:grid-cols-12 gap-16">
      <div className="lg:col-span-4 sticky top-32 h-fit">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6 uppercase tracking-tighter">The Logbook</h2>
          <p className="text-white/50 text-sm leading-relaxed mb-8">
            Field notes on mechanistic interpretability and foundation models. Updated as the ghosts reveal themselves.
          </p>
          <div className="flex flex-col gap-3">
             {['All Posts', 'Architecture', 'Theory', 'Hardware'].map(f => (
               <button key={f} className="w-full text-left px-5 py-3 text-[10px] font-mono uppercase tracking-widest border border-white/5 hover:border-cyan-500/40 transition-colors text-white/30 hover:text-white bg-white/[0.01]">
                 {f}
               </button>
             ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 flex flex-col divide-y divide-white/5">
        <BlogCard
          date="Dec 28, 2025"
          category="Architecture"
          title="From S4 to Mamba: Why linear scaling is the new 'Attention'"
          snippet="The quadratic bottleneck of Transformers is finally breaking. We look at the rise of Structured State Space Models and why constant memory footprints change everything for long-context reasoning."
          tags={['SSM', 'Mamba', 'Inference']}
        />
        <BlogCard
          date="Dec 15, 2025"
          category="Interpretability"
          title="Mechanistic Indicators of Understanding"
          snippet="Does the model actually 'know' the world, or is it a bag of heuristics? Analyzing circuit discovery in the residual stream to find the boundary of internal world models."
          tags={['Circuitry', 'Interpretability', 'LatentSpace']}
        />
        <BlogCard
          date="Dec 02, 2025"
          category="Philosophy"
          title="The intern metaphor: Prompting as Architecture"
          snippet="Stop treating LLMs like Google Search. If you want results, you have to architect context. Thinking in prompts is the most valuable skill of the 2026 economy."
          tags={['Prompting', 'Philosophy', 'Strategy']}
        />
      </div>
    </section>
  );
};

const InteractiveLog = () => {
  return (
    <section className="py-32 px-6 bg-zinc-950 border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.05)_0%,transparent_50%)]" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div>
          <span className="text-cyan-500 font-mono text-[10px] tracking-widest uppercase mb-4 block">Visualizing Theory</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 uppercase tracking-tighter">Diffusion as <br /><span className="text-cyan-400">Reverse Physics</span></h2>
          <p className="text-white/50 text-lg leading-relaxed mb-10">
            Stable diffusion isn't magic. It's a deep connection to thermodynamics. We begin with maximum entropy (noise) and run time backwards to find the probability density of our prompt.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
             <div className="p-6 bg-white/5 border border-white/10 rounded-lg">
                <Activity size={20} className="text-cyan-400 mb-4" />
                <h4 className="text-white font-bold text-sm uppercase font-mono mb-2">Gaussian Noise</h4>
                <p className="text-white/40 text-[10px] uppercase leading-relaxed">Maximum randomness in high-dimensional space.</p>
             </div>
             <div className="p-6 bg-white/5 border border-white/10 rounded-lg">
                <Zap size={20} className="text-purple-400 mb-4" />
                <h4 className="text-white font-bold text-sm uppercase font-mono mb-2">Latent Reveal</h4>
                <p className="text-white/40 text-[10px] uppercase leading-relaxed">Subtracting noise to reveal the ghost.</p>
             </div>
          </div>
        </div>

        <div className="relative aspect-square border border-white/5 rounded-3xl overflow-hidden bg-black flex items-center justify-center p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08)_0%,transparent_70%)]" />
          <div className="relative z-10 w-full font-mono text-[11px] p-6 bg-zinc-900/80 border border-white/10 rounded shadow-2xl backdrop-blur-sm">
             <div className="flex gap-2 mb-6 text-white/20">
               <div className="w-2 h-2 rounded-full bg-red-500/50" />
               <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
               <div className="w-2 h-2 rounded-full bg-green-500/50" />
             </div>
             <div className="space-y-3 text-white/70">
               <div className="text-cyan-400"># Sampling latent space...</div>
               <div>{`> noise = torch.randn((1, 4, 64, 64))`}</div>
               <div>{`> embeds = encoder.encode("machine ghost")`}</div>
               <div className="text-purple-400 mt-4"># Denoising loop active</div>
               <div className="flex gap-2">
                 <span className="text-white/30 tracking-widest">[</span>
                 <motion.span
                    animate={{ width: ['0%', '100%', '0%'] }}
                    transition={{ duration: 4, repeat: REPEAT_COUNT }}
                    className="h-[2px] bg-cyan-500 self-center"
                 />
                 <span className="text-white/30 tracking-widest">]</span>
               </div>
               <div className="text-green-400 mt-4 animate-pulse"># Rendering latent manifold...</div>
             </div>
          </div>

          <div className="absolute inset-0 pointer-events-none opacity-20">
             {[...Array(24)].map((_, i) => (
               <motion.div
                 key={i}
                 animate={{
                   x: [Math.random() * 400 - 200, 0],
                   y: [Math.random() * 400 - 200, 0],
                   opacity: [0, 1, 0]
                 }}
                 transition={{ duration: 4, repeat: REPEAT_COUNT, repeatType: "reverse", delay: i * 0.15 }}
                 className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                 style={{ left: '50%', top: '50%' }}
               />
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 px-6 border-t border-white/5 bg-black">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="flex items-center gap-4">
         <div className="p-3 border border-white/10 rounded font-mono text-cyan-400 font-bold uppercase text-sm">offminded</div>
         <span className="text-[9px] font-mono text-white/30 uppercase tracking-[0.2em]">Crafting the future of reasoning.</span>
      </div>

      <div className="flex gap-10 font-mono text-[10px] uppercase tracking-widest text-white/40">
        <a href="#" className="hover:text-white transition-colors">GitHub</a>
        <a href="#" className="hover:text-white transition-colors">Twitter/X</a>
        <a href="#" className="hover:text-white transition-colors">ArXiv</a>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 text-[10px] font-mono text-white/30 uppercase">
          <Fingerprint size={12} className="text-cyan-500" /> Latent_Auth: 0x88f2...c09
        </div>
        <div className="text-[8px] text-white/10 font-mono">© 2026 // OFFMINDED // ALL RIGHTS RESERVED</div>
      </div>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-cyan-500/40">
      <Navbar />
      <main>
        <Hero />
        <WritingSection />
        <InteractiveLog />

        <section className="py-40 px-6 max-w-4xl mx-auto text-center">
           <div className="w-16 h-[1px] bg-cyan-500 mx-auto mb-10 opacity-50" />
           <h2 className="text-4xl md:text-6xl font-bold mb-10 uppercase tracking-tighter">Stay <span className="text-cyan-400">Offminded</span></h2>
           <p className="text-white/40 font-mono text-xs mb-12 uppercase tracking-widest leading-[2] max-w-xl mx-auto">
             Occasional reports on model behavior, mechanistic breakthroughs, and hardware benchmarks. Direct from latent space to your inbox.
           </p>
           <form className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="LOG@LATENTSPACE.COM"
                className="flex-1 bg-white/5 border border-white/10 px-6 py-4 text-[10px] font-mono rounded uppercase tracking-widest focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
              <button className="px-8 py-4 bg-white text-black font-bold text-[10px] font-mono uppercase tracking-widest rounded hover:bg-cyan-400 transition-all">
                Join List
              </button>
           </form>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
