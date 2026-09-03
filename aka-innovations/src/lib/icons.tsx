import {
  BarChart3,
  Code2,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Search,
  Smartphone,
  TrendingUp,
  Sparkles,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const MAP: Record<string, ComponentType<LucideProps>> = {
  BarChart3,
  Code2,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Search,
  Smartphone,
  TrendingUp,
  Sparkles,
};

/** Renders a Lucide icon by CMS-stored name. Falls back to Sparkles. */
export function DynIcon({
  icon,
  ...props
}: LucideProps & { icon?: string | null }) {
  const Cmp = (icon && MAP[icon]) || Sparkles;
  return <Cmp {...props} />;
}
