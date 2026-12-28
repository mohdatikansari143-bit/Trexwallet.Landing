export type CategoryName =
  | 'All'
  | 'Endless'
  | 'Racing'
  | 'Sports'
  | 'Shooter'
  | 'Survival'
  | 'Board'
  | 'Stick man'
  | 'Fighting'
  | 'Puzzle'
  | 'Strategy'
  | 'Casual'

export interface CategoryTab {
  readonly cat: CategoryName
  readonly label: string
}

export interface TrendingGame {
  readonly id: string
  readonly name: string
  readonly genre: string
  readonly embed: string
  readonly img: string
}

export interface CategoryDeck {
  readonly name: string
  readonly catKey: Exclude<CategoryName, 'All'>
  readonly c1: string
  readonly c2: string
  readonly c3: string
}

export interface MostPlayedGame {
  readonly id: string
  readonly name: string
  readonly genre: string
  readonly embed: string
  readonly cover: string
}

export interface QuickPlayGame {
  readonly id: string
  readonly name: string
  readonly genre: string
  readonly rating: string
  readonly embed: string
  readonly logo: string
}

export interface NewReleaseGame {
  readonly id: string
  readonly name: string
  readonly sub: string
  readonly players: string
  readonly embed: string
  readonly banner: string
}

export interface CatalogGame {
  readonly id: string
  readonly title: string
  readonly cats: string
  readonly catsLower: string
  readonly tagList: readonly string[]
  readonly firstCat: string
  readonly img: string
  readonly url: string
}

export const CATEGORY_TABS: readonly CategoryTab[] = [
  { cat: 'All', label: 'All Games' },
  { cat: 'Endless', label: 'Endless' },
  { cat: 'Racing', label: 'Racing' },
  { cat: 'Sports', label: 'Sports' },
  { cat: 'Shooter', label: 'Shooter' },
  { cat: 'Survival', label: 'Survival' },
  { cat: 'Board', label: 'Board' },
  { cat: 'Stick man', label: 'Stick man' },
  { cat: 'Fighting', label: 'Fighting' },
  { cat: 'Puzzle', label: 'Puzzle' },
  { cat: 'Strategy', label: 'Strategy' },
  { cat: 'Casual', label: 'Casual' }
]

export const TRENDING_GAMES: readonly TrendingGame[] = [
  {
    id: 'templerun2',
    name: 'Temple Run 2',
    genre: 'Endless',
    embed: 'https://nite.games/embed/temple-run-2-spooky-summit',
    img: 'https://i.ibb.co/Z65t466g/b594ba9e22761159083dbd4b0f1b7c70.jpg'
  },
  {
    id: 'bloxdio',
    name: 'Bloxd.io',
    genre: 'Survival',
    embed: 'https://nite.games/embed/bloxd-io',
    img: 'https://i.ibb.co/mCTQmNkh/file-00000000fe94820aa9ba6f81af6d4ebb.png'
  },
  {
    id: 'granny',
    name: 'Granny',
    genre: 'Survival',
    embed: 'https://nite.games/embed/granny',
    img: 'https://i.ibb.co/HTYMbqd3/file-0000000080ac820ab14005f337c73680.png'
  },
  {
    id: 'superhot',
    name: 'Superhot',
    genre: 'Shooter',
    embed: 'https://nite.games/embed/super-hot',
    img: 'https://i.ibb.co/nqRvTNyW/file-00000000d25482108a8ef86d3ba8049c.png'
  },
  {
    id: 'hollowknight',
    name: 'Hollow Knight',
    genre: 'Fighting',
    embed: 'https://nite.games/embed/hollow-knight',
    img: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900.jpg'
  },
  {
    id: 'perfectslices',
    name: 'Perfect Slices',
    genre: 'Casual',
    embed: 'https://nite.games/embed/perfect-slices',
    img: 'https://i.ibb.co/PZ7PxmP5/file-000000008ab8820aa93724ab87d5df84.png'
  },
  {
    id: 'pacman',
    name: 'Pacman',
    genre: 'Casual',
    embed: 'https://nite.games/embed/pacman',
    img: 'https://i.ibb.co/B216Z2tP/bbff44b6522ec1aad784746784281a7a.jpg'
  },
  {
    id: 'fruitninja',
    name: 'Fruit Ninja',
    genre: 'Casual',
    embed: 'https://nite.games/embed/fruit-ninja',
    img: 'https://i.ibb.co/wZF4s9L3/1773cda0498093147a67ac5ed6ba2d68.jpg'
  },
  {
    id: 'supermario64',
    name: 'Super Mario 64',
    genre: 'Endless',
    embed: 'https://nite.games/embed/super-mario-64',
    img: 'https://i.ibb.co/8LB1b9nW/a67247511d2d7cc1276b3b6ce0bdce66.jpg'
  }
]

