import { GameStats } from './types';

export type ActionDef = { id: string; name: string; desc: string; effect: Partial<GameStats> };

export const actions: ActionDef[] = [
  { id: 'chat', name: '雑談配信', desc: '安定してファン増', effect: { fanCount: 100, subscribers: 40, stamina: -10, mental: -4, affection: 5, buzz: 4 } },
  { id: 'game', name: 'ゲーム配信', desc: '登録者とスキル上昇', effect: { fanCount: 130, subscribers: 55, stamina: -14, streamingSkill: 4, buzz: 6 } },
  { id: 'asmr', name: 'ASMR風ファンサ配信', desc: '魅力/収益UP、炎上リスク微増', effect: { revenue: 10000, affection: 10, charm: 4, stamina: -16, flameRisk: 6, mental: -5 } },
  { id: 'sing', name: '歌配信', desc: '話題性と好感度UP', effect: { fanCount: 120, subscribers: 45, buzz: 9, affection: 6, stamina: -13 } },
  { id: 'sns', name: 'SNS投稿', desc: '話題性UP', effect: { buzz: 12, fanCount: 60, flameRisk: 5 } },
  { id: 'shorts', name: 'ショート動画投稿', desc: '拡散狙い', effect: { buzz: 15, subscribers: 70, stamina: -5, flameRisk: 4 } },
  { id: 'lesson', name: 'レッスン', desc: 'スキル育成', effect: { streamingSkill: 8, stamina: -12, mental: -6 } },
  { id: 'visual', name: 'ビジュアル研究', desc: 'charm向上', effect: { charm: 7, affection: 4, stamina: -7 } },
  { id: 'outfit', name: '衣装調整', desc: '魅力と話題性UP', effect: { charm: 6, buzz: 7, revenue: -3000 } },
  { id: 'rest', name: '休息', desc: '体力回復', effect: { stamina: 22, mental: 10, buzz: -3 } },
  { id: 'care', name: 'メンタルケア', desc: 'メンタル回復', effect: { mental: 20, stamina: 8, revenue: -1000 } },
  { id: 'collab', name: 'コラボ対応', desc: '登録者増だが疲労', effect: { subscribers: 90, fanCount: 200, buzz: 10, stamina: -18, flameRisk: 3 } },
  { id: 'sponsor', name: '案件対応', desc: '収益増、好感度は揺れる', effect: { revenue: 25000, mental: -8, affection: -3, flameRisk: 5 } }
];
