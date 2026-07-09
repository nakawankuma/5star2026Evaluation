# 5★STAR GP 2026

## ブロック構成

`script.js` 冒頭の `blockDefinitions` により、2ブロック制と4ブロック制を切り替えられます。

- 2ブロック: 各ブロック上位2名が準決勝へ進出
- 4ブロック: 各ブロック上位3名、計12名が進出（各1位は初戦シード）

現在は RED STARS-A、RED STARS-B、BLUE STARS-A、BLUE STARS-B の4ブロック構成です。
各ブロックには一意な `id`、表示用の `title`、`color`、`className`、一意なIDを持つ
`players` を指定します。
色には `red`、`blue`、`green`、`purple` を利用できます。
試合日程を表示する場合は `matchSchedules` に同じキー形式で追加します。

## 決勝トーナメント構成

`script.js` の `tournamentDefinitions` が決勝トーナメントのデータです。各試合の
`inputs` には `{ qualifier: [ブロック番号, 順位] }` または
`{ winner: '前の試合ID' }` を指定します。ラウンド数、組み合わせ、シード、日付・会場は
このデータの変更だけで組み替えられます。
`tournamentDefinition` はダウンロードJSONにも含まれ、アップロード時にその構成を復元します。

4ブロック版は Red A / Red B / Blue A / Blue B の順でブロックを定義し、画像と同じく
左右それぞれ「2位対3位の勝者が1位と対戦」する12名トーナメントに設定しています。