export const CATEGORY_DECKS: readonly CategoryDeck[] = [
  {
    name: 'Endless',
    catKey: 'Endless',
    c1: 'https://i.ibb.co/LKHMqbc/c300376a4f872ef35cc51db6736e4d95.jpg',
    c2: 'https://i.ibb.co/Z65t466g/b594ba9e22761159083dbd4b0f1b7c70.jpg',
    c3: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/322170/library_600x900.jpg'
  },
  {
    name: 'Racing',
    catKey: 'Racing',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1551360/library_600x900.jpg',
    c2: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1262540/library_600x900.jpg',
    c3: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/244210/library_600x900.jpg'
  },
  {
    name: 'Board',
    catKey: 'Board',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/518060/library_600x900.jpg',
    c2: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/286160/library_600x900.jpg',
    c3: 'https://i.ibb.co/Z6bXfQsW/6b01708ad1e5140d30e477469664a7c4.jpg'
  },
  {
    name: 'Shooter',
    catKey: 'Shooter',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/782330/library_600x900.jpg',
    c2: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172470/library_600x900.jpg',
    c3: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/578080/library_600x900.jpg'
  },
  {
    name: 'Survival',
    catKey: 'Survival',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/252490/library_600x900.jpg',
    c2: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/264710/library_600x900.jpg',
    c3: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/242760/library_600x900.jpg'
  },
  {
    name: 'Sports',
    catKey: 'Sports',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1506830/library_600x900.jpg',
    c2: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/431240/library_600x900.jpg',
    c3: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1665460/86619d0fb7126b3d5276004175f9a62181223c0f/header.jpg'
  },
  {
    name: 'Stick man',
    catKey: 'Stick man',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/674940/library_600x900.jpg',
    c2: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1089980/library_600x900.jpg',
    c3: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/264200/library_600x900.jpg'
  },
  {
    name: 'Fighting',
    catKey: 'Fighting',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/976310/library_600x900.jpg',
    c2: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/389730/library_600x900.jpg',
    c3: 'https://i.ibb.co/XxvTJgpY/bf9d20a42abba19f4ff36407b8de15f8.jpg'
  },
  {
    name: 'Casual',
    catKey: 'Casual',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900.jpg',
    c2: 'https://i.ibb.co/sL21MG6/14ed501f0bdcc8a43ac468077a0b6baf.jpg',
    c3: 'https://i.ibb.co/PZ7PxmP5/file-000000008ab8820aa93724ab87d5df84.png'
  },
  {
    name: 'Strategy',
    catKey: 'Strategy',
    c1: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/289070/library_600x900.jpg',
    c2: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/268500/library_600x900.jpg',
    c3: 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/960090/library_600x900.jpg'
  }
]

