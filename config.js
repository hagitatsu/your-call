// ============================================================
// YOUR CALL 設定ファイル ― 単元ごとにここだけ書き換える
// ============================================================
window.YOUR_CALL_CONFIG = {
  // データを預かる Apps Script のURL（変えない）
  apiUrl: "https://script.google.com/macros/s/AKfycbzPgzNDx2n0FNE19VpDqACAYRkNd9Lp4YvrrMZShq3Gbilq5w2JqEKNQkIla6BRpBkD/exec",

  // 単元ID。半角英数とハイフンだけ。単元が変わったら変える（票が混ざらない）
  unit: "shuri-2026-09",

  // 画面の文言
  label: "考える",                          // 左上の小さなラベル
  titleEn: ["Your", "Call"],               // 英語の大見出し（2行）
  titleJa: "あなたが復元の<em>責任者</em>なら、どうする？",  // <em>で囲むと赤
  tagline: "どこに立つ？ 理由も言えるように。途中で動いてOK。",
  rounds: { 1: "はじめ", 2: "話し合ったあと" },

  // 選択肢（2〜4個。キーは A,B,C,D）
  options: {
    A: { title: "1992年の姿にそっくり戻す", sub: "みんなが見てきた首里城" },
    B: { title: "もっと昔の琉球王国時代に近づける", sub: "今回の「令和の復元」の方針" },
    C: { title: "燃えない材料や新しい技術でもっと良くする", sub: "二度と燃えないように" },
  },
};
