// ============================================================
// ZOO OR WILD? ― 線の上にコマを置く版（line.html）の設定ファイル
// 単元ごとにここだけ書き換える。Apps Script（データ側）は A/B/C 版と共通で、触らなくてよい
// ============================================================
window.LINE_CONFIG = {
  // データを預かる Apps Script のURL（A/B/C 版の config.js と同じ。変えない）
  apiUrl: "https://script.google.com/macros/s/AKfycbzPgzNDx2n0FNE19VpDqACAYRkNd9Lp4YvrrMZShq3Gbilq5w2JqEKNQkIla6BRpBkD/exec",

  // 単元ID。半角英数とハイフンだけ。単元が変わったら変える（データが混ざらない）
  unit: "zoo-2026-12",

  // 画面の文言
  label: "今日の問い",
  titleEn: ["Zoo or", "Wild?"],
  titleJa: "レッサーパンダにとって、しあわせなのは<em>どっち</em>？",
  tagline: "線の上にコマを置こう。考えが変わったら、いつでも動かしてOK。",

  // 線の両端と目盛り（1〜5）
  left:  { title: "動物園でくらす", sub: "安全・エサ・病院がある" },
  right: { title: "野生でくらす",   sub: "森で自分の力で生きる" },
  ticks: { 1: "動物園", 2: "どちらかといえば動物園", 3: "どちらとも", 4: "どちらかといえば野生", 5: "野生" },

  // 授業の段階（シェルパ画面のボタン）。1 は「はじめ」で固定。
  //   1 のあいだは、コマを動かすと「はじめ」の位置も一緒に変わる（置き直しOK）
  //   2 以降は「はじめ」が固定され、「いま」の位置だけが変わる
  phases: {
    1: "はじめ",
    2: "① はな子",
    3: "② 救われた鳥",
    4: "③ ライチョウ",
    5: "④ シャチ",
    6: "さいご",
  },

  // 色（テーマカラー: 森の深緑 × レッサーパンダの赤茶 × 金）
  colors: { ink: "#1E4535", accent: "#B4462A", gold: "#D9A520", paper: "#F7F2E7" },

  // ============================================================
  // ニュースカード（段階ごと）。コゥ・ラーナーは「ニュースを読む」で、いまの段階までのカードを読める。
  // シェルパ画面では、線の下に「いまの段階」のカードが大きく出る。
  //   kick: 小見出し（どこ・いつ）／title: 見出し／lead: 何があったか
  //   debate: 何が議論になったか（2つの言い分）。a・b の見出しと中身
  //   after: そのあと／q: 問い／q2: もっと深く（中等部の問い）
  //   photos: [{ src: 画像URL, alt: 説明, credit: 撮影者とライセンス, page: 元のページ }]  ※自由に使える写真だけ（1〜2枚）
//   videos: [{ id: YouTubeの動画ID, title, ch: チャンネルと日付, len: 長さ, note: 「英語」など }]  ※公式チャンネルで埋め込みOKのものだけ（1〜2本）
  //   sources: [{ t: 記事の題, by: 発行元と日付, url, note: 「英語」「有料」など }]
  // ニュースの本文はのせない（著作権）。言い分はこちらで短くまとめ、元の記事は出典リンクで読む。
  // ============================================================
  cards: {
    1: {
      kick: "千葉市動物公園・2026年11月",
      title: "世界一長生きのレッサーパンダ、風太",
      lead: "風太は23歳（人間なら80歳をこえる）。2026年11月17日、「飼育下で生きている最高齢のレッサーパンダ」としてギネス世界記録に認定された。飼育されているレッサーパンダの平均寿命は12〜17歳。2005年に二本足で立つ姿で全国の人気者になった。",
      debate: {
        a: { h: "記事に書いてあること", p: "野生のレッサーパンダは中国・ミャンマー・ネパールなどの高い山の森にすむ。森林伐採ですみかが減り、絶滅危惧種（レッドリスト）になっている。風太には子どもや孫、ひ孫など約70頭がいる。" },
        b: { h: "記事に書いていないこと", p: "野生のレッサーパンダは何歳まで生きる？ 資料では8〜10歳ほどと言われるが、野生での寿命はまだよく分かっていない。" },
      },
      q: "レッサーパンダにとってしあわせなのは、動物園と野生のどっち？",
      q2: "長生きできるなら、しあわせと言える？",
      photos: [
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Futa_red_panda_Chiba_Zoological_Park_2010_03.jpg/960px-Futa_red_panda_Chiba_Zoological_Park_2010_03.jpg",
          alt: "二本足で立つ風太（千葉市動物公園・2010年）", credit: "KQuhen / Wikimedia Commons（CC BY-SA 4.0）",
          page: "https://commons.wikimedia.org/wiki/File:Futa_red_panda_Chiba_Zoological_Park_2010_03.jpg" },
      ],
      videos: [{ id: "lFH40OlYKHM", title: "レッサーパンダ風太くんギネスに 23歳\"最高齢\"", ch: "ANNnewsCH・2026年11月17日", len: "1:50" }],
      sources: [
        { t: "レッサーパンダ「風太」がギネス世界記録に認定されました！", by: "千葉市動物公園・2026年11月", url: "https://www.city.chiba.jp/zoo/event/1117futaguiness.html" },
        { t: "レッサーパンダ風太、ギネス認定　飼育下最高齢、千葉で直立姿人気", by: "共同通信（熊本日日新聞）・2026年11月17日", url: "https://kumanichi.com/articles/2058794" },
        { t: "読売KODOMO新聞 2026年11月26日号 5面", by: "読売新聞社（紙面）", url: "" },
      ],
    },
    2: {
      kick: "① 東京・井の頭自然文化園／1949〜2016年",
      title: "はな子 ― 長生きでも、ずっとひとり",
      lead: "アジアゾウのはな子は1947年ごろタイで生まれ、1949年に日本へ来た。1954年から2016年に69歳で亡くなるまでの62年間、井の頭自然文化園で暮らし、日本でいちばん長生きしたゾウになった。ただ、ゾウは本来群れで暮らす動物だが、そこにほかのゾウはいなかった。",
      debate: {
        a: { h: "移したほうがいい", p: "2015年、カナダに住む人がブログで「草のないコンクリートのせまい場所（バスケットコートの半分ほど）にひとりぼっち」と書き、「タイの保護施設へ移して」という署名が世界で約40万〜45万人分集まった。ゾウらしく、仲間と広い場所ですごさせてあげたい。" },
        b: { h: "動かさないほうがいい", p: "動物園は「68歳の高齢で変化をきらう。今から動かすのは遅すぎる」と答えた。一方で、設備がゾウに十分でないことは認め、「はな子を最後に、ゾウの飼育はやめる」と決めた。" },
      },
      after: "はな子は2016年5月26日に亡くなった。2017年には全国からの募金で吉祥寺駅の前に像が建てられ、井の頭自然文化園ではその後ゾウを飼っていない。",
      q: "長生きでもずっとひとりだったはな子は、しあわせだったと思う？",
      q2: "遠い国の40万人と毎日世話をしていた飼育員、はな子のことを決めるべきなのはどっち？",
      photos: [
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Hanako_at_Inokashira_zoo_02.jpg/960px-Hanako_at_Inokashira_zoo_02.jpg",
          alt: "コンクリートの運動場にひとりで立つはな子（2013年）", credit: "uniunitwins / Wikimedia Commons（CC BY-SA 2.0）",
          page: "https://commons.wikimedia.org/wiki/File:Hanako_at_Inokashira_zoo_02.jpg" },
      ],
      videos: [{ id: "3oO6PN688uY", title: "69-year-old elephant dies in Japanese zoo（コンクリートのゾウ舎に1頭でいるはな子）", ch: "AP Archive・2016年5月の映像", len: "0:48", note: "英語" }],
      sources: [
        { t: "都立動物園・水族園からのお知らせ（はな子没後10年「10年目のありがとう」）", by: "東京都・2026年4月9日", url: "https://www.metro.tokyo.lg.jp/information/press/2026/04/2026040921" },
        { t: "はな子（ゾウ）", by: "Wikipedia 日本語版", url: "https://ja.wikipedia.org/wiki/%E3%81%AF%E3%81%AA%E5%AD%90" },
        { t: "New push to move Japan's oldest elephant to sanctuary may be too late", by: "AP通信・2016年2月4日", url: "https://www.foxnews.com/world/new-push-to-move-japans-oldest-elephant-to-sanctuary-may-be-too-late", note: "英語" },
        { t: "Elderly elephant named in petition drive dies in Japan zoo", by: "AP通信・2016年5月26日", url: "https://www.foxnews.com/world/elderly-elephant-named-in-petition-drive-dies-in-japan-zoo", note: "英語" },
      ],
    },
    3: {
      kick: "② アメリカ・カリフォルニア／日本・佐渡",
      title: "動物園が救った鳥 ― 27羽から600羽へ",
      lead: "翼を広げると3m近いカリフォルニアコンドルは、1987年4月19日に最後の野生の1羽がつかまり、世界に27羽しか残らなくなったすべてが動物園で保護された。動物園で卵をかえして育て、1992年から空に戻した結果、2025年末には607羽（うち野生392羽）まで増えた。日本のトキも2003年に日本生まれの個体がいなくなったが、中国から来たトキの子孫を育てて2008年から佐渡で放鳥し、今は野生に約500羽がいる。",
      debate: {
        a: { h: "全部つかまえて、動物園で増やす", p: "アメリカ政府は1985年、やむを得ず残りの野生のコンドルを全部つかまえると決めた。野生に残せば、銃弾の鉛を飲み込むことによる中毒などで全滅してしまう。" },
        b: { h: "何羽かは野生に残すべき", p: "1986年、自然保護団体（全米オーデュボン協会）が「あとから戻る鳥の案内役として、何羽かは野生に残すべきだ」と裁判を起こした。一度は止まったが、上の裁判所で政府側が勝ち、全部つかまえることになった。" },
      },
      after: "野生でコンドルが死ぬ原因の半分は、今も銃弾の鉛による中毒だ。空に戻しても、その原因がなくなったわけではない。",
      q: "動物園がなかったら、この鳥たちはどうなっていた？",
      q2: "動物園が守っているのは「1羽1羽の命」と「種」のどっちだろう？ その2つがぶつかることはある？",
      photos: [
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Condor_in_Flight_%2853190230305%29.jpg/960px-Condor_in_Flight_%2853190230305%29.jpg",
          alt: "空を飛ぶカリフォルニアコンドル（2023年）", credit: "John Heil / アメリカ魚類野生生物局（パブリックドメイン）",
          page: "https://commons.wikimedia.org/wiki/File:Condor_in_Flight_(53190230305).jpg" },
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Nipponia_nippon_77371852.jpg/960px-Nipponia_nippon_77371852.jpg",
          alt: "野生のトキ（佐渡・2020年）", credit: "belvedere04（iNaturalist）/ Wikimedia Commons（CC BY 4.0）",
          page: "https://commons.wikimedia.org/wiki/File:Nipponia_nippon_77371852.jpg" },
      ],
      videos: [{ id: "YhXP09AGZpM", title: "Inside the effort to bring back California condors（動物園でのふ化・子育てと初飛行）", ch: "CBS Evening News・2025年12月", len: "2:25", note: "英語" },
               { id: "YaUcdc9dTUk", title: "トキ放鳥 56年ぶりに本州の空を飛ぶ", ch: "ANNnewsCH・2026年6月1日", len: "1:31" }],
      sources: [
        { t: "Last Wild California Condor Captured for Breeding Program（1987年4月21日の発表）", by: "アメリカ魚類野生生物局（USFWS）", url: "https://www.fws.gov/press-release/1987-04/last-wild-california-condor-captured-breeding-program-april-21-1987", note: "英語・当時の発表" },
        { t: "2025 California Condor Population Status", by: "USFWS・2026年2月", url: "https://www.fws.gov/sites/default/files/documents/2026-02/2025-california-condor-population-status_508-compliant.pdf", note: "英語・PDF" },
        { t: "トキ", by: "環境省", url: "https://www.env.go.jp/nature/kisho/hogozoushoku/toki.html" },
      ],
    },
    4: {
      kick: "③ 中央アルプス（長野県）／2024〜2026年",
      title: "山へ帰れなかった26羽",
      lead: "ライチョウは高い山にすむ国の特別天然記念物だ。中央アルプスでは半世紀前にいなくなったが、2018年にメス1羽が見つかり、2020年から復活作戦が始まった。2024〜2025年に動物園などで人工繁殖した計26羽を山に放したが、2026年11月25日、環境省は「26羽は1羽も確認できなかった。多くが冬に死んだ可能性がある」と発表した。",
      debate: {
        a: { h: "動物園で育てて放す", p: "ほかの山から家族を移すだけでは、なかなか数が増えない。動物園で卵からかえして育てれば、早く数を増やせる。放す前に、山の上のケージで10日ほど慣らした。" },
        b: { h: "人に育てられた鳥は、山で生きられる？", p: "天敵からの逃げ方やエサのとり方、冬の越し方は、ふつう野生の親から教わる。動物園で育った鳥は、それを身につけられなかったのではと考えられている。" },
      },
      after: "一方、乗鞍岳から移した野生の家族をもとにした群れは、2026年の調査で過去最多の285羽まで増えている。",
      q: "動物園が守れるのは「命」だけ？",
      q2: "命を守ることと、その動物らしく生きることは両立できる？",
      photos: [
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Lagopus_muta_japonica_%28female_and_4_juveniles%29.jpg/960px-Lagopus_muta_japonica_%28female_and_4_juveniles%29.jpg",
          alt: "ライチョウの母親とひな4羽（御嶽山・2016年）", credit: "Alpsdake / Wikimedia Commons（CC BY-SA 4.0）",
          page: "https://commons.wikimedia.org/wiki/File:Lagopus_muta_japonica_(female_and_4_juveniles).jpg" },
      ],
      videos: [{ id: "BJExR8gNTmA", title: "動物園育ちのライチョウが中央アルプスに到着、放鳥へ", ch: "朝日新聞・2025年9月15日", len: "1:35" }],
      sources: [
        { t: "令和8年度の中央アルプス及び乗鞍岳におけるライチョウ生息状況について", by: "環境省 信越自然環境事務所・2026年11月25日", url: "https://chubu.env.go.jp/shinetsu/pre_2025/press_00019.html" },
        { t: "令和7年度中央アルプスにおけるライチョウ野生復帰事業の実施について", by: "環境省 信越自然環境事務所・2025年9月4日", url: "https://chubu.env.go.jp/shinetsu/pre_2025/press_00004.html" },
        { t: "乗鞍岳のライチョウ、最少の73羽　中央アルプスでは最多285羽に", by: "朝日新聞（Yahoo!ニュース）・2026年11月25日", url: "https://news.yahoo.co.jp/articles/133f2ca781d1d8842b94f834d28b3fe9100d5959", note: "しばらくすると読めなくなることがある" },
      ],
    },
    5: {
      kick: "④ フランス・アンティーブ／2024〜2026年",
      title: "飼育禁止、でも行き先がない",
      lead: "フランスは2021年の法律でシャチやイルカのショーと繁殖を禁止し、2026年12月からは保護施設などを除き飼育そのものも禁止する。2025年1月5日に閉園した水族館「マリンランド・アンティーブ」には、シャチの親子2頭（ウィキーとケイジョ）が残された。",
      debate: {
        a: { h: "禁止してよかった", p: "海を何十キロも泳ぐシャチにプールはせますぎる。人を楽しませるための見せ物にするのは、もうやめるべきだ。" },
        b: { h: "でも、2頭はどこへ？", p: "水族館で生まれ育ったので、海に放しても生きていけない。2024年11月、日本（神戸）へ移す案はフランスの大臣が「日本には同じような動物福祉のルールがない」として断った。スペインの施設も「プールがせまく浅い」と許可されず、海の保護区（サンクチュアリ）は完成が間に合わない。" },
      },
      after: "2026年10月の時点でも、2頭は閉園した水族館に残っていた。日本には動物園や水族館のルールを専門に決める法律がないが、EUでは1999年からすべての動物園に免許と立ち入り検査を義務づけている。",
      q: "「飼うのをやめる」と決めたら、動物はしあわせになる？",
      q2: "動物のしあわせを人間が法律で決めていい？ 決めないとしたら、だれが守る？",
      photos: [
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Killer_whales_in_Marineland.jpg/960px-Killer_whales_in_Marineland.jpg",
          alt: "マリンランド・アンティーブのシャチのショー（2015年）", credit: "Tiia Monto / Wikimedia Commons（CC BY-SA 3.0）",
          page: "https://commons.wikimedia.org/wiki/File:Killer_whales_in_Marineland.jpg" },
      ],
      videos: [{ id: "b7DGnpji92M", title: "「ハロー」「バイバイ」、人の言葉をまねするシャチ（マリンランドのウィキー）", ch: "BBC News Japan・2018年2月", len: "1:21" }],
      sources: [
        { t: "水族館閉園でシャチの行き先決まらず、日本行きには保護団体が反対　仏", by: "CNN.co.jp・2025年1月7日", url: "https://www.cnn.co.jp/world/35227937.html" },
        { t: "閉鎖された水族館に取り残されたシャチとイルカ、その行く末は？（追記あり）", by: "カラパイア・2026年5月更新", url: "https://karapaia.com/archives/510488.html" },
        { t: "France to send its last captive orcas to marine park, not sanctuary", by: "Mongabay・2026年6月3日", url: "https://news.mongabay.com/2026/06/france-to-send-its-last-captive-orcas-to-marine-park-not-sanctuary/", note: "英語" },
      ],
    },
    6: {
      kick: "さいご／世界の動物園の物差し",
      title: "5つの自由",
      lead: "世界の動物園が、動物のしあわせを考えるときに使っている物差しだ。① おなかがすかない・のどがかわかない　② 暑すぎ・寒すぎなど、いやな場所で過ごさない　③ けが・病気から守られる　④ こわい・つらい思いをしない　⑤ その動物らしくふるまえる（さがす・登る・掘る・仲間とすごす）",
      debate: {
        a: { h: "気づいたこと", p: "「長生き」は5つの中に入っていない。" },
        b: { h: "いちばん難しいのは？", p: "⑤「その動物らしくふるまえる」こと。だから世界の動物園は、エサを探させたり氷のおやつをあげたりする工夫（環境エンリッチメント）をしており、風太のいる千葉市動物公園でも取り組んでいる。" },
      },
      q: "最初より、考えは動いた？",
      q2: "動物の「しあわせ」は、何で決まると思う？",
      photos: [
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Futa_20261004_4.jpg/960px-Futa_20261004_4.jpg",
          alt: "23歳の風太（2026年10月）", credit: "Misei sen / Wikimedia Commons（CC BY 4.0）",
          page: "https://commons.wikimedia.org/wiki/File:Futa_20261004_4.jpg" },
      ],
      sources: [],
    },
  },
};