export const MOST_PLAYED_GAMES: readonly MostPlayedGame[] = [
  {
    id: 'driveforspeed',
    name: 'Drive for Speed: Simulator',
    genre: 'Racing',
    embed: 'https://www.madkidgames.com/full/drive-for-speed-simulator',
    cover: 'https://www.madkidgames.com/games/drive-for-speed-simulator/thumb_2.jpg'
  },
  {
    id: 'shadowfight2',
    name: 'Shadow Fight 2',
    genre: 'Fighting',
    embed: 'https://www.madkidgames.com/full/shadow-fight-2',
    cover: 'https://www.madkidgames.com/games/shadow-fight-2/thumb_2.jpg'
  },
  {
    id: 'angrybirds2',
    name: 'Angry Birds 2',
    genre: 'Casual',
    embed: 'https://www.madkidgames.com/full/angry-birds-2',
    cover: 'https://www.madkidgames.com/games/angry-birds-2/thumb_2.jpg'
  },
  {
    id: 'vector2',
    name: 'Vector 2',
    genre: 'Endless',
    embed: 'https://www.madkidgames.com/full/vector-2',
    cover: 'https://www.madkidgames.com/games/vector-2/thumb_2.jpg'
  },
  {
    id: 'mrmeat',
    name: 'Mr. Meat: Horror Escape',
    genre: 'Survival,Puzzle',
    embed: 'https://www.madkidgames.com/full/mr-meat-horror-escape-room',
    cover: 'https://www.madkidgames.com/games/mr-meat-horror-escape-room/thumb_2.jpg'
  },
  {
    id: 'altosadventure',
    name: "Alto's Adventure",
    genre: 'Endless',
    embed: 'https://www.madkidgames.com/full/altos-adventure',
    cover: 'https://www.madkidgames.com/games/altos-adventure/thumb_2.jpg'
  },
  {
    id: 'fnaf',
    name: "Five Nights at Freddy's",
    genre: 'Survival',
    embed: 'https://www.madkidgames.com/full/five-nights-at-freddys',
    cover: 'https://www.madkidgames.com/games/five-nights-at-freddys/thumb_2.jpg'
  },
  {
    id: 'assassinscreed',
    name: "Assassin's Creed Identity",
    genre: 'Strategy,Fighting',
    embed: 'https://www.madkidgames.com/full/assassins-credit-identify',
    cover: 'https://www.madkidgames.com/games/assassins-credit-identify/thumb_2.jpg'
  },
  {
    id: 'dragonhills2',
    name: 'Dragon Hills 2',
    genre: 'Endless,Casual',
    embed: 'https://www.madkidgames.com/full/dragon-hills',
    cover: 'https://www.madkidgames.com/games/dragon-hills/thumb_2.jpg'
  },
  {
    id: 'badpiggies',
    name: 'Bad Piggies',
    genre: 'Puzzle,Strategy',
    embed: 'https://www.madkidgames.com/full/bad-piggies',
    cover: 'https://www.madkidgames.com/games/bad-piggies/thumb_2.jpg'
  }
]

export const QUICK_PLAY_GAMES: readonly QuickPlayGame[] = [
  {
    id: 'slope',
    name: 'Slope 3D',
    genre: 'Endless,Casual',
    rating: '4.9',
    embed: 'https://nite.games/embed/slope',
    logo: 'https://play-lh.googleusercontent.com/Ev5gkPTONr-1k1r7erT0iiW-pUZoGUH_6FVQdD91e9ghSAqZRMTaFVGQW5Z6PLOfFgxZnJhdEBE2z-TgfZ1bsg=w240-h240-rw'
  },
  {
    id: 'motox3m',
    name: 'Moto X3M',
    genre: 'Racing',
    rating: '4.8',
    embed: 'https://nite.games/embed/moto-x3m',
    logo: 'https://play-lh.googleusercontent.com/_S9XtyzKJmaT9XN5Mo37kRefwSA4KU-8K4PXBubCqNY3KZvkm_UqcKCuOPFPQSMp6hlGUJnxbamNraYQrZffdA=w240-h240-rw'
  },
  {
    id: 'geometrydash',
    name: 'Geometry Dash',
    genre: 'Endless',
    rating: '4.9',
    embed: 'https://nite.games/embed/geometry-dash',
    logo: 'https://cdn.iconscout.com/icon/free/png-256/free-geometry-dash-icon-svg-download-png-10673458.png?f=webp'
  },
  {
    id: 'stickmanhook',
    name: 'Stickman Hook',
    genre: 'Stick man,Casual',
    rating: '4.7',
    embed: 'https://nite.games/embed/stickman-hook',
    logo: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/99e090d154caf30f3625df7e456d5984/stickman-hook-logo.png'
  },
  {
    id: 'crossyroad',
    name: 'Crossy Road',
    genre: 'Endless,Casual',
    rating: '4.8',
    embed: 'https://nite.games/embed/crossy-road',
    logo: 'https://img.utdstc.com/icon/827/346/827346533e6a84431836c86483316a15942031a4b5c699fe21fea8a3b86d194b:200'
  }
]

