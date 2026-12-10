import { nearbySpots, nearbyUrl } from "./nearby";

interface RouteStop {
  slug: string;
  duration: string;
  note: string;
}

interface NearbyRoute {
  slug: string;
  area: string;
  title: string;
  mode: string;
  duration: string;
  intro: string;
  access: string;
  source: string;
  stops: RouteStop[];
}

export const nearbyRoutes: NearbyRoute[] = [
  {
    "slug": "nasukarasuyama",
    "area": "那須烏山市",
    "title": "滝駅から龍門の滝と烏山の祭りを巡る半日",
    "mode": "徒歩＋JR烏山線",
    "duration": "約3〜4時間（列車待ちを除く）",
    "intro": "滝駅側で滝と民話の舞台を歩き、烏山駅側で山あげ祭の舞台を見るコースです。",
    "access": "JR烏山線の滝駅から出発し、滝駅に戻って烏山駅へ。列車の本数が限られるため、乗り継ぎを先に決め、待ち時間が長ければ市街地は別の日に回しましょう。",
    "source": "https://www.nasukarasuyama.com/watch/",
    "stops": [
      {
        "slug": "/",
        "duration": "35〜45分",
        "note": "滝駅から遊歩道へ入り、展望位置から滝の全幅を眺めます。"
      },
      {
        "slug": "ryumon-folk-museum",
        "duration": "20〜30分",
        "note": "展示で大蛇伝説を知り、館内の開館日も確認します。"
      },
      {
        "slug": "taiheiji",
        "duration": "20〜30分",
        "note": "観音堂と境内を巡ってから滝駅へ戻ります。"
      },
      {
        "slug": "yamaage-hall",
        "duration": "40〜60分",
        "note": "烏山駅から市街地を歩き、屋台と祭りの映像を見ます。"
      }
    ]
  },
  {
    "slug": "bato",
    "area": "那珂川町・馬頭",
    "title": "馬頭の浮世絵・郷土資料・寺を歩く半日",
    "mode": "徒歩",
    "duration": "約2時間半〜3時間",
    "intro": "馬頭の中心部で、広重の作品、地元の暮らしの資料、境内林のある寺を徒歩で巡ります。",
    "access": "バスでは氏家駅東口から馬頭車庫方面へ。室町停留所を起点にできる便を確認し、帰りの時刻も見ておきましょう。美術館は展示替え休館があり、郷土資料館にも休館日があります。",
    "source": "https://nakagawamachi-kanko.org/sightseeing/",
    "stops": [
      {
        "slug": "bato-hiroshige-museum",
        "duration": "60〜75分",
        "note": "企画展と木格子の建築を鑑賞します。"
      },
      {
        "slug": "bato-local-history-museum",
        "duration": "35〜45分",
        "note": "隣の資料館で小砂焼や産金の資料を見ます。"
      },
      {
        "slug": "kentokuji",
        "duration": "20〜30分",
        "note": "馬頭の通りを歩いて寺へ移動し、境内を静かに巡ります。"
      }
    ]
  },
  {
    "slug": "nakagawa-valley",
    "area": "那珂川町・小川／大田原市・湯津上",
    "title": "那珂川の古墳と淡水魚を訪ねる半日ドライブ",
    "mode": "車",
    "duration": "約4時間",
    "intro": "小川で古代の那須を学び、佐良土の水族館から湯津上の墳丘へ。川沿いの地形と生きものを一つの行程で見られます。",
    "access": "施設ごとに地図の目的地を設定してください。古墳の入口と資料館は別で、雨天は資料館と水遊園を中心に回ると時間を組みやすくなります。",
    "source": "https://www.city.ohtawara.tochigi.jp/docs/2014030300021/file_contents/P020-029.pdf#page=2",
    "stops": [
      {
        "slug": "nasu-fudoki-museum",
        "duration": "40〜50分",
        "note": "展示で権津川沿いの古墳群の位置を押さえます。"
      },
      {
        "slug": "nasu-hachimanzuka",
        "duration": "20〜30分",
        "note": "那須八幡塚へ移動し、盛土の形を外から見ます。"
      },
      {
        "slug": "nakagawa-suizokuen",
        "duration": "75〜100分",
        "note": "佐良土に移動し、那珂川と世界の淡水魚の展示を比較します。"
      },
      {
        "slug": "kamizamuraizuka",
        "duration": "20〜30分",
        "note": "佐良土から湯津上へ移動し、上侍塚の墳丘を観察します。"
      }
    ]
  },
  {
    "slug": "ohtawara-kurobane",
    "area": "大田原市・黒羽",
    "title": "黒羽城跡・芭蕉の館・大雄寺を巡る半日",
    "mode": "徒歩＋現地までバスまたは車",
    "duration": "約3時間",
    "intro": "城跡の高台、芭蕉と大関家の展示、茅葺き伽藍をつなぎ、黒羽の城下を歩く半日です。",
    "access": "路線バスなら大雄寺入口停留所が目印です。園内の高低差を見込んで歩きやすい靴を。大雄寺の堂内拝観は事前に連絡し、予約時刻に合わせて順序を調整できます。",
    "source": "https://www.city.ohtawara.tochigi.jp/docs/2014030300021/file_contents/P020-029.pdf#page=2",
    "stops": [
      {
        "slug": "kurobane-castle-park",
        "duration": "40〜50分",
        "note": "堀と本丸跡を歩き、那珂川の方向を見渡します。"
      },
      {
        "slug": "kurobane-basho-museum",
        "duration": "40〜60分",
        "note": "芭蕉ゆかりの資料と城主大関家の展示を見ます。"
      },
      {
        "slug": "daiouji",
        "duration": "30〜50分",
        "note": "田町へ歩き、寺の参拝順路に沿って総門と伽藍を見学します。"
      }
    ]
  }
];

export function resolveRouteStop(slug: string) {
  if (slug === "/") return { name: "龍門の滝", url: "/" };
  const spot = nearbySpots.find((item) => item.slug === slug);
  if (!spot) throw new Error(`Unknown nearby route stop: ${slug}`);
  return { name: spot.name, url: nearbyUrl(spot) };
}

export function nearbyRouteUrl(route: NearbyRoute) {
  return `/nearby/routes/${route.slug}/`;
}
