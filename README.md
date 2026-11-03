# 東暦IT / torekiIT

東暦世界のIT案内とモンサンパス公式サイトです。

- `index.html` — IT案内のメインページ
- `mosanpas.html` — モンサンパス公式サイト（ファイル名は指定どおり）
- `lunade.html` — ブラウザで操作できるLunade OSプレビュー
- `assets/` — 共通スクリプト・各ページのCSS・アイコン
- `lang/it/{ja,en}.lang` — IT案内の翻訳辞書（JSON）
- `lang/monsanpas/{ja,en}.lang` — モンサンパスの翻訳辞書（JSON）
- `setting.json` — 今回確定した家族・OS・通信の設定

日本語と英語に対応。未選択時はブラウザ言語を使い、選択を保存します。両ページは相対リンクで移動できます。

静的サイトなのでビルド不要です。ローカルではHTTPサーバー経由で開いてください。GitHub Pagesでは main ブランチの / (root) を公開元にできます。

## 確定設定

家族・人物情報は和温陣国公式サイトの公開資料で管理します（Waon-Jinkoku/public-people.json）。企業サイトでは個人の家族情報を掲載しません。

モンサンパス企業群は東暦IT産業の49％を担い、Lunade OS・PC・通信環を手がけます。Womiz OSは西暦のLinuxに近い立場を持つ独立した開発文化であり、モンサンパス所有ではありません。

元のWorld Portal内の2ページから移行しました。実在製品の販売やOSの配布はありません。


PC製品名はRevolutio。Lunade OSプレビューは文書のローカル保存、電卓、ウィンドウ操作、外観設定に対応します。衛星接続表示はシミュレーションです。
