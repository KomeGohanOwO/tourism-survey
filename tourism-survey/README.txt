観光スケジュール比較ページ（GitHub Pages用）

■ 使い方
1. このフォルダ内の images フォルダにルート画像を入れます。
   ファイル名は route-a.png ～ route-e.png にしてください。
   JPEGの場合は routes-data.js の image の拡張子も .jpg に変更します。

2. js/routes-data.js を編集します。
   - totalTime：総所要時間
   - distance：移動距離
   - spots：訪問スポット名、時刻・滞在時間、外部リンクURL
   A～Eそれぞれの仮データを実際のルート情報に置き換えてください。

3. GitHubにリポジトリを作成し、このフォルダ内のファイルをアップロードします。

4. GitHubリポジトリの Settings → Pages → Build and deployment で
   Deploy from a branch を選び、main / (root) を指定して保存します。

5. 公開URLは通常、次の形式です。
   https://ユーザー名.github.io/リポジトリ名/

■ ページURL
個別：
  routes/a.html
  routes/b.html
  routes/c.html
  routes/d.html
  routes/e.html

比較：
  routes/ab.html
  routes/ac.html
  routes/ad.html
  routes/ae.html

■ 注意
- このテンプレートのスポット名・時刻・距離は仮のサンプルです。必ず実際の値に置き換えてください。
- 外部リンクは各スポットの公式サイトや観光案内ページに変更してください。
- GitHub Pagesで公開した内容は、URLを知っている人などが閲覧できる公開ページです。個人情報や非公開情報を掲載しないでください。
