# ポートフォリオサイト — 公開手順

## ファイル構成

    index.html        トップ（Work一覧）
    profile.html      About me
    work.html         Work詳細（?w=01 〜 06 で切り替え）
    css/industry.css  デザイントークン（配色・フォント・共通パーツ）
    css/style.css     このサイトのスタイル
    js/data.js        作品データとスナップショットのキャプション
    js/main.js        描画・スクロール演出・ホバー再生
    favicon.svg       ファビコン（ブラウザのタブに出るアイコン）
    assets/           画像・動画

## さくらサーバーへのアップロード

1. さくらのコントロールパネル →「ファイルマネージャー」を開く
2. `www` フォルダを開く
3. この `site` フォルダの中身をすべてアップロード
   （`site` フォルダ自体ではなく、中身を `www` 直下に置く）
4. ブラウザで契約ドメインを開いて確認

FTPソフト（FileZilla / Cyberduck など）を使う場合も、
接続先を `www` にして同じように中身を転送します。

## 修正するとき

- 作品の文章を直す → `js/data.js`
- 配色やフォントを変える → `css/industry.css` の先頭の変数
- レイアウトや余白 → `css/style.css`
- 公開URLが決まったら → `js/main.js` の「View Site — 準備中」を
  `<a href="...">View Site</a>` に置き換え

## 画像について

スナップショット（Profile下部）の6枚は解像度が低めです。
モーダルで拡大表示するため、900×900px 以上での差し替えを推奨します。
