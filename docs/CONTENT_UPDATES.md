# 月間活動予定と制作物の更新

制作物、プログラム、デザイン、設定の変更は作業ブランチで変更し、PRでレビューを受けます。本番反映は責任者の公開承認後に行います。開発の流れは [AI_WORKFLOW.md](AI_WORKFLOW.md) を参照してください。

## 月間活動予定

1. 日時・場所が読める月間予定画像を作成し、責任者が公開する内容を確認します。
2. 画像を `YYYY-MM.png`、`YYYY-MM.jpg`、`YYYY-MM.jpeg`、`YYYY-MM.webp` のいずれかに改名します。年月は4桁と2桁で、拡張子は実際の形式と同じ小文字にします。2026年11月の例は `2026-11.webp` です。
3. `git switch main` と `git pull --ff-only origin main` でローカルの `main` を最新にして、`public/schedules/` に画像を置きます。1か月につき1枚とし、過去分は保管します。同月を差し替える場合は、既存のファイル名と拡張子で上書きします。ビルドが年月と寸法を読み取ります。
4. `git add -- public/schedules/<画像ファイル名>` で対象画像をステージします。`git diff --cached --name-only` で活動予定画像だけであることを確認し、コミットして `git push origin main` を実行します。**責任者が公開内容を確認した画像だけの更新**に限り、`main` への直接 push を認めます。GitHubのルールで拒否された場合は、作業ブランチからPRを作成します。
5. Cloudflareのビルドが成功したら、[本番の活動ページ](https://okadai-aistudio.com/activities/#schedule) で対象年月を選び、画像と拡大表示を確認します。ビルドに失敗した場合は、ログに表示されたファイル名と理由を確認してから修正します。

今月分は日本時間の月替わりで切り替わり、未登録の場合は「準備中」と表示されます。登録した過去月や翌月も年月選択から確認できます。開催場所・日時の変更や中止は [公式X](https://x.com/okadaiaistudio) で案内します。

画像は `npm run build` で事前確認できます。GitHub Actions と Cloudflare のビルドでも同じ検証を実行します。

## 制作物

1. 制作者の公開同意を得て、氏名・画像・公開リンクの掲載範囲と画像の利用権を確認します。
2. [src/data/showcase.ts](../src/data/showcase.ts) の `showcase` に作品を追加します。`name`（作品名）、`description`（説明）、`category`（種別）、`creator`（公開用の制作者表記）、`url`（作品の公開URL）を設定します。個人制作・共同制作は `creator` で区別できます。
3. 公開リポジトリへのリンクを掲載する場合は `githubUrl` を指定します。

### 制作物の画像を登録・差し替えする

1. 公開承認済みの画像を `public/projects/` に置きます。WebP形式・1600×900px（16:9）を推奨します。
2. [src/data/showcase.ts](../src/data/showcase.ts) で対象作品の `image` に `src`（例 `/projects/example-work.webp`）、画像の内容を伝える `alt`、実際の幅 `width` と高さ `height`（px）を設定します。
3. 差し替え時は、新しい画像に合わせてURL・代替テキスト・寸法を確認します。ホームと制作物一覧に同じ画像が表示されます。縦長や横長の画像も16:9の枠内に全体を表示します。`image` を省略するとプレースホルダーが表示されます。
4. 画像とデータは同じPRに含めます。静的ビルド後に、両ページで作品情報・画像全体・関連リンクをPCとスマートフォンで確認します。

## PR前の確認

`npm ci`、`npm run typecheck`、`npm run build` を実行します。[READMEの静的出力確認手順](../README.md#検証と静的出力) に従い、PCとスマートフォンで更新したページを確認します。活動予定は年月選択・画像と拡大・公式Xへのリンクを、制作物は画像・制作者表記・リンクを確認します。月間予定の切り替えを試す際は、ブラウザのテスト用時計を日本時間の月末・月初に合わせて確認できます。

## プロジェクト募集

1. [プロジェクト登録・更新手順](https://github.com/okadai-aistudio/projects/blob/main/docs/project-policy.md#githubで登録更新する)に従い、GitHub上で概要・募集情報・一覧を更新してPRを作成します。運営者が公開範囲を確認して原本のPRをマージします。
2. [原本のコミット一覧](https://github.com/okadai-aistudio/projects/commits/main/)を開き、掲載するコミットの40桁のSHAをコピーします。公式サイトの [project-registry.ref](../project-registry.ref) をGitHubの鉛筆アイコンで開き、1行をそのSHAに書き換え、新しいブランチからPRを作成します。原本への更新だけではサイトの掲載内容は切り替わりません。
3. PRの **Checks** で `CI / static-build` の成功を確認します。差分をレビューし、ホームの募集欄、一覧、詳細、サイトマップ、スマートフォン幅での表示を確認します。エラーに原本のファイル名が出る場合は原本を修正し、修正を含むコミットのSHAを掲載PRに指定します。
4. 責任者の公開承認後に公式サイトのPRをマージし、本番の表示を確認します。掲載内容を元に戻す場合は参照先を直前のSHAに戻すPRを作成します。

本文・状態・役割・募集条件は原本を編集してください。紹介画像なしでも登録でき、ホーム・一覧・詳細では画像枠を出さず本文を表示します。

`npm run dev`・`npm run typecheck`・`npm run build` は指定した版の公開MarkdownをGitHubから読み込みます。開発・ビルド環境でGitHubへの接続が必要です。取得できない場合や一覧と本文の情報が一致しない場合はビルドが失敗します。サイト閲覧時にはGitHubへ接続しません。

### 紹介画像を登録・差し替えする

1. 公開承認済みの画像を `public/recruitment/` に置きます。WebP形式・1600×900px（16:9）を推奨します。
2. [src/data/project-images.json](../src/data/project-images.json) でプロジェクトのIDをキーに、画像のパス `src`、内容が伝わる代替テキスト `alt`、実際の寸法 `width` と `height`（px）を登録します。画像なしに切り替える場合は対象IDの項目を削除します。
3. 画像とデータの変更を同じPRに含め、PC・スマートフォンでホーム、一覧、詳細の画像と代替テキストを確認します。
