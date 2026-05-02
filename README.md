# AI Gyaru VTuber Sim (MVP)

ブラウザで遊べる、成人女性ギャルVTuber育成ゲームのMVPです。  
プレイヤーはプロデューサーとして、配信・SNS・衣装・メンタル管理を行い、人気VTuberに育てます。

## 採用タイトル
候補:
1. ネオン・ギャルプロデューサー（採用）
2. ギャル配信伝説
3. ミラプロジェクト
4. Neo☆FanSpark

## 主人公設定
- 名前: 姫乃ミラ (22歳 / 成人女性)
- 性格: 明るく距離感近め、少し小悪魔、でも努力家
- 配信スタイル: 雑談・ゲーム・歌・ファンサ系（一般向け）

## 技術スタック
- Next.js + TypeScript
- Tailwind CSS
- Zustand
- localStorage 保存
- OpenAI Images API (`gpt-image-2` デフォルト、`OPENAI_IMAGE_MODEL`で切替)

## セットアップ
```bash
npm install
npm run dev
```

### 環境変数
`.env.local` を作成:
```bash
OPENAI_API_KEY=sk-...
OPENAI_IMAGE_MODEL=gpt-image-2
NEXT_PUBLIC_IMAGE_GEN_ENABLED=true
```

- APIキーが無いと生成APIは `400` を返します。
- その場合もプレースホルダー画像でゲームはプレイ可能です。

## 画像生成機能
`/api/generate-image` で以下差分を生成できます。
- base portrait
- smile
- wink
- embarrassed
- streaming outfit

生成画像は `public/generated/` に保存され、ゲーム画面から表示できます。

プロンプトは `data/imagePrompts.ts` で管理しており、ネガティブ指定（nude / underage など）も含みます。

## 実装済みMVP要素
- タイトル画面的ヒーロー領域
- メイン育成画面
- ステータス表示
- 行動選択UI
- 結果表示
- イベント抽選
- 実績/解放要素
- ギャラリー
- 画像生成画面
- セーブ/ロード/リセット
- 簡易チュートリアル

## 注意 / 未検証
- この環境では実APIキー未投入のため、Images API の実行成功は未検証です。
- ただし API route 実装とファイル保存処理はコード上で実装済みです。
