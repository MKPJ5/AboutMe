import { LucideIcon } from "lucide-react";

interface CardType {
  title: string;
  icon: LucideIcon;
  description: string;
  delay: number;
}

interface CardProp extends CardType {
  card?: CardProp;
  onCardSelected?: (card: any) => void;
  onFocusId?: number;
}

export type { CardProp, CardType };
