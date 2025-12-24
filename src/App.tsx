import { useEffect, useRef, useState } from 'react';
import { Terminal, Code2, Zap, GitBranch, Database, Cpu, Lock, CloudCog } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-black text-gray-100 overflow-hidden">
      <CodeBackground />
      <Navigation />
      <Hero />
      <Capabilities />
      <Workflow />
      <Integrations />
      <CTA />
      <Footer />
    </div>
  );
}

function CodeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const columns = Math.floor(canvas.width / 20);
    const drops: number[] = Array(columns).fill(1);

    const codeChars = 'abcdefghijklmnopqrstuvwxyz0123456789<>{}[];()'.split('');

    function draw() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f0';
      ctx.font = '14px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = codeChars[Math.floor(Math.random() * codeChars.length)];
        ctx.fillText(text, i * 20, drops[i] * 20);

        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full opacity-10 pointer-events-none z-0"
    />
  );
}

function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-green-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-6 h-6 text-green-400" />
          <span className="text-xl font-bold text-green-400 font-mono">CodeMind Core</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#capabilities" className="text-gray-300 hover:text-green-400 transition-colors font-mono text-sm">Capabilities</a>
          <a href="#workflow" className="text-gray-300 hover:text-green-400 transition-colors font-mono text-sm">Workflow</a>
          <a href="#integrations" className="text-gray-300 hover:text-green-400 transition-colors font-mono text-sm">Integrations</a>
          <button className="px-6 py-2 bg-green-500 text-black font-mono font-bold hover:bg-green-400 transition-all hover:shadow-lg hover:shadow-green-500/50">
            Start Now
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = '> AI That Thinks Like Senior Devs';

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-5xl mx-auto text-center z-10">
        <div className="mb-8 inline-block">
          <div className="px-4 py-2 bg-green-500/10 border border-green-500/30 rounded font-mono text-sm text-green-400">
            {'{'} Senior Developer Intelligence {'}'}
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6 font-mono">
          <span className="text-green-400">CodeMind</span>
          <br />
          <span className="text-white">Core</span>
        </h1>

        <div className="mb-12 h-12 flex items-center justify-center">
          <p className="text-2xl md:text-3xl font-mono text-gray-300">
            {displayText}
            <span className={`inline-block w-3 h-7 bg-green-400 ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
          </p>
        </div>

        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
          Not another chatbot. A neural architecture trained on billions of lines of production code.
          Ship faster. Debug smarter. Scale infinitely.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-green-500 text-black font-mono font-bold text-lg hover:bg-green-400 transition-all hover:shadow-2xl hover:shadow-green-500/50 hover:scale-105">
            {'>'} Initialize Session
          </button>
          <button className="px-8 py-4 border-2 border-green-500/50 text-green-400 font-mono font-bold text-lg hover:bg-green-500/10 transition-all hover:border-green-400">
            {'>'} View Documentation
          </button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard number="99.9%" label="Uptime SLA" />
          <StatCard number="<50ms" label="Avg Response" />
          <StatCard number="100M+" label="Code Patterns" />
        </div>
      </div>
    </section>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="bg-gray-900/50 border border-green-500/20 rounded-lg p-6 backdrop-blur-sm hover:border-green-500/50 transition-all">
      <div className="text-3xl font-bold text-green-400 font-mono mb-2">{number}</div>
      <div className="text-gray-400 font-mono text-sm">{label}</div>
    </div>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold font-mono mb-4">
            <span className="text-green-400">{'>'}</span> Core Capabilities
          </h2>
          <p className="text-gray-400 font-mono">Real-time code intelligence at scale</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CapabilityCard
            icon={<Code2 className="w-8 h-8" />}
            title="Code Generation"
            code={`function optimize() {
  // AI-generated
  return smart_algo();
}`}
            description="Production-ready code in milliseconds"
          />
          <CapabilityCard
            icon={<Zap className="w-8 h-8" />}
            title="Instant Refactor"
            code={`// Before: O(n²)
// After: O(log n)
binarySearch(arr, target)`}
            description="Performance optimizations on demand"
          />
          <CapabilityCard
            icon={<GitBranch className="w-8 h-8" />}
            title="Smart Debugging"
            code={`ERROR: null reference
FIX: Added safety check
✓ Tests passed`}
            description="Root cause analysis in seconds"
          />
          <CapabilityCard
            icon={<Database className="w-8 h-8" />}
            title="Schema Design"
            code={`CREATE TABLE users (
  id UUID PRIMARY KEY,
  data JSONB INDEXED
);`}
            description="Optimized database architectures"
          />
          <CapabilityCard
            icon={<Lock className="w-8 h-8" />}
            title="Security Audit"
            code={`✓ No SQL injection
✓ XSS protected
✓ CSRF tokens valid`}
            description="Automated vulnerability detection"
          />
          <CapabilityCard
            icon={<Cpu className="w-8 h-8" />}
            title="Performance Profiling"
            code={`Memory: -40%
CPU: -65%
Load time: 1.2s → 0.3s`}
            description="Real-time optimization metrics"
          />
        </div>
      </div>
    </section>
  );
}

function CapabilityCard({ icon, title, code, description }: {
  icon: React.ReactNode;
  title: string;
  code: string;
  description: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="bg-gray-900/50 border border-green-500/20 rounded-lg p-6 backdrop-blur-sm hover:border-green-500 transition-all hover:shadow-xl hover:shadow-green-500/20 hover:scale-105 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="text-green-400 mb-4">{icon}</div>
      <h3 className="text-xl font-bold font-mono mb-3 text-white">{title}</h3>
      <pre className={`bg-black/50 border ${isHovered ? 'border-green-400' : 'border-green-500/30'} rounded p-3 mb-4 font-mono text-xs text-green-300 overflow-x-auto transition-all`}>
        {code}
      </pre>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}

function Workflow() {
  return (
    <section id="workflow" className="relative py-32 px-6 bg-gray-900/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold font-mono mb-4">
            <span className="text-green-400">{'>'}</span> Developer Workflow
          </h2>
          <p className="text-gray-400 font-mono">Seamless integration into your pipeline</p>
        </div>

        <div className="space-y-12">
          <WorkflowStep
            number="01"
            title="Initialize"
            description="Connect your codebase via CLI, API, or IDE plugin. Zero configuration required."
            command="$ codemind init --project=my-app"
          />
          <WorkflowStep
            number="02"
            title="Analyze"
            description="Deep learning models scan your architecture, dependencies, and patterns in real-time."
            command="$ codemind analyze --depth=full"
          />
          <WorkflowStep
            number="03"
            title="Generate"
            description="Request features, fixes, or optimizations. Get production-ready code instantly."
            command="$ codemind generate feature --type=auth"
          />
          <WorkflowStep
            number="04"
            title="Deploy"
            description="Automated testing, review, and deployment. Ship with confidence."
            command="$ codemind deploy --env=production"
          />
        </div>
      </div>
    </section>
  );
}

function WorkflowStep({ number, title, description, command }: {
  number: string;
  title: string;
  description: string;
  command: string;
}) {
  return (
    <div className="flex gap-8 items-start group">
      <div className="flex-shrink-0 w-20 h-20 bg-green-500/10 border-2 border-green-500/30 rounded-lg flex items-center justify-center group-hover:border-green-400 transition-all group-hover:shadow-lg group-hover:shadow-green-500/30">
        <span className="text-2xl font-bold font-mono text-green-400">{number}</span>
      </div>
      <div className="flex-1">
        <h3 className="text-2xl font-bold font-mono mb-3 text-white">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>
        <div className="bg-black border border-green-500/30 rounded-lg p-4 font-mono text-sm text-green-300 group-hover:border-green-400 transition-all">
          {command}
        </div>
      </div>
    </div>
  );
}

function Integrations() {
  return (
    <section id="integrations" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold font-mono mb-4">
            <span className="text-green-400">{'>'}</span> Native Integrations
          </h2>
          <p className="text-gray-400 font-mono">Works with your entire tech stack</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <IntegrationCard name="GitHub" icon="GH" color="cyan" />
          <IntegrationCard name="GitLab" icon="GL" color="green" />
          <IntegrationCard name="VS Code" icon="VS" color="blue" />
          <IntegrationCard name="JetBrains" icon="JB" color="purple" />
          <IntegrationCard name="Docker" icon="DK" color="cyan" />
          <IntegrationCard name="AWS" icon="AWS" color="orange" />
          <IntegrationCard name="Vercel" icon="VL" color="white" />
          <IntegrationCard name="K8s" icon="K8" color="blue" />
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 font-mono mb-4">Plus 50+ more integrations</p>
          <button className="text-green-400 hover:text-green-300 font-mono text-sm underline">
            View all integrations →
          </button>
        </div>
      </div>
    </section>
  );
}

function IntegrationCard({ name, icon, color }: { name: string; icon: string; color: string }) {
  const colorMap: Record<string, string> = {
    cyan: 'from-cyan-500 to-cyan-600 shadow-cyan-500/50',
    green: 'from-green-500 to-green-600 shadow-green-500/50',
    blue: 'from-blue-500 to-blue-600 shadow-blue-500/50',
    purple: 'from-purple-500 to-purple-600 shadow-purple-500/50',
    orange: 'from-orange-500 to-orange-600 shadow-orange-500/50',
    white: 'from-gray-300 to-gray-400 shadow-gray-400/50',
  };

  return (
    <div className="bg-gray-900/50 border border-green-500/20 rounded-lg p-8 backdrop-blur-sm hover:border-green-500 transition-all hover:scale-105 cursor-pointer group">
      <div className={`w-16 h-16 bg-gradient-to-br ${colorMap[color]} rounded-lg flex items-center justify-center mx-auto mb-4 font-bold text-black text-xl font-mono group-hover:shadow-lg transition-all`}>
        {icon}
      </div>
      <p className="text-center font-mono text-sm text-gray-300">{name}</p>
    </div>
  );
}

function CTA() {
  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-transparent to-gray-900/50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <CloudCog className="w-20 h-20 text-green-400 mx-auto mb-6" />
        </div>
        <h2 className="text-5xl md:text-6xl font-bold font-mono mb-6">
          Ready to <span className="text-green-400">Ship Faster</span>?
        </h2>
        <p className="text-xl text-gray-400 mb-12 font-mono">
          Join 10,000+ elite developers building the future with CodeMind Core
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="px-10 py-5 bg-green-500 text-black font-mono font-bold text-xl hover:bg-green-400 transition-all hover:shadow-2xl hover:shadow-green-500/50 hover:scale-105">
            {'>'} Start Free Trial
          </button>
          <button className="px-10 py-5 border-2 border-green-500/50 text-green-400 font-mono font-bold text-xl hover:bg-green-500/10 transition-all hover:border-green-400">
            {'>'} Book Demo
          </button>
        </div>
        <p className="text-sm text-gray-500 font-mono">
          No credit card required • 14-day free trial • Cancel anytime
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-green-500/20 py-12 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-green-400" />
            <span className="text-lg font-bold text-green-400 font-mono">CodeMind Core</span>
          </div>
          <div className="flex gap-8 text-sm font-mono text-gray-400">
            <a href="#" className="hover:text-green-400 transition-colors">Docs</a>
            <a href="#" className="hover:text-green-400 transition-colors">API</a>
            <a href="#" className="hover:text-green-400 transition-colors">Status</a>
            <a href="#" className="hover:text-green-400 transition-colors">GitHub</a>
          </div>
          <p className="text-sm text-gray-500 font-mono">
            © 2024 CodeMind Core. Built for devs, by devs.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default App;
