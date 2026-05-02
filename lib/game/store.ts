'use client';
import { create } from 'zustand';
import { actions } from './actions';
import { rollEvent } from './events';
import { ExpressionKey, GameState } from './types';

const key = 'gyaru-vtuber-save';

const initial: GameState = {
  stats: { day: 1, fanCount: 0, subscribers: 0, revenue: 0, mental: 75, stamina: 80, buzz: 10, flameRisk: 8, affection: 30, charm: 30, streamingSkill: 25, antiCount: 0 },
  unlocks: { outfits: ['default'], expressions: ['base', 'smile'], titles: [], achievements: [], gallery: ['base'], specialLines: [] },
  currentExpression: 'base', tutorialDone: false
};

type Store = GameState & {
  act: (id: string) => void;
  setExpression: (k: ExpressionKey) => void;
  toggleTutorial: () => void;
  save: () => void;
  load: () => void;
  reset: () => void;
};

const clamp = (n: number, min = 0, max = 9999999) => Math.max(min, Math.min(max, n));

export const useGameStore = create<Store>((set, get) => ({
  ...initial,
  act: (id) => set((s) => {
    const a = actions.find((x) => x.id === id); if (!a) return s;
    const stats = { ...s.stats };
    for (const [k, v] of Object.entries(a.effect)) stats[k as keyof typeof stats] = clamp((stats[k as keyof typeof stats] as number) + (v as number), 0, 10000000);
    stats.day += 1;
    const evt = rollEvent(stats.flameRisk);
    if (evt) for (const [k, v] of Object.entries(evt.effect)) stats[k as keyof typeof stats] = clamp((stats[k as keyof typeof stats] as number) + (v as number), 0, 10000000);
    stats.flameRisk = clamp(stats.flameRisk - 2, 0, 100);
    stats.mental = clamp(stats.mental, 0, 100); stats.stamina = clamp(stats.stamina, 0, 100);

    const unlocks = { ...s.unlocks };
    if (stats.charm >= 45 && !unlocks.expressions.includes('wink')) unlocks.expressions.push('wink');
    if (stats.affection >= 60 && !unlocks.expressions.includes('embarrassed')) unlocks.expressions.push('embarrassed');
    if (stats.subscribers >= 1000 && !unlocks.outfits.includes('streamingOutfit')) unlocks.outfits.push('streamingOutfit');
    if (stats.revenue >= 100000 && !unlocks.achievements.includes('初100K売上')) unlocks.achievements.push('初100K売上');
    if (stats.fanCount >= 5000 && !unlocks.titles.includes('ネオンの姫')) unlocks.titles.push('ネオンの姫');

    return { ...s, stats, unlocks, lastResult: `${a.name}を実行！`, lastEvent: evt ? `${evt.name}: ${evt.text}` : 'イベントなし' };
  }),
  setExpression: (k) => set({ currentExpression: k }),
  toggleTutorial: () => set((s) => ({ tutorialDone: !s.tutorialDone })),
  save: () => localStorage.setItem(key, JSON.stringify(get())),
  load: () => { const raw = localStorage.getItem(key); if (raw) set(JSON.parse(raw)); },
  reset: () => set(initial)
}));
