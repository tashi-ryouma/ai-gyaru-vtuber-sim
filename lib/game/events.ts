import { GameStats } from './types';

const events = [
  { name: 'バズる', text: '切り抜きが急上昇！', effect: { fanCount: 500, subscribers: 300, buzz: 15 } },
  { name: '炎上しかける', text: '言葉尻が誤解されかけた…', effect: { flameRisk: 12, mental: -10, affection: -8 } },
  { name: '体調不良', text: '無理がたたってダウン。', effect: { stamina: -20, mental: -8 } },
  { name: '神ファンサ', text: '神対応が話題に！', effect: { affection: 16, fanCount: 260, revenue: 8000 } },
  { name: '切り抜き拡散', text: 'ショートが海外にも拡散。', effect: { subscribers: 220, buzz: 12 } },
  { name: 'アンチコメント増加', text: '荒らしが増えて消耗…。', effect: { mental: -12, flameRisk: 8, antiCount: 30 } },
  { name: 'スパチャフィーバー', text: '記念日でもないのに祭り！', effect: { revenue: 40000, affection: 6 } },
  { name: '衣装変更イベント', text: '新衣装発表で沸騰！', effect: { charm: 8, buzz: 10 } },
  { name: '記念配信イベント', text: '節目配信で一体感MAX。', effect: { fanCount: 300, subscribers: 150, affection: 12 } }
];

export const rollEvent = (flameRisk: number) => {
  const threshold = Math.min(55, 15 + Math.floor(flameRisk / 3));
  if (Math.random() * 100 > threshold) return null;
  return events[Math.floor(Math.random() * events.length)];
};