export const NEW_RELEASES: readonly NewReleaseGame[] = [
  {
    id: 'halflife',
    name: 'Half-Life',
    sub: 'Valve · Sci-Fi Classic',
    players: '3.8k live',
    embed: 'https://nite.games/embed/half-life',
    banner: 'https://cdn.akamai.steamstatic.com/steam/apps/70/header.jpg'
  },
  {
    id: 'ultrakill',
    name: 'ULTRAKILL',
    sub: 'New Blood · Fast FPS',
    players: '4.5k live',
    embed: 'https://nite.games/embed/ultrakill',
    banner: 'https://cdn.akamai.steamstatic.com/steam/apps/1229490/header.jpg'
  },
  {
    id: 'myfriendpedro',
    name: 'My Friend Pedro',
    sub: 'DeadToast · Bullet-Time',
    players: '2.9k live',
    embed: 'https://nite.games/embed/my-friend-pedro',
    banner: 'https://cdn.akamai.steamstatic.com/steam/apps/557340/header.jpg'
  },
  {
    id: 'quake',
    name: 'QUAKE',
    sub: 'id Software · Dark FPS',
    players: '2.1k live',
    embed: 'https://nite.games/embed/quake',
    banner: 'https://cdn.akamai.steamstatic.com/steam/apps/2310/header.jpg'
  },
  {
    id: 'raft',
    name: 'Raft: Ocean Nomad',
    sub: 'Redbeet · Survival',
    players: '3.2k live',
    embed: 'https://nite.games/embed/raft',
    banner: 'https://cdn.akamai.steamstatic.com/steam/apps/648800/header.jpg'
  },
  {
    id: 'happywheels',
    name: 'Happy Wheels',
    sub: 'Fancy Force · Ragdoll',
    players: '5.4k live',
    embed: 'https://nite.games/embed/happy-wheels',
    banner: 'https://play-lh.googleusercontent.com/4v0W8T518-h4Uzc5l3c-QbqMW3CTvEG7EAPPoiPmtANJu_0LBdyCmaIEVAVVaJwK9-5y7glQPh7jIaiQ-QUzvQ=w526-h296-rw'
  }
]

