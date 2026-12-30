/*
 * ルート情報はこのファイルで編集します。
 * 画像は images/ フォルダに置き、image にファイル名を指定してください。
 * spot の url は各観光スポットの公式サイト等のURLに置き換えてください。
 */
window.ROUTES = {
  A: {
    title: "ルートA", // はこぶらのこれが王道ルート（一部変更）
    image: "../images/route-a.png",
    totalTime: "6時間30分",
    distance: "4.7 km",
    spots: [
      { name: "函館駅", time: "09:00 出発", url: "https://www.hakobura.jp/spots/902" },
      { name: "１：ペリー提督来航記念碑", time: "09:27〜09:42（滞在15分）", url: "https://www.hakobura.jp/spots/564" },
      { name: "２：函館市旧イギリス領事館", time: "09:42〜10:12（滞在30分）", url: "https://www.hakobura.jp/spots/507" },
      { name: "３：元町公園", time: "10:12〜10:42（滞在30分）", url: "https://www.hakobura.jp/spots/365" },
      { name: "４：旧函館区公会堂", time: "10:44〜11:24（滞在40分）", url: "https://www.hakobura.jp/spots/512" },
      { name: "５：八幡坂", time: "11:30〜12:00（滞在30分）", url: "https://www.hakobura.jp/spots/478" },
      { name: "６：函館ハリストス正教会", time: "12:07〜12:47（滞在40分）", url: "https://www.hakobura.jp/spots/524" },
      { name: "７：カトリック元町教会", time: "12:48〜13:28（滞在40分）", url: "https://www.hakobura.jp/spots/513" },
      { name: "８：函館聖ヨハネ教会", time: "13:29〜14:09（滞在40分）", url: "https://www.hakobura.jp/spots/525" },
      { name: "９：真宗大谷派 函館別院", time: "14:10〜14:50（滞在40分）", url: "https://www.hakobura.jp/spots/526" },
      { name: "１０：二十間坂", time: "14:53〜15:08（滞在15分）", url: "https://www.hakobura.jp/spots/487" },
      { name: "函館駅", time: "15:30 到着", url: "https://www.hakobura.jp/spots/902" }
    ]
  },
  B: {
    title: "ルートB",  // 歴史とスポット身体を重視
    image: "../images/route-b.png",
    totalTime: "6時間55分",
    distance: "5.1 km",
    spots: [
      { name: "函館駅", time: "09:00 出発", url:"https://www.hakobura.jp/spots/902" },
      { name: "１：市立函館博物館郷土資料館", time: "09:29〜10:59（滞在30分）", url: "https://www.hakobura.jp/spots/536" },
      { name: "２：函館市旧イギリス領事館", time: "10:04〜10:53（滞在45分）", url: "https://www.hakobura.jp/spots/507" },
      { name: "３：函館市文学館", time: "10:53〜11:43（滞在50分）", url: "https://www.hakobura.jp/spots/541" },
      { name: "４：五島軒本店 レストラン雪河亭", time: "11:51〜12:51（滞在60分）", url: "https://www.hakobura.jp/spots/43" },
      { name: "５：手作りソフト 大三坂", time: "12:56〜13:06（滞在10分）", url: "https://www.hakobura.jp/spots/130" },
      { name: "６：カトリック元町教会", time: "13:07〜13:37（滞在30分）", url: "https://www.hakobura.jp/spots/513" },
      { name: "７：函館ハリストス正教会", time: "13:41〜14:11（滞在30分）", url:"https://www.hakobura.jp/spots/524" },
      { name: "８：茶房 菊泉", time: "14:15〜15:00（滞在45分）", url:"https://www.hakobura.jp/spots/97" },
      { name: "９：カール・レイモン歴史展示館", time: "15:06〜15:26（滞在20分）", url:"https://www.hakobura.jp/spots/656" },
      { name: "函館駅", time: "15:55 到着", url:"https://www.hakobura.jp/spots/902" }
    ]
  },
  C: {
    title: "ルートC", // 歴史とスポット精神を重視
    image: "../images/route-c.png",
    totalTime: "6時間53分",
    distance: "5.7 km",
    spots: [
      { name: "函館駅", time: "09:00 出発", url:"https://www.hakobura.jp/spots/902" },
      { name: "１：真宗大谷派 函館別院（東本願寺）", time: "09:29〜09:44（滞在15分）", url: "https://www.hakobura.jp/spots/526" },
      { name: "２：船魂神社", time: "9:50〜10:05（滞在15分）", url: "https://www.hakobura.jp/spots/646" },
      { name: "３：旧函館区公会堂", time: "10:12〜10:52（滞在40分）", url: "https://www.hakobura.jp/spots/512" },
      { name: "４：ペリー提督来航記念碑", time: "10:57〜11:07（滞在10分）", url: "https://www.hakobura.jp/spots/564" },
      { name: "５：旧相馬家住宅", time: "11:10〜11:50（滞在40分）", url: "https://www.hakobura.jp/spots/491" },
      { name: "６：五島軒本店 レストラン雪河亭", time: "11:59〜12:59（滞在60分）", url: "https://www.hakobura.jp/spots/43" },
      { name: "７：市立函館博物館郷土資料館", time: "13:07〜13:37（滞在30分）", url: "https://www.hakobura.jp/spots/536" },
      { name: "８：函館市北方民族資料館", time: "13:41〜14:31（滞在50分）", url: "https://www.hakobura.jp/spots/534" },
      { name: "９：函館市文学館", time: "14:33〜15:23（滞在50分）", url: "https://www.hakobura.jp/spots/541" },
      { name: "函館駅", time: "15:53 到着", url:"https://www.hakobura.jp/spots/902" }
    ]
  },
  D: {
    title: "ルートD", // 歴史と移動身体を重視
    image: "../images/route-d.png",
    totalTime: "6時間49分",
    distance: "3.8 km",
    spots: [
      { name: "函館駅", time: "09:00 出発", url: "https://www.hakobura.jp/spots/902" },
      { name: "１：函館市北方民族資料館", time: "09:33〜10:23（滞在50分）", url: "https://www.hakobura.jp/spots/534" },
      { name: "２：函館市文学館", time: "10:25〜11:15（滞在50分）", url: "https://www.hakobura.jp/spots/541" },
      { name: "３：函館港末広緑地", time: "11:18〜11:33（滞在15分）", url: "https://www.hakobura.jp/spots/686" },
      { name: "４：ラッキーピエロ ベイエリア本店", time: "11:34〜12:34（滞在60分）", url: "https://www.hakobura.jp/spots/71" },
      { name: "５：観光遊覧船ブルームーン", time: "12:37〜13:37（滞在60分）", url: "https://www.hakobura.jp/spots/364" },
      { name: "６：金森赤レンガ倉庫", time: "13:39〜14:39（滞在60分）", url: "https://www.hakobura.jp/spots/899" },
      { name: "７：はこだて明治館", time: "14:44〜15:29（滞在45分）", url: "https://www.hakobura.jp/spots/763" },
      { name: "函館駅", time: "15:49 到着", url:"https://www.hakobura.jp/spots/902" }
    ]
  },
  E: {
    title: "ルートE", //　歴史，スポット身体，スポット精神を重視
    image: "../images/route-e.png",
    totalTime: "6時間50分",
    distance: "6.3 km",
    spots: [
      { name: "函館駅", time: "09:00 出発", url: "https://www.hakobura.jp/spots/902" },
      { name: "１：真宗大谷派 函館別院（東本願寺）", time: "09:29〜09:44（滞在15分）", url: "https://www.hakobura.jp/spots/526" }, 
      { name: "２：函館聖ヨハネ教会", time: "09:48〜10:28（滞在40分）", url: "https://www.hakobura.jp/spots/525" },
      { name: "３：船魂神社", time: "10:14〜10:29（滞在15分）", url: "https://www.hakobura.jp/spots/646" },
      { name: "４：旧函館区公会堂", time: "10:36〜11:16（滞在40分）", url: "https://www.hakobura.jp/spots/512" },
      { name: "５：Jolly Jellyfish 元町公園店", time: "11:18〜12:18（滞在60分）", url: "https://www.hakobura.jp/spots/306" },
      { name: "６：函館市北方民族資料館", time: "12:26〜13:16（滞在50分）", url: "https://www.hakobura.jp/spots/534" },
      { name: "７：日本基督教団函館教会", time: "13:22〜13:52（滞在30分）", url: "https://www.hakobura.jp/spots/514" },
      { name: "８：旧岡本邸", time: "13:56〜14:01（滞在5分）", url: "https://www.hakobura.jp/spots/614" },
      { name: "９：カール・レイモン歴史展示館", time: "14:05〜14:25（滞在20分）", url:"https://www.hakobura.jp/spots/656" },
      { name: "１０：茶房 ひし伊", time: "14:34〜15:19（滞在45分）", url: "https://www.hakobura.jp/spots/88" },
      { name: "函館駅", time: "15:50 到着", url:"https://www.hakobura.jp/spots/902" }
    ]
  }
};
