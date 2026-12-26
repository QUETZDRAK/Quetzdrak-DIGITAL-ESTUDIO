import {
  Globe2,
  Layers3,
  Smartphone,
  Sparkles,
  Workflow,
  ShieldCheck,
  Code2,
  Database,
  Cloud,
  Palette,
  ArrowUpRight,
} from "lucide-react";

const icons = {
  globe: Globe2,
  layers: Layers3,
  smartphone: Smartphone,
  sparkles: Sparkles,
  workflow: Workflow,
  shield: ShieldCheck,
  code: Code2,
  database: Database,
  cloud: Cloud,
  palette: Palette,
};

export function ServiceIcon({ name, size = 24 }: { name: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}

export function ArrowIcon({ size = 18 }: { size?: number }) {
  return <ArrowUpRight size={size} strokeWidth={1.7} aria-hidden="true" />;
}
