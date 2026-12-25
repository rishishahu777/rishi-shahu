import {
  Activity,
  BarChart2,
  BarChart3,
  Boxes,
  Braces,
  Brain,
  CircuitBoard,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode,
  Flame,
  GitCommitHorizontal,
  Hexagon,
  Laptop,
  Languages,
  Layers,
  LineChart,
  Link as LinkIcon,
  Moon,
  Network,
  Radio,
  Router,
  SearchCode,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wifi,
  Wrench,
} from 'lucide-react';

export function GroupIcon({ icon }: { icon: string }) {
  const cls = 'w-4 h-4 text-ember shrink-0';
  switch (icon) {
    case 'psychology':
      return <Brain className={cls} aria-hidden="true" />;
    case 'memory':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'token':
      return <Hexagon className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'terminal':
    default:
      return <Terminal className={cls} aria-hidden="true" />;
  }
}

export function SkillIcon({ icon }: { icon: string }) {
  const cls = 'w-3.5 h-3.5 text-ember shrink-0';
  switch (icon) {
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'bar-chart-3':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'line-chart':
      return <LineChart className={cls} aria-hidden="true" />;
    case 'link':
      return <LinkIcon className={cls} aria-hidden="true" />;
    case 'search-code':
      return <SearchCode className={cls} aria-hidden="true" />;
    case 'languages':
      return <Languages className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'circuit-board':
      return <CircuitBoard className={cls} aria-hidden="true" />;
    case 'router':
      return <Router className={cls} aria-hidden="true" />;
    case 'activity':
      return <Activity className={cls} aria-hidden="true" />;
    case 'radio':
      return <Radio className={cls} aria-hidden="true" />;
    case 'file-code':
      return <FileCode className={cls} aria-hidden="true" />;
    case 'hexagon':
      return <Hexagon className={cls} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'boxes':
      return <Boxes className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'bar-chart-2':
      return <BarChart2 className={cls} aria-hidden="true" />;
    case 'git-commit':
      return <GitCommitHorizontal className={cls} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={cls} aria-hidden="true" />;
    case 'code-2':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'braces':
      return <Braces className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'moon':
      return <Moon className={cls} aria-hidden="true" />;
    default:
      return <Code2 className={cls} aria-hidden="true" />;
  }
}
