import React, { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  Cpu, 
  PenTool, 
  Layers,
  Code2,
  Globe, 
  Users,
  ChevronDown
} from 'lucide-react';

// --- 1. 动画组件 (已修复 key 类型报错) ---
// 在类型定义中增加了 key?: any 以通过 TS 检查
// 找到 index.tsx 中的 const Reveal 并替换
const Reveal = ({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string, key?: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 40, scale: 0.95, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ 
      duration: 1.2, 
      delay: delay, 
      ease: [0.16, 1, 0.3, 1] // 这种三次贝塞尔曲线比普通 ease 更具高级感
    }}
    className={className}
  >
    {children}
  </motion.div>
);
// --- 2. 基础组件 ---

const FluidBackground = () => (
  <>
    <div className="fluid-stage">
      <div className="fluid-filter">
        <div className="fluid-blob blob-1"></div>
        <div className="fluid-blob blob-2"></div>
      </div>
    </div>
    <div className="noise-overlay"></div>
  </>
);

const Navigation = () => (
  <motion.nav 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.8, ease: "circOut" }}
    className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center backdrop-blur-md bg-black/10 border-b border-white/5"
  >
    <div className="flex items-center gap-3 cursor-pointer">
      <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-lg font-serif font-bold text-lg shadow-[0_0_15px_rgba(255,255,255,0.3)]">L</div>
      <span className="font-serif font-bold text-xl tracking-tight text-white hidden md:block">璃心燃点</span>
    </div>

    <div className="hidden md:flex gap-10 text-xs font-bold tracking-[0.2em] uppercase text-gray-400">
      <a href="#overview" className="hover:text-white hover:scale-105 transition-all">实验室总览</a>
      <a href="#anime" className="hover:text-white hover:scale-105 transition-all">动漫制作</a>
      <a href="#ai" className="hover:text-white hover:scale-105 transition-all">擎光 AI</a>
    </div>

    <button className="px-6 py-2 bg-white text-black font-bold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-gray-200 transition-colors">
      联系我们
    </button>
  </motion.nav>
);

// --- 3. 页面板块 ---

