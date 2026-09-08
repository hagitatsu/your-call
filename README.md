# YOUR CALL ― 立ち位置投票（画面）

コゥ・ラーナーが端末で A/B/C… を選び、シェルパがボタン1つで全員の結果と「考えの変化」を1画面に出すサイト。
この `web/` フォルダが GitHub Pages で公開されている画面。データは Google Apps Script（`../Code.gs`）が預かる。

- 公開URL（コゥ・ラーナー用）: https://hagitatsu.github.io/your-call/
- シェルパ用: https://hagitatsu.github.io/your-call/?mode=sherpa

## 単元が変わったら
`config.js` だけ書き換えて push する。
- `unit`: 単元ID（半角英数とハイフン）。変えると票が混ざらない
- `titleEn` / `titleJa` / `tagline` / `label`: 画面の文言
- `options`: 選択肢（A〜D、2〜4個）
- `rounds`: ラウンド名（例: はじめ／話し合ったあと）

## なぜこの構成か
13歳未満のGoogleアカウントでログインした端末では Apps Script のウェブアプリ画面が開けない。
画面を GitHub Pages に置き、Apps Script へは cookie を送らない fetch で通信することで、ログイン状態に関係なく使える。
