import type { ComponentProps, ReactNode } from 'react';
import { BarChart3, Bot, Braces, Cable, Database, Gauge, Link2, LineChart, Zap } from 'lucide-react';
import { FaPython } from 'react-icons/fa';
import {
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPandas,
  SiPostgresql,
  SiReact,
  SiScikitlearn,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
} from 'react-icons/si';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type TechTagProps = {
  label: string;
  variant?: ComponentProps<typeof Badge>['variant'];
  className?: string;
};

const iconMap: Record<string, ReactNode> = {
  python: <FaPython className="h-3.5 w-3.5" />,
  pandas: <SiPandas className="h-3.5 w-3.5" />,
  'power bi': <BarChart3 className="h-3.5 w-3.5" />,
  'scikit-learn': <SiScikitlearn className="h-3.5 w-3.5" />,
  tensorflow: <SiTensorflow className="h-3.5 w-3.5" />,
  flask: <SiFlask className="h-3.5 w-3.5" />,
  llms: <Bot className="h-3.5 w-3.5" />,
  langchain: <Link2 className="h-3.5 w-3.5" />,
  'next.js': <SiNextdotjs className="h-3.5 w-3.5" />,
  'openai api': <SiOpenai className="h-3.5 w-3.5" />,
  faiss: <Database className="h-3.5 w-3.5" />,
  streamlit: <LineChart className="h-3.5 w-3.5" />,
  'logistic regression': <LineChart className="h-3.5 w-3.5" />,
  'random forest': <Zap className="h-3.5 w-3.5" />,
  xgboost: <Zap className="h-3.5 w-3.5" />,
  matplotlib: <LineChart className="h-3.5 w-3.5" />,
  kafka: <Cable className="h-3.5 w-3.5" />,
  grafana: <Gauge className="h-3.5 w-3.5" />,
  react: <SiReact className="h-3.5 w-3.5" />,
  supabase: <SiSupabase className="h-3.5 w-3.5" />,
  'node.js': <SiNodedotjs className="h-3.5 w-3.5" />,
  fastapi: <SiFastapi className="h-3.5 w-3.5" />,
  postgresql: <SiPostgresql className="h-3.5 w-3.5" />,
  firebase: <SiFirebase className="h-3.5 w-3.5" />,
  'stripe api': <SiStripe className="h-3.5 w-3.5" />,
  'tailwind css': <SiTailwindcss className="h-3.5 w-3.5" />,
};

function normalize(label: string): string {
  return label.trim().toLowerCase();
}

export function TechTag({ label, variant = 'secondary', className }: TechTagProps) {
  const icon = iconMap[normalize(label)] ?? <Braces className="h-3.5 w-3.5" />;

  return (
    <Badge variant={variant} className={cn('gap-1.5', className)}>
      <span aria-hidden="true" className="inline-flex text-primary">
        {icon}
      </span>
      <span>{label}</span>
    </Badge>
  );
}