// Section 1: 初始展示页面 (Hero)
const HeroSection = () => (
  <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 overflow-hidden">
    <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
      <div className="relative z-10">
        <Reveal delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[10px] font-bold tracking-widest uppercase mb-8 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            System Online
          </div>
        </Reveal>
        
        <Reveal delay={0.2}>
          <h1 className="text-6xl md:text-8xl leading-[1.1] mb-8 font-serif tracking-tight">
            璃心燃点<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 italic pr-4">实验室</span>
          </h1>
        </Reveal>
        
        <Reveal delay={0.3}>
          <p className="text-lg text-gray-400 max-w-md leading-relaxed mb-10 border-l border-white/20 pl-6 font-light">
            我们致力于探索<span className="text-white font-medium">感性艺术</span>与<span className="text-white font-medium">理性算法</span>的边界。在这里，想象力通过代码被具象化，构建通往未来的数字桥梁。
          </p>
        </Reveal>
        
        <Reveal delay={0.4}>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-white text-black font-bold text-xs uppercase tracking-[0.2em] rounded hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all flex items-center gap-2">
              探索实验室 <ArrowRight size={14} />
            </button>
            <button className="px-8 py-4 border border-white/20 text-white font-bold text-xs uppercase tracking-[0.2em] rounded hover:bg-white/5 transition-colors">
              查看作品集
            </button>
          </div>
        </Reveal>

        {/* Technical Partners */}
        <Reveal delay={0.6} className="mt-20 pt-8 border-t border-white/10">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-4">Core Architecture</p>
          <div className="flex gap-8 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <div className="flex items-center gap-2 text-xs font-mono"><Sparkles size={14}/> Gemini 2.0</div>
            <div className="flex items-center gap-2 text-xs font-mono"><Cpu size={14}/> NVIDIA H100</div>
            <div className="flex items-center gap-2 text-xs font-mono"><Layers size={14}/> Unreal 5</div>
          </div>
        </Reveal>
      </div>

      {/* Hero Visual - Abstract Data/Art Card */}
      <Reveal delay={0.5} className="hidden md:flex justify-end relative">
        {/* Background Rotating Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full animate-[spin_30s_linear_infinite] pointer-events-none"></div>
        
        <div className="w-[420px] h-[540px] glass-card rounded-2xl p-2 relative z-10 rotate-3 hover:rotate-0 transition-transform duration-700">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50 pointer-events-none"></div>
            <div className="w-full h-full bg-[#050505] rounded-xl overflow-hidden flex flex-col justify-between p-8 relative">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                
                <div className="relative z-10 flex justify-between items-start">
                    <div>
                      <h3 className="font-serif text-3xl text-white">Ignition</h3>
                      <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Protocol V2.0</p>
                    </div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                </div>

                <div className="relative z-10 space-y-6">
                    {/* Fake Chart */}
                    <div className="h-32 flex items-end gap-1 border-b border-white/10 pb-4">
                       {[30, 50, 45, 70, 60, 80, 50, 90, 75, 100].map((h, i) => (
                         <div key={i} className="flex-1 bg-white/20 rounded-t-sm" style={{ height: `${h}%` }}></div>
                       ))}
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between text-xs font-mono text-gray-400">
                            <span>RENDER_LATENCY</span>
                            <span>0.04ms</span>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                           <div className="w-1/3 h-full bg-white rounded-full"></div>
                        </div>
                        <div className="flex justify-between text-xs font-mono text-gray-400 mt-2">
                            <span>NEURAL_SYNC</span>
                            <span className="text-green-400">LOCKED</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </Reveal>
    </div>
    
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ delay: 1.5, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-50 hover:opacity-100"
      onClick={() => document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' })}
    >
        <ChevronDown size={24} />
    </motion.div>
  </section>
);

// Section 2: 实验室总览 (Overview)
const OverviewSection = () => (
  <section id="overview" className="py-32 px-6 relative z-10">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-24">
        <Reveal>
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500 mb-4 block">About The Lab</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-8">实验室总览</h2>
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/50 to-transparent mx-auto mb-8"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            璃心燃点实验室是一个跨学科的创新中心。我们打破传统的创作桎梏，将人工智能的效率与人类艺术家的直觉相结合，重新定义数字内容的生产方式。
          </p>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: Sparkles, title: "核心愿景", desc: "打破艺术与技术的边界，创造前所未有的沉浸式视觉体验。" },
          { icon: Users, title: "精英团队", desc: "由资深画师、AI 算法工程师和叙事导演组成的跨界小组。" },
          { icon: Globe, title: "全球协作", desc: "分布式网络节点，实时链接全球顶尖算力与创意资源。" }
        ].map((item, idx) => (
          <Reveal key={idx} delay={idx * 0.1}>
            {/* 关键修改点：将普通的 div 换成 motion.div */}
            <motion.div 
              // 鼠标悬停时的 3D 效果
              whileHover={{ 
                rotateX: 8,      // 绕 X 轴旋转，产生抬头感
                rotateY: -8,     // 绕 Y 轴旋转，产生侧视感
                y: -15,          // 向上轻微浮动
                scale: 1.02      // 略微放大
              }}
              // 初始 3D 样式配置
              style={{ 
                transformStyle: "preserve-3d", 
                perspective: "1000px" 
              }}
              className="glass-card p-10 rounded-2xl h-full flex flex-col items-center text-center group hover:bg-white/[0.08] border border-white/5 hover:border-white/20 transition-all duration-500 cursor-pointer"
            >
              {/* 图标容器：增加 z 轴偏移，产生悬浮在卡片上的错觉 */}
              <div 
                style={{ transform: "translateZ(50px)" }}
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-white/30 group-hover:bg-white/10 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                <item.icon size={24} className="text-gray-300 group-hover:text-white" />
              </div>
              
              <h3 style={{ transform: "translateZ(30px)" }} className="text-xl font-bold mb-4 font-serif">{item.title}</h3>
              <p style={{ transform: "translateZ(20px)" }} className="text-sm text-gray-400 leading-relaxed font-light">{item.desc}</p>
              
              {/* 卡片底部的发光装饰线 */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// Section 3: 动漫制作组 (Anime Group)
const AnimeSection = () => (
  <section id="anime" className="py-32 px-6 relative z-10">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
      <div className="order-2 md:order-1 relative">
        <Reveal>
            {/* Artistic Showcase Grid */}
            <div className="grid grid-cols-2 gap-6 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-purple-500/10 blur-[60px] rounded-full pointer-events-none"></div>
                
                <div className="glass-card aspect-[3/4] rounded-xl bg-[#1a1a1a] overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                     <div className="w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/90 flex flex-col justify-end p-6">
                        <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md mb-4 flex items-center justify-center"><PenTool size={14}/></div>
                        <span className="text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">Project Alpha</span>
                        <span className="text-[10px] text-gray-500 mt-1">Concept Art</span>
                     </div>
                </div>
                <div className="glass-card aspect-[3/4] rounded-xl bg-[#111] mt-12 overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                     <div className="w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/90 flex flex-col justify-end p-6">
                         <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md mb-4 flex items-center justify-center"><Layers size={14}/></div>
                        <span className="text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">Character Design</span>
                        <span className="text-[10px] text-gray-500 mt-1">Final Render</span>
                     </div>
                </div>
            </div>
        </Reveal>
      </div>
      
      <div className="order-1 md:order-2">
        <Reveal delay={0.2}>
          <div className="flex items-center gap-3 text-orange-200 mb-6">
            <div className="w-8 h-px bg-orange-200"></div>
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Creative Division</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">动漫<br/>制作组</h2>
          
          <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
            我们的艺术家团队专注于视觉叙事的深度。从分镜设计到最终合成，每一帧都注入了人类的情感与灵魂。我们不仅保留传统手绘的细腻质感，更拥抱数字艺术带来的无限可能性。
          </p>
          
          <ul className="space-y-6">
            {[
              { title: '原创 IP 开发', sub: '构建宏大的世界观与动人的故事内核' },
              { title: '高精度原画绘制', sub: '像素级的细节把控与独特的艺术风格' },
              { title: '影视级后期特效', sub: '好莱坞级别的光影渲染与合成技术' }
            ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 group">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-orange-200 rounded-full group-hover:scale-150 transition-transform"></div>
                    <div>
                      <div className="text-white font-bold text-sm tracking-wide">{item.title}</div>
                      <div className="text-gray-500 text-xs mt-1">{item.sub}</div>
                    </div>
                </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  </section>
);

// Section 4: 擎光AI组 (QingGuang AI)
const AISection = () => (
  <section id="ai" className="py-32 px-6 relative z-10">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
      <div>
        <Reveal delay={0.2}>
          <div className="flex items-center gap-3 text-cyan-200 mb-6">
            <div className="w-8 h-px bg-cyan-200"></div>
            <span className="text-xs font-bold uppercase tracking-[0.2em]">QingGuang Core</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">擎光<br />AI 组</h2>
          
          <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
            擎光 (QingGuang) 是实验室的技术心脏。我们训练定制化的扩散模型与大语言模型，为动漫制作提供全流程的自动化管线支持，将生产效率提升至新的维度。
          </p>
          
          <div className="grid grid-cols-2 gap-4 mt-8">
             <div className="p-6 border border-white/10 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                <div className="text-3xl font-serif font-bold mb-1 text-white">24<span className="text-sm font-sans font-normal text-gray-500 ml-1">TB</span></div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Training Data</div>
             </div>
             <div className="p-6 border border-white/10 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                <div className="text-3xl font-serif font-bold mb-1 text-white">0.4<span className="text-sm font-sans font-normal text-gray-500 ml-1">s</span></div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Inference Time</div>
             </div>
          </div>
        </Reveal>
      </div>

      <div className="relative">
        <Reveal>
            <div className="glass-card rounded-2xl p-1 overflow-hidden relative group">
                {/* Code Editor Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 ml-2">core_v3.py</div>
                </div>

                <div className="bg-[#050505] p-8 font-mono text-xs text-gray-400 leading-loose relative overflow-hidden">
                    {/* Glowing effect under text */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-500/10 blur-[50px] rounded-full pointer-events-none"></div>
                    
                    <div><span className="text-purple-400">import</span> qing_guang <span className="text-purple-400">as</span> qg</div>
                    <div><span className="text-purple-400">from</span> neural_link <span className="text-purple-400">import</span> StyleTransfer</div>
                    <br/>
                    <div className="text-gray-600"># Initializing Neural Core</div>
                    <div><span className="text-blue-400">class</span> <span className="text-yellow-200">IgnitionProtocol</span>:</div>
                    <div className="pl-4"><span className="text-purple-400">def</span> <span className="text-blue-300">__init__</span>(self):</div>
                    <div className="pl-8">self.status = <span className="text-green-400">"ONLINE"</span></div>
                    <div className="pl-8">self.model = qg.load_weights(<span className="text-green-400">"v3_latest"</span>)</div>
                    <br/>
                    <div className="text-gray-600"># Real-time processing stream</div>
                    <div className="pl-4"><span className="text-purple-400">async def</span> <span className="text-blue-300">process_frame</span>(input):</div>
                    <div className="pl-8"><span className="text-purple-400">return</span> <span className="text-purple-400">await</span> self.model.generate(input)</div>
                    
                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                           <span className="text-cyan-500 text-[10px] uppercase tracking-wider">Compiling...</span>
                        </div>
                        <Code2 size={14} className="text-gray-600"/>
                    </div>
                </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute -right-10 -top-10 w-40 h-40 border border-cyan-500/20 rounded-full border-dashed animate-spin-slow opacity-30 pointer-events-none"></div>
        </Reveal>
      </div>
    </div>
  </section>
);

const Footer = () => (
    <footer className="py-16 border-t border-white/10 text-center relative z-10 bg-[#030303]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
            <div className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-xl font-serif font-bold text-xl mb-6">L</div>
            <div className="text-3xl font-serif mb-6 text-white">璃心燃点实验室</div>
            <div className="flex gap-8 mb-8 text-xs font-bold uppercase tracking-widest text-gray-500">
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">Bilibili</a>
            </div>
            <p className="text-[10px] text-gray-700 uppercase tracking-[0.2em]">
                © 2026 Ignition Lab. All systems nominal. <br/>
                Designed by QingGuang Intelligence.
            </p>
        </div>
    </footer>
)

const App = () => {
  return (
    <div className="antialiased selection:bg-white selection:text-black">
      <FluidBackground />
      <Navigation />
      
      <main>
        <HeroSection />
        <OverviewSection />
        <AnimeSection />
        <AISection />
      </main>

      <Footer />
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}