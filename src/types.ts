export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  description: string;
  emoji: string;
  imageTheme: string; // colors to render nice abstract graphics/gradients inside the Polaroid
}

export interface WishScroll {
  id: string;
  title: string;
  wish: string;
  emoji: string;
}

export interface GameState {
  unlocked: boolean;
  score: number;
}