const RAW_CATALOG: readonly [string, string, string, string][] = [
  ['Subway Surfers', 'Endless,Casual', 'https://i.ibb.co/LKHMqbc/c300376a4f872ef35cc51db6736e4d95.jpg', 'https://nite.games/embed/subway-surfers'],
  ['Street Fighter II', 'Fighting,Casual', 'https://i.ibb.co/XxvTJgpY/bf9d20a42abba19f4ff36407b8de15f8.jpg', 'https://nite.games/embed/street-fighter-2'],
  ['Mortal Kombat 3', 'Fighting,Survival', 'https://i.ibb.co/LDvS9wR0/5b79848516455ab8b246e93e9b51572d.jpg', 'https://nite.games/embed/ultimate-mortal-kombat-3'],
  ['Street Fighter Alpha 3', 'Fighting,Strategy', 'https://i.ibb.co/Jw0W5NTR/7e4f5dc8d273d6536bab152def9b2150.jpg', 'https://nite.games/embed/street-fighter-alpha-3'],
  ['Among Us', 'Board,Strategy', 'https://i.ibb.co/Z6bXfQsW/6b01708ad1e5140d30e477469664a7c4.jpg', 'https://nite.games/embed/among-us'],
  ['Candy Crush Saga', 'Puzzle,Casual', 'https://i.ibb.co/sL21MG6/14ed501f0bdcc8a43ac468077a0b6baf.jpg', 'https://nite.games/embed/candy-crush'],
  ['The Backrooms', 'Survival,Puzzle', 'https://i.ibb.co/q3Px6B1J/b0d359f4b2a013f165a32f3fb46cf4d2.jpg', 'https://nite.games/embed/backrooms'],
  ['Squid Game Arena', 'Survival,Casual', 'https://i.ibb.co/Pv3ZRKsg/b040ac55b22a3d760f10a5cf5c2e6977.jpg', 'https://nite.games/embed/squid-game'],
  ['GTA Advanced', 'Racing,Shooter', 'https://i.ibb.co/Vc051Yxn/fe58d98fa9860b0c9dd861359ce7d3e5.jpg', 'https://nite.games/embed/gta-advanced'],
  ['Minecraft', 'Survival,Strategy', 'https://i.ibb.co/5XQp3hpr/99a001f682b808d041e91422df3fbae6.jpg', 'https://nite.games/embed/minecraft'],

  ['Temple Run 2', 'Endless,Survival', 'https://i.ibb.co/Z65t466g/b594ba9e22761159083dbd4b0f1b7c70.jpg', 'https://nite.games/embed/temple-run-2-spooky-summit'],
  ['Bloxd.io', 'Survival,Strategy', 'https://i.ibb.co/mCTQmNkh/file-00000000fe94820aa9ba6f81af6d4ebb.png', 'https://nite.games/embed/bloxd-io'],
  ['Granny', 'Survival,Puzzle', 'https://i.ibb.co/HTYMbqd3/file-0000000080ac820ab14005f337c73680.png', 'https://nite.games/embed/granny'],
  ['Superhot', 'Shooter,Fighting', 'https://i.ibb.co/nqRvTNyW/file-00000000d25482108a8ef86d3ba8049c.png', 'https://nite.games/embed/super-hot'],
  ['Hollow Knight', 'Fighting,Survival', 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900.jpg', 'https://nite.games/embed/hollow-knight'],
  ['Perfect Slices', 'Casual,Endless', 'https://i.ibb.co/PZ7PxmP5/file-000000008ab8820aa93724ab87d5df84.png', 'https://nite.games/embed/perfect-slices'],
  ['Pacman', 'Casual,Board', 'https://i.ibb.co/B216Z2tP/bbff44b6522ec1aad784746784281a7a.jpg', 'https://nite.games/embed/pacman'],
  ['Fruit Ninja', 'Casual,Endless', 'https://i.ibb.co/wZF4s9L3/1773cda0498093147a67ac5ed6ba2d68.jpg', 'https://nite.games/embed/fruit-ninja'],
  ['Super Mario 64', 'Endless,Casual', 'https://i.ibb.co/8LB1b9nW/a67247511d2d7cc1276b3b6ce0bdce66.jpg', 'https://nite.games/embed/super-mario-64'],

  ['Stickman GTA City', 'Stick man,Shooter', 'https://www.onlinegames.io/media/posts/900/stickman-gta-city-free.jpg', 'https://cloud.onlinegames.io/games/2024/unity3/stickman-gta-city/index-og.html'],
  ['Highway Traffic', 'Racing,Endless', 'https://www.onlinegames.io/media/posts/32/Highway-Traffic-2.jpg', 'https://www.onlinegames.io/games/2022/unity/highway-traffic/index.html'],
  ['Masked Special Forces', 'Shooter,Strategy', 'https://www.onlinegames.io/media/posts/310/Masked-Special-Forces-FPS.jpg', 'https://www.onlinegames.io/games/2022/unity2/masked-special-forces/index.html'],
  ['Stack Fire Ball', 'Casual,Endless', 'https://www.onlinegames.io/media/posts/184/Stack-Fire-Ball-Game.jpg', 'https://www.onlinegames.io/games/2021/unity/stack-fire-ball/index.html'],
  ['Burnout City', 'Racing,Shooter', 'https://www.onlinegames.io/media/posts/861/burnoutcity.jpg', 'https://cloud.onlinegames.io/games/2024/unity/burnout-city/index-og.html'],
  ['Dont Fall io', 'Survival,Casual', 'https://www.onlinegames.io/media/posts/182/Dont-Fall-io-2.jpg', 'https://www.onlinegames.io/games/2021/unity/dont-fall-io/index.html'],
  ['Dinosaur Game', 'Endless,Casual', 'https://www.onlinegames.io/media/posts/417/Dinosaur-Game-Online.jpg', 'https://www.onlinegames.io/games/2023/q2/dinosaur-game/index.html'],
  ['GTA Simulator', 'Racing,Shooter', 'https://www.onlinegames.io/media/posts/416/GTA-Simulator.jpg', 'https://www.onlinegames.io/games/2023/unity2/gta-simulator/index.html'],
  ['Edys Car Simulator', 'Racing,Strategy', 'https://www.onlinegames.io/media/posts/238/Edys-Car-Simulator-Online.jpg', 'https://www.onlinegames.io/games/2022/unity/edys-car-simulator/index.html'],
  ['Fast Food Rush', 'Casual,Strategy', 'https://www.onlinegames.io/media/posts/979/fast-food-rush.jpg', 'https://cloud.onlinegames.io/games/2025/unity/fast-food-rush/index-og.html'],
  ['Dublix', 'Racing,Casual', 'https://www.onlinegames.io/media/posts/1126/dublix.webp', 'https://cloud.onlinegames.io/games/2025/unity4/dublix/game-og.html'],
  ['Snaker io', 'Endless,Casual', 'https://www.onlinegames.io/media/posts/1261/snaker-io.webp', 'https://cloud.onlinegames.io/games/2026/more/snaker-io/game.html'],
  ['Checkout Frenzy', 'Strategy,Casual', 'https://www.onlinegames.io/media/posts/974/checkout-frenzy-cashier-game.jpg', 'https://cloud.onlinegames.io/games/2025/unity/checkout-frenzy/index-og.html'],
  ['ArmedForces.io', 'Shooter,Survival', 'https://www.onlinegames.io/media/posts/234/Armed-Forces-io.jpg', 'https://www.onlinegames.io/games/2021/unity3/armedforces-io/index.html'],
  ['Drako IO', 'Fighting,Strategy', 'https://www.onlinegames.io/media/posts/1304/drako-io.webp', 'https://cloud.onlinegames.io/games/2022/unity/drako-io/game.html'],
  ['Tile Match', 'Puzzle,Board,Strategy', 'https://www.onlinegames.io/media/posts/939/tile-match.jpg', 'https://www.onlinegames.io/games/2023/unity/tile-match/index.html'],
  ['Pixel Paint', 'Puzzle,Casual', 'https://assets.playkovo.com/games/pixel-paint/cover/0f7b5480-ba7d-4d6a-9189-782606a0a114.webp', 'https://playkovo.com/embed/pixel-paint'],
  ['Circle Bird', 'Endless,Casual', 'https://assets.playkovo.com/games/circle-bird/cover/f56d832f-95cc-425d-9b56-1ccdf9d14394.webp', 'https://playkovo.com/embed/circle-bird'],
  ['Sheep Climb', 'Endless,Casual', 'https://assets.playkovo.com/games/sheep-climb/cover/b54bef4c-b3d2-45cd-a8b5-8ff38be1660b.webp', 'https://playkovo.com/embed/sheep-climb'],
  ['Sealed Fates', 'Board,Strategy', 'https://assets.playkovo.com/games/sealed-fates/cover/bca38cd5-f311-4d9e-b9f6-ae04d9df0287.webp', 'https://playkovo.com/embed/sealed-fates'],
  ['3D Plank', 'Endless,Casual', 'https://assets.playkovo.com/games/3d-plank/cover/6a176cc9-8beb-4a98-9431-87cc29619b1d.webp', 'https://playkovo.com/embed/3d-plank'],
  ['Airplane Racer', 'Racing,Shooter', 'https://www.onlinegames.io/media/posts/268/Airplane-Racer.jpg', 'https://www.onlinegames.io/games/2022/unity/airplane-racer/index.html'],
  ['Sniper Elite', 'Shooter,Strategy', 'https://www.onlinegames.io/media/posts/127/Sniper-Elite-Online.jpg', 'https://www.onlinegames.io/games/2021/1/sniper-elite/index.html'],
  ['Jeep Racing', 'Racing,Sports', 'https://www.onlinegames.io/media/posts/564/Jeep-Racing.jpg', 'https://www.onlinegames.io/games/2023/freezenova.com/jeep-racing/index.html'],
  ['Mini Cars Racing', 'Racing,Casual', 'https://www.onlinegames.io/media/posts/1010/Mini-Cars-Racing.jpg', 'https://cloud.onlinegames.io/games/2021/unity/mini-cars-racing/index-og.html'],
  ['Draw the Car Path', 'Puzzle,Casual', 'https://www.onlinegames.io/media/posts/936/draw-the-car-path.jpg', 'https://cloud.onlinegames.io/games/2021/4/draw-the-car-path/index-og.html'],
  ['Find It', 'Puzzle,Casual', 'https://www.onlinegames.io/media/posts/940/Find-It.jpg', 'https://cloud.onlinegames.io/games/2025/unity/find-it/index-og.html'],
  ['2048', 'Puzzle,Board,Strategy', 'https://www.onlinegames.io/media/posts/916/responsive/2048-xs.jpg', 'https://cloud.onlinegames.io/games/2025/html/2048/index.html'],
  ['Snake', 'Endless,Casual', 'https://www.onlinegames.io/media/posts/919/snake.jpg', 'https://cloud.onlinegames.io/games/2024/phaser/snake/index-og.html'],
  ['Steal Brainrots Multiplayer', 'Strategy,Casual', 'https://www.onlinegames.io/media/posts/1340/steal-brainrots-multiplayer-2.webp', 'https://cloud.onlinegames.io/games/2026/unity/steal-brainrots-multiplayer/game.html'],
  ['Ultimate Moto', 'Racing,Sports', 'https://www.onlinegames.io/media/posts/1020/ultimate-moto.jpg', 'https://cloud.onlinegames.io/games/2021/2/ultimate-moto/index-og.html'],
  ['Survival Island', 'Survival,Strategy', 'https://www.onlinegames.io/media/posts/970/survival-island-gameplay.webp', 'https://cloud.onlinegames.io/games/2024/unity2/survival-island/index-og.html'],
  ['Futuristic Racer', 'Racing,Endless', 'https://www.onlinegames.io/media/posts/1051/futuristic_racer_game.webp', 'https://cloud.onlinegames.io/games/2021/2/futuristic-racer/index-og.html'],
  ['Age Of Battle', 'Strategy,Fighting', 'https://www.onlinegames.io/media/posts/1201/age-of-battle.webp', 'https://cloud.onlinegames.io/games/2026/unity/age-of-battle/game.html'],
  ['99 Nights in the Forest', 'Survival,Strategy', 'https://www.onlinegames.io/media/posts/1190/99-nights-in-the-forest.webp', 'https://cloud.onlinegames.io/games/2026/unity/99-nights-in-the-forest-survival/game.html'],
  ['Chess FreezeNova', 'Board,Strategy', 'https://www.onlinegames.io/media/posts/1116/chess-freezenova.webp', 'https://cloud.onlinegames.io/games/2025/unity3/chess/index-og.html'],
  ['Solitaire Adventure', 'Board,Puzzle', 'https://www.onlinegames.io/media/posts/519/Solitaire-Adventure-Tripeaks.jpg', 'https://www.onlinegames.io/games/2022/unity4/solitaire-adventure/index.html'],
  ['Crown Defense', 'Strategy,Casual', 'https://www.onlinegames.io/media/posts/1098/crown-defense-online.webp', 'https://cloud.onlinegames.io/games/2025/construct/337/crown-defense/index-og.html'],
  ['Snake Football', 'Sports,Casual', 'https://www.onlinegames.io/media/posts/706/Snake-Football.jpg', 'https://www.onlinegames.io/games/2023/construct/200/snake-football/index.html'],
  ['Basketball King', 'Sports,Casual', 'https://www.onlinegames.io/media/posts/907/basketball-king.jpg', 'https://cloud.onlinegames.io/games/2024/construct/316/basketball-king/index-og.html'],
  ['Stickman Destruction', 'Stick man,Casual', 'https://www.onlinegames.io/media/posts/233/Stickman-Destruction.jpg', 'https://www.onlinegames.io/games/2021/unity3/stickman-destruction/index.html'],
  ['Crazy Stickman Physics', 'Stick man,Casual', 'https://www.onlinegames.io/media/posts/715/Crazy-Stickman-Physics.jpg', 'https://www.onlinegames.io/games/2023/construct/185/crazy-stickman-physics/index.html'],
  ['Tiny Crash Fighters', 'Fighting,Strategy', 'https://www.onlinegames.io/media/posts/622/Tiny-Crash-Fighters.jpg', 'https://www.onlinegames.io/games/2023/construct/285/tiny-crash-fighters/index.html'],
  ['Geometry Dart 3D', 'Endless,Casual', 'https://www.onlinegames.io/media/posts/1433/geometry-dart-3d-2.webp', 'https://cloud.onlinegames.io/games/2026/unity/geometry-dart-3d/game.html'],
  ['Mini Shooters', 'Shooter,Fighting', 'https://www.onlinegames.io/media/posts/313/Mini-Nova-Shooters-2.jpg', 'https://www.onlinegames.io/games/2021/5/mini-shooters/index.html'],
  ['Rooftop Duel', 'Fighting,Shooter', 'https://www.onlinegames.io/media/posts/1002/Rooftop-Duel-Online.jpg', 'https://cloud.onlinegames.io/games/2025/construct/213/rooftop-duel/index-og.html'],
  ['Funny Shooter Bro', 'Shooter,Fighting', 'https://www.onlinegames.io/media/posts/735/Funny-Shooter-Bro.jpg', 'https://www.onlinegames.io/games/2024/unity/funny-shooter-bro/index.html'],
  ['Kawaii Shooter', 'Shooter,Casual', 'https://www.onlinegames.io/media/posts/844/Kawaii-Shooter.jpg', 'https://cloud.onlinegames.io/games/2024/unity/kawaii-shooter/index-og.html'],
  ['Global Guesser', 'Puzzle,Casual', 'https://www.onlinegames.io/media/posts/972/global-guesser.jpg', 'https://cloud.onlinegames.io/games/2025/html/global-guesser/index-og.html#/'],
  ['Love Tester', 'Casual,Puzzle', 'https://www.onlinegames.io/media/posts/152/love-tester.jpg', 'https://www.onlinegames.io/games/2021/3/love-tester/index.html'],
  ['CSGO Surf', 'Endless,Casual', 'https://pub-c77eb84ebd5c408aa81bb7f3302cac57.r2.dev/attached_assets/game_icons/Cluster%20Rush.webp', 'https://nite.games/embed/csgo-surf'],
  ['Skate 3', 'Sports,Endless', 'https://nite.games/skate-3.webp', 'https://nite.games/embed/skate-3'],
  ['Doom 3', 'Shooter,Survival', 'https://pub-c77eb84ebd5c408aa81bb7f3302cac57.r2.dev/attached_assets/game_icons/Doom%203.webp', 'https://nite.games/embed/doom-3'],
  ['Dark Forces', 'Shooter,Strategy', 'https://pub-c77eb84ebd5c408aa81bb7f3302cac57.r2.dev/attached_assets/game_icons/dark-forces.webp', 'https://nite.games/embed/dark-forces'],
  ['Spyro Adventure', 'Casual,Strategy', 'https://pub-c77eb84ebd5c408aa81bb7f3302cac57.r2.dev/attached_assets/game_icons/Spyro%20Adventure.webp', 'https://nite.games/embed/spyro-adventure'],
  ['007 Everything or Nothing', 'Shooter,Fighting', 'https://pub-c77eb84ebd5c408aa81bb7f3302cac57.r2.dev/attached_assets/game_icons/007%20Everything%20or%20Nothing.webp', 'https://nite.games/embed/007-everything-or-nothing'],
  ['Stickman Hook', 'Stick man,Endless', 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=204,height=204,fit=cover,f=auto/99e090d154caf30f3625df7e456d5984/stickman-hook-logo.png', 'https://nite.games/embed/stickman-hook'],
  ['Shadow Fight 2', 'Fighting,Stick man', 'https://www.madkidgames.com/games/shadow-fight-2/thumb_2.jpg', 'https://www.madkidgames.com/full/shadow-fight-2'],
  ['Drive for Speed', 'Racing,Casual', 'https://www.madkidgames.com/games/drive-for-speed-simulator/thumb_2.jpg', 'https://www.madkidgames.com/full/drive-for-speed-simulator'],
  ['Vector 2', 'Endless,Stick man', 'https://www.madkidgames.com/games/vector-2/thumb_2.jpg', 'https://www.madkidgames.com/full/vector-2'],
  ['Slope 3D', 'Endless,Racing', 'https://play-lh.googleusercontent.com/Ev5gkPTONr-1k1r7erT0iiW-pUZoGUH_6FVQdD91e9ghSAqZRMTaFVGQW5Z6PLOfFgxZnJhdEBE2z-TgfZ1bsg=w240-h240-rw', 'https://nite.games/embed/slope'],
  ['Moto X3M', 'Racing,Sports', 'https://play-lh.googleusercontent.com/_S9XtyzKJmaT9XN5Mo37kRefwSA4KU-8K4PXBubCqNY3KZvkm_UqcKCuOPFPQSMp6hlGUJnxbamNraYQrZffdA=w240-h240-rw', 'https://nite.games/embed/moto-x3m'],
  ['Half-Life', 'Shooter,Survival', 'https://cdn.akamai.steamstatic.com/steam/apps/70/header.jpg', 'https://nite.games/embed/half-life'],
  ['ULTRAKILL', 'Shooter,Fighting', 'https://cdn.akamai.steamstatic.com/steam/apps/1229490/header.jpg', 'https://nite.games/embed/ultrakill']
]

export const CATALOG_GAMES: readonly CatalogGame[] = RAW_CATALOG.map(([title, cats, img, url], i) => {
  const tagList = cats
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3)

  return {
    id: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${i}`,
    title,
    cats,
    catsLower: cats.toLowerCase(),
    tagList: tagList.length ? tagList : ['Casual'],
    firstCat: tagList[0] || 'Casual',
    img,
    url
  }
})
