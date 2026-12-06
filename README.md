# x0raki.github.io

らきむぼん / 間間闇の公開プロフィールサイトです。

小説、Webツール、AI-assisted music project「awAI mayami」、好きなものへの入口をまとめています。

[https://x0raki.github.io/](https://x0raki.github.io/)

## Pages

| Page | Description |
| --- | --- |
| [`index.html`](./index.html) | プロフィール、創作、音楽、Webツール、外部リンク |
| [`toybox.html`](./toybox.html) | 小説、映画、音楽など、具体的な好きなものの棚 |
| [`boundary.html`](./boundary.html) | 「境界生成的な固有意識観」を記した隠しページ |
| [`conditions.html`](./conditions.html) | 「意識の成立条件」を記した、境界ページに続く隠しページ |

## Structure

```text
.
├── assets/
│   ├── favicon.svg
│   ├── threshold-room.png
│   ├── threshold-corridor.jpg
│   └── threshold-atrium.jpg
├── boundary.html
├── boundary.js
├── conditions.html
├── index.html
├── scene.js
├── script.js
├── scripts/
│   └── prepare-sites.mjs
├── style.css
├── theme.js
└── toybox.html
```

フレームワークやビルド工程は使っていません。HTML / CSS / JavaScriptをGitHub Pagesからそのまま配信します。本文とリンクはJavaScriptを無効にした環境でも読めます。JavaScriptはトップページの風景選択、隠し演出、隠しページの境界線、全ページ共通の配色切り替えに使用しています。

## Local preview

```sh
python3 -m http.server 4173
```

ブラウザで `http://127.0.0.1:4173/` を開きます。

## Updating content

- プロフィール、代表作、音楽、Webツール、リンク: [`index.html`](./index.html)
- 好きなものの一覧: [`toybox.html`](./toybox.html)
- 境界生成的な固有意識観: [`boundary.html`](./boundary.html)
- 意識の成立条件: [`conditions.html`](./conditions.html)
- レイアウトとビジュアル: [`style.css`](./style.css)
- トップページの風景選択: [`scene.js`](./scene.js)
- トップページの隠し演出: [`script.js`](./script.js)
- 隠しページの境界線と計器表示: [`boundary.js`](./boundary.js)
- 全ページ共通の配色切り替え: [`theme.js`](./theme.js)

`script.js` を更新した場合は、`index.html` 末尾にあるクエリ文字列も更新し、ブラウザキャッシュを切り替えます。

`style.css` を更新した場合も、全4ページのCSS参照のクエリ文字列を揃えて更新します。

`theme.js` を更新した場合も、全4ページの参照クエリを揃えて更新します。初回は端末の配色設定に合わせ、手動で選んだ配色は `localStorage` に保存します。

### 改行・余白を保つために

本文の改行と余白には、画面幅に合わせた個別の調整があります。HTMLの整形やCSSの共通化では、次の指定を保ちます。

- トップの風景は画面幅いっぱいに表示し、下端を紙色（`--paper`）へ溶かしています。溶かす位置は `.hero-image` の `--fade-a`〜`--fade-d` で、620px以下では画像の高さと合わせて変えています。ダークモードの暗さはフィルターではなく `--scene-tint` の層で加えています。フィルターを使うと、溶かした先の紙色まで暗くなり、境目が出ます。
- トップの名前は `h1 > span` で「らきむぼん」と「/ 間間闇」に分け、620px以下で2行にしています。
- 文字の役割は `style.css` の変数で分けています。名前・見出し・考察の強調は `--font-display`（明朝）、本文と一覧は `--font-body`（ゴシック）、番号と短い英字ラベルは等幅です。明朝は全4ページでGoogle FontsのShippori Mincho（400・500）を読み込み、読み込めない環境ではヒラギノ明朝や游明朝に戻ります。
- 紹介文は `.lead > span` で行を分け、各行の語句を `.semantic-unit` で囲んで、語句の途中で折り返さないようにしています。音楽紹介の `.semantic-unit` も同じ役割です。媒体名の `<br />` は意図した改行を作っています。
- 館内案内は01〜07の番号付き一覧で、04番の行は意図して空けています。マウスを乗せても反応しませんが、キーボード操作ではフォーカスが入ります。
- プロフィールと詳細欄は、広い画面では見出し列を140px、列間を24pxに揃えています。620px以下では1列になります。館内案内は、広い画面では見出し列240pxと一覧の2列で、920px以下では1列になります。
- リンクと「好きなもの」は、カードではなく罫線で区切った一覧です。リンクは広い画面で2列、920px以下で1列になり、上下の罫線は列数に合わせて `.link-list` で引き直しています。
- 行にマウスを乗せたときの薄いピンク（`--glow`）は、館内案内・作品やツールの一覧・おもちゃ箱の目次だけに使っています。ほかの場所にピンクを足すときは、この役割と重ならないか確かめます。
- おもちゃ箱のカテゴリ目次は見出しの下の帯で、広い画面ではヘッダーの下（72px）に、620px以下では画面上端に固定されます。各カテゴリの `scroll-margin-top` は、この帯の高さに合わせています。
- 好きな映画は好きな順の番号付きリスト（`ol.ranked-list`）です。順位はCSSのカウンターで振っているので、並べ替えるときは `<li>` の順番だけを変えます。
- 二つの考察ページとも、強調したい段落に `boundary-emphasis` クラスを付けます。
- 隠しページは「閉館後の04号室」として、サイトの配色設定にかかわらず夜の配色で表示します。配色切り替えボタンは置かず、`theme-color` には `data-fixed` を付けて `theme.js` に上書きさせません。
- 開いた直後は、昼の紙色が一度ちらついてから消えます（`.boundary-page::after`）。動きを減らす設定では、この演出を表示しません。
- `boundary.html` では、本文を読み進めた割合に応じて、赤い線が一本の輪郭を描いていきます。本文を読み終えると輪郭が閉じ、内側にかすかな桃色が灯ります。上へ戻ると輪郭は再び開きます。左の計器は、境界（open / closed）、持続（滞在時間）、履歴（読んだ割合）を表示します。
- `conditions.html` では、余白に置いた12個の小さな輪郭が、読み進めるごとに順番に閉じます。計器の「主体」は最後まで「未計数」のままです。本文の「まだ意識として数えたことのない内側」に合わせた表示なので、数値を入れないでください。
- 920px以下では、計器を画面下端の帯として固定します。
- トップページの隠し導線は、館内案内の空いた04番の行です。境界ページへつながり、二つの考察は末尾のリンクで行き来できます。両ページに `noindex, nofollow` を指定しています。
- 隠し演出は、ヘッダーの `x0raki` マークを3回クリックすると始まります。演出中の人影は風景ごとに床の位置を `--figure-right` と `--figure-bottom` で指定しています。
- 隠し演出の文言には、`script.js` がプロフィール項目の順序や館内案内のリンク先で指定している箇所があります。項目を並べ替える場合は、通常表示と演出中の両方を確認します。

表示を変更するときは、同じ風景・配色・画面幅で変更前後を比較します。全4ページのライト／ダーク表示を、320・390・768・1280pxと、レイアウトが切り替わる620／621・920／921pxで確認します。横にはみ出していないことに加え、語句の折り返し、カード内の余白、罫線、詳細欄の展開も見ます。

配色の切り替えと再読み込み後の保持、キーボードでの移動、`x0raki` マークの3回クリックによる演出とEscapeキーでの復帰も確認します。JavaScript無効時の本文・リンクと、追加の風景画像を読み込めない場合の部屋への復帰は、関連する処理を変更した際に確認します。

## Publishing

`main` ブランチが公開元です。変更をpushするとGitHub Pagesへ反映されます。`.nojekyll` は、Jekyllの変換を介さない静的サイトであることを明示しています。

### ChatGPT Sites mirror

[ChatGPT Sitesのミラー](https://profile.x0raki.chatgpt.site) は、このリポジトリのページ・画像・配色切り替え・隠し演出を同じソースから反映する構成です。

更新元はこのリポジトリ直下のHTML / CSS / JavaScriptと `assets/` です。Sites側だけを直接編集すると差分が生じるため、両方へ反映する変更は先に更新元へ適用します。

```sh
node scripts/prepare-sites.mjs --origin https://profile.x0raki.chatgpt.site
```

このコマンドは4ページと配信用の素材を `.sites-profile/dist/` へコピーします。ページを追加するときは、`scripts/prepare-sites.mjs` の `pages` も更新します。Sites版の `og:url` と `og:image` はSitesのURLに合わせ、`canonical` はGitHub Pagesを指します。

`.sites-profile/` はGitHub側のGit管理から除外したSites専用チェックアウトです。`.sites-profile/.openai/hosting.json` に既存Siteの識別子と配信設定を保持し、Sitesの保存先では公開版のソースを履歴管理しています。

準備コマンドだけではSitesの公開内容は変わりません。更新するときは、このチェックアウトを使って既存Siteのソースを同期し、公開アーカイブ付きのバージョンを保存して、そのバージョンを公開します。新しいSiteを作り直す必要はありません。GitHub PagesへのpushとSitesへの公開は別の操作です。

## Public repository policy

このリポジトリには、公開してよい文章、画像、リンクだけを置きます。秘密鍵、APIキー、非公開の連絡先、住所、詳細な生年月日、制作途中の私的資料は含めません。

## Rights

Copyright © 2026 x0raki. All rights reserved.

コード、文章、画像の再利用を許諾するオープンソースライセンスは設定していません。詳しくは [`LICENSE`](./LICENSE) を参照してください。

## Top-page scenes

トップページを開くたびに、部屋・回廊・中庭の3種類から風景を選び、背景色も合わせます。閲覧中の自動切り替えはありません。sessionStorageが利用できる場合、同じタブでは直前の風景を避けます。保存不可でもランダム選択は動作します。JavaScript無効時と追加画像の読み込み失敗時は従来の部屋を表示します。SNSカード画像は従来のまま固定です。

`scene.js` 更新時はトップページの参照クエリも更新してください。追加2画像は組み込みimagegenで生成しました。生成プロンプトは [`assets/scene-prompts.md`](./assets/scene-prompts.md) に記録しています。
