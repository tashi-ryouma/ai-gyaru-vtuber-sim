'use client';
import { useMemo, useState } from 'react';
import { actions } from '@/lib/game/actions';
import { useGameStore } from '@/lib/game/store';
import { heroine } from '@/data/character';
import { ExpressionKey } from '@/lib/game/types';

const titles = ['ネオン・ギャルプロデューサー', 'ギャル配信伝説', 'ミラプロジェクト', 'Neo☆FanSpark'];

export default function HomePage() {
  const game = useGameStore();
  const [tab, setTab] = useState<'main'|'unlock'|'gallery'|'generator'>('main');
  const [generated, setGenerated] = useState<Record<string,string>>({});
  const [msg, setMsg] = useState('');
  const imageGenEnabled = process.env.NEXT_PUBLIC_IMAGE_GEN_ENABLED === 'true';
  const title = useMemo(() => titles[0], []);

  const src = generated[game.currentExpression] || `/placeholders/${game.currentExpression}.svg`;

  const generate = async (expression: ExpressionKey) => {
    const r = await fetch('/api/generate-image', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ expression }) });
    const j = await r.json();
    if (!r.ok) return setMsg(`生成失敗: ${j.error}`);
    setGenerated((s) => ({ ...s, [expression]: j.path }));
    setMsg(`${expression} を生成しました`);
  };

  return (
    <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-4">
      <section className="glass rounded-2xl p-4">
        <h1 className="text-3xl font-bold text-neonPink">{title}</h1>
        <p>主人公: {heroine.name}（{heroine.age}歳・成人女性）</p>
        <p className="text-sm opacity-90">{heroine.profile}</p>
      </section>

      <nav className="flex gap-2 flex-wrap">{['main','unlock','gallery','generator'].map((t) => <button key={t} onClick={() => setTab(t as any)} className="px-3 py-1 rounded bg-neonPurple/40">{t}</button>)}</nav>

      {tab === 'main' && <div className="grid md:grid-cols-3 gap-4">
        <section className="glass p-3 rounded-xl"><img src={src} alt="mira" className="rounded-xl w-full"/><div className="mt-2 flex gap-2 flex-wrap">{game.unlocks.expressions.map((e) => <button key={e} className="px-2 py-1 bg-black/40 rounded" onClick={() => game.setExpression(e)}>{e}</button>)}</div></section>
        <section className="glass p-3 rounded-xl md:col-span-2"><h2 className="font-bold">ステータス Day {game.stats.day}</h2><div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm mt-2">{Object.entries(game.stats).map(([k,v]) => <div key={k} className="bg-black/30 rounded p-2">{k}: <b>{v}</b></div>)}</div>
          <div className="mt-3 text-neonPink">{game.lastResult} / {game.lastEvent}</div>
          <div className="mt-3 grid md:grid-cols-2 gap-2">{actions.map((a) => <button key={a.id} onClick={() => game.act(a.id)} className="text-left p-2 rounded bg-white/10 hover:bg-white/20"><b>{a.name}</b><div className="text-xs opacity-80">{a.desc}</div></button>)}</div>
          <div className="mt-3 flex gap-2 flex-wrap"><button onClick={game.save} className="bg-green-600 px-3 py-1 rounded">Save</button><button onClick={game.load} className="bg-blue-600 px-3 py-1 rounded">Load</button><button onClick={game.reset} className="bg-red-600 px-3 py-1 rounded">Reset</button></div>
        </section>
      </div>}

      {tab === 'unlock' && <section className="glass p-4 rounded-xl"><h2>実績/解放</h2><pre>{JSON.stringify(game.unlocks, null, 2)}</pre></section>}
      {tab === 'gallery' && <section className="glass p-4 rounded-xl"><h2>ギャラリー</h2><div className="grid grid-cols-2 md:grid-cols-5 gap-3">{(['base','smile','wink','embarrassed','streamingOutfit'] as ExpressionKey[]).map((k)=><img key={k} src={generated[k] || `/placeholders/${k}.svg`} alt={k} className="rounded"/>)}</div></section>}
      {tab === 'generator' && <section className="glass p-4 rounded-xl space-y-2"><h2>画像生成</h2><p className="text-sm">OPENAI_API_KEY がない場合は失敗し、プレースホルダーで遊べます。</p><div className="flex gap-2 flex-wrap">{(['base','smile','wink','embarrassed','streamingOutfit'] as ExpressionKey[]).map((k)=><button key={k} onClick={()=>generate(k)} disabled={!imageGenEnabled} className="px-3 py-1 rounded bg-neonPink/50 disabled:opacity-40">{k} 生成</button>)}</div><p>{msg}</p></section>}

      {!game.tutorialDone && <section className="glass p-4 rounded-xl"><h2>チュートリアル</h2><p>行動を選んでDayを進め、ファン・収益・好感度を伸ばしつつ、メンタルと炎上リスクを管理しよう！</p><button onClick={game.toggleTutorial} className="mt-2 bg-neonPurple px-3 py-1 rounded">OK</button></section>}
    </main>
  );
}
