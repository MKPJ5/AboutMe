import { ComponentType } from "react";

interface CardType {
  title: string;
  icon: ComponentType<any>;
  description: string;
  delay: number;
}

interface CardProp extends CardType {
  card?: CardProp;
  onCardSelected?: (card: any) => void;
  onFocusId?: number;
}

export type { CardProp, CardType };
