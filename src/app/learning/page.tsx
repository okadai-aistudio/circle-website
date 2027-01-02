import PageHeading from "@/components/page-heading";
import registry from "@/data/.projects.generated.json";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "/learning/",
  "岡大AIStudioの学習案内。GitHub入門、C言語とC++の公開ロードマップ、競技プログラミングの始め方を紹介します。",
  "学習",
);

const sections = [
  { id: "approach", label: "学び方" },
  { id: "github", label: "GitHub入門" },
  { id: "c", label: "C言語" },
  { id: "cpp", label: "C++" },
  { id: "atcoder", label: "AtCoder" },
];

function publicLearningFile(path: string) {
  return `https://github.com/okadai-aistudio/projects/blob/${registry.revision}/learning/${path}`;
}

export default function Learning() {
  return (
    <>
      <PageHeading title="学習" description="AIを活用したWeb開発の進め方と、希望者向けの基礎学習を紹介します。" />
      <nav className="container learning-index" aria-label="学習ページ内の案内">
        {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section className="content-section" id="approach">
        <div className="container split-layout">
          <h2>学び方</h2>
          <div className="prose">
            <p>まず「誰が何をできるようにしたいか」を一文にします。次に、AIに画面案を出してもらい、一つの操作を試せるところまで作ります。例えば入力フォームなら、何も入力せずに送信したときの動きも確認しましょう。</p>
            <p>試作品を人に触ってもらい、説明なしで使えたかを聞いてみましょう。迷ったところを一つ直して、もう一度試します。C言語やC++の学習は任意です。</p>
          </div>
        </div>
      </section>

      <section className="content-section tinted" id="github">
        <div className="container split-layout">
          <h2>GitHub入門</h2>
          <div className="prose">
            <p>GitHubでは、コードや企画メモをまとめ、変更を記録できます。見学・相談はGitHubアカウントなしでも参加できます。</p>
            <dl className="organization-details learning-terms">
              <dt>アカウント</dt><dd>自分でファイルを編集したり共同作業したりするための利用者登録です。</dd>
              <dt>リポジトリ</dt><dd>制作物のファイルと変更履歴をまとめて置く場所です。</dd>
              <dt>Markdown</dt><dd>文章に見出しや箇条書きをつける書き方です。まずは README.md に短い説明を書いてみましょう。</dd>
              <dt>コミット</dt><dd>変更をひとまとまりとして記録します。メッセージに変更した内容を書きます。</dd>
              <dt>履歴</dt><dd>過去のコミットを開くと、いつ何を変更したか確認できます。</dd>
            </dl>
            <a href="https://docs.github.com/ja/get-started/start-your-journey/hello-world" className="text-arrow">GitHub公式入門 →</a>
          </div>
        </div>
      </section>

      <section className="content-section" id="c">
        <div className="container learning-roadmap">
          <div className="section-top">
            <h2>C言語カリキュラム</h2>
            <p>ロードマップ公開中。各章の学習範囲と実践・到達目標の目安を掲載しています。詳しい教材は整備中です。</p>
          </div>
          <ol className="chapter-list" role="list">
            {registry.learning.c.map(({ id, topics, goal, examples }) => (
              <li key={id}>
                <h3>{id}</h3>
                <div>
                  <p className="chapter-topics">{topics}</p>
                  <p className="chapter-goal">実践・目標　{goal}</p>
                  {examples.map((path, index) => (
                    <a key={path} className="text-arrow" href={publicLearningFile(path)}>
                      {id}の学習成果例{examples.length > 1 ? ` ${index + 1}` : ""} →
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="page-footnote">学習成果例は、メンバーが公開したプログラムや演習の記録です。</p>
          <div className="action-group section-link">
            <a href={publicLearningFile("curriculum/c/README.md")} className="text-arrow">C言語ロードマップの原本 →</a>
            <a href={publicLearningFile("c/README.md")} className="text-arrow">C言語の公開成果物一覧 →</a>
          </div>
        </div>
      </section>

      <section className="content-section tinted" id="cpp">
        <div className="container learning-roadmap">
          <div className="section-top">
            <h2>C++ロードマップ</h2>
            <p>章構成の草稿を公開中です。標準ライブラリ、クラス、所有権など、C++での設計や実装の考え方を学びます。</p>
          </div>
          <ol className="chapter-list" role="list">
            {registry.learning.cpp.map(({ id, topics }) => (
              <li key={id}>
                <h3>{id}</h3>
                <p className="chapter-topics">{topics}</p>
              </li>
            ))}
          </ol>
          <a href={publicLearningFile("curriculum/cpp/README.md")} className="text-arrow section-link">C++ロードマップの原本 →</a>
        </div>
      </section>

      <section className="content-section" id="atcoder">
        <div className="container split-layout">
          <h2>AtCoder</h2>
          <div className="prose">
            <p>競技プログラミングでは、条件に合う解き方を考えてプログラムを提出します。AtCoderはその問題を練習したり、コンテストに参加したりできるサービスです。</p>
            <ol className="join-steps learning-steps">
              <li>AtCoderのアカウントを登録する。</li>
              <li>コンテスト一覧から参加する回を探し、参加登録する。</li>
              <li>問題を読み、自分で考えた解き方をコードにして動かす。</li>
              <li>コードを提出して、採点結果を確認する。</li>
              <li>終了後に結果や解説を読み、別の解き方やつまずいた点を復習する。</li>
            </ol>
            <p>まずは過去問から試せます。コンテスト開催中は、生成AIや情報共有などについて各大会のルールに従ってください。</p>
            <div className="action-group">
              <a href="https://atcoder.jp/" className="text-arrow">AtCoder公式サイト →</a>
              <a href="https://info.atcoder.jp/overview/contest/intro" className="text-arrow">公式の初心者向け案内 →</a>
              <a href="https://info.atcoder.jp/overview/contest/rules" className="text-arrow">コンテスト中のルール →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
