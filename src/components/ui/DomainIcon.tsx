import { BrainCircuit, Building, CodeXml, MessagesSquare, PenTool, ServerCog, TrendingUp, type LucideProps } from "lucide-react";
import type { CapabilityId } from "@/content/capabilities";

const icons: Record<CapabilityId, React.ComponentType<LucideProps>> = {
  software: CodeXml,
  ai: BrainCircuit,
  marketing: TrendingUp,
  whatsapp: MessagesSquare,
  design: PenTool,
  hardware: ServerCog,
  workplace: Building,
};

/** Minimal line icon for a delivery domain. */
export function DomainIcon({ id, className, strokeWidth = 1.25 }: { id: CapabilityId; className?: string; strokeWidth?: number }) {
  const Icon = icons[id];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
