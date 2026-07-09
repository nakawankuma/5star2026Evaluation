# 5★STAR GP 2026

## ブロック構成

`script.js` 冒頭の `blockDefinitions` により、2ブロック制と4ブロック制を切り替えられます。

- 2ブロック: 各ブロック上位2名が準決勝へ進出
- 4ブロック: 各ブロック1位が準決勝へ進出

4ブロックにする場合は、A・Bと同じ形式でC・Dの定義を追加してください。各ブロックには一意な
`id`、表示用の `title`、`color`、`className`、一意なIDを持つ `players` を指定します。
色には `red`、`blue`、`green`、`purple` を利用できます。
試合日程を表示する場合は `matchSchedules` に同じキー形式で追加します。
