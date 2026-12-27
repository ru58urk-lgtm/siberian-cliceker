const translations = {
  ru: {
    title: 'Кликер', clickButton: 'Кликни меня', buyButton: 'Купить x2 за {cost} ₽',
    resetButton: '🔄 Сбросить прогресс', resetConfirm: 'Сбросить обычный прогресс? Достижения, статистика и престиж сохранятся.',
    hardResetButton: '🗑️ Полный сброс', hardResetConfirm: 'ПОЛНЫЙ СБРОС! Будут удалены ВСЕ данные: прогресс, достижения, статистика, престиж, улучшения и настройки. Это действие необратимо. Продолжить?',
    musicButton: 'Музыка', shopButton: 'Магазин', achievementsButton: 'Достижения',
    statsButton: 'Статистика', bonusButton: 'Бонус', bonusButtonDone: 'Уже получено',
    prestigeButton: 'Космическая пыль', stockButton: 'Акции',
    soundOn: 'Звук: вкл', soundOff: 'Звук: выкл',
    totalClicksLabel: 'Кликов: {n}', cpsLabel: 'CPS: {n}',
    playTimeLabel: 'В игре: {m}м {s}с', playTimeLabelH: 'В игре: {h}ч {m}м',
    prestigePointsLabel: '✦ Пыль: {n}',
    locationLabel: 'Локация: {name}',
    locCave: 'Пещера', locDepth: 'Глубина', locMountain: 'Гора', locVolcano: 'Вулкан', locCore: 'Ядро Земли', locSpace: 'Космос',
    trackSlow: 'Медленный', trackMedium: 'Средний', trackFast: 'Быстрый',
    play: 'Играть', pause: 'Пауза',
    incomeLabel: '+{income} ₽ в секунду', boostLabel: 'Буст ×{mult} осталось {s}с',
    autoTitle: 'Автокликер', autoDesc: '+{perSec} ₽ в секунду. Цена: {cost} ₽.',
    gifTitle: 'Гифка на экран', gifDesc: 'Анимированная картинка и +1 ₽ в секунду. Цена: {cost} ₽.', gifBought: 'Куплено',
    boosterTitle: 'Ускоритель', boosterDesc: 'Умножает пассивный доход на 2. Цена: {cost} ₽.', bought: 'Куплено',
    minerTitle: 'Нанять шахтёра', minerDesc: 'Шахтёр ходит внизу экрана и добывает блоки. Цена: {cost} ₽.', minerBought: 'Шахтёр уже работает',
    pickTitle: 'Улучшить кирку', pickLevel: 'Уровень: {level}. Скорость x{mult}. Цена: {cost} ₽.', pickMax: 'Макс. уровень',
    secondMinerTitle: 'Двойной шахтёр', secondMinerDesc: 'Второй шахтёр со своей дорожкой и блоками. Цена: {cost} ₽.', secondMinerBought: 'Двойной шахтёр работает',
    cartTitle: 'Тележка для руды', cartDesc: '+50% к очкам с блоков. Цена: {cost} ₽.', cartBought: 'Тележка куплена',
    energyTitle: 'Энергетик', energyDesc: 'Буст ×3 на 30 секунд. Цена: {cost} ₽.', energyCooldown: 'Буст уже активен',
    stockShopTitle: 'Биржа акций', stockShopDesc: 'Открывает панель акций: покупай и продавай акции. Цена: {cost} ₽.', stockShopBought: 'Биржа открыта',
    stockTitle: 'Биржа акций',
    stockBuyBtn: 'Купить 1', stockSellBtn: 'Продать 1', stockSellAllBtn: 'Продать всё',
    locDepthTitle: 'Глубина', locDepthDesc: 'Новые блоки: обсидиан. Цена: {cost} ₽.', locDepthBought: 'Открыто',
    locMountainTitle: 'Гора', locMountainDesc: 'Новые блоки: обсидиан и железо. Цена: {cost} ₽.', locMountainBought: 'Открыто',
    locVolcanoTitle: 'Вулкан', locVolcanoDesc: 'Новые блоки: магма, метеорит. Цена: {cost} ₽.', locVolcanoBought: 'Открыто',
    locCoreTitle: 'Ядро Земли', locCoreDesc: 'Новые блоки: магма, обсидиан, метеорит. Цена: {cost} ₽.', locCoreBought: 'Открыто',
    locSpaceTitle: 'Космос', locSpaceDesc: 'Новые блоки: звёздная руда, тёмная материя. Цена: {cost} ₽.', locSpaceBought: 'Открыто',
    achFirstClickTitle: 'Добро пожаловать', achFirstClickDesc: 'Сделать первый клик',
    achThousandClicksTitle: 'Бывалый', achThousandClicksDesc: 'Сделать 1 000 кликов',
    achShopperTitle: 'Скупщик', achShopperDesc: 'Купить всё, что есть в магазине',
    achPickMasterTitle: 'Кирка-мастер', achPickMasterDesc: 'Прокачать кирку до 5 уровня (нужен шахтёр)',
    achRestartTitle: 'Начать заново', achRestartDesc: 'Нажать «Сбросить прогресс»',
    achTenThousandTitle: '10 000 кликов', achTenThousandDesc: 'Сделать 10 000 кликов',
    achHundredKTitle: '100 000 ₽', achHundredKDesc: 'Накопить 100 000 ₽',
    achBoosterTitle: 'Ускоритель', achBoosterDesc: 'Купить ускоритель',
    achTenBlocksTitle: '10 блоков подряд', achTenBlocksDesc: 'Разбить 10 блоков подряд шахтёром',
    achFirstPrestigeTitle: 'Первый престиж', achFirstPrestigeDesc: 'Сделать первый престиж',
    achPrestigeCollectorTitle: 'Коллекционер пыли', achPrestigeCollectorDesc: 'Накопить 10 космической пыли',
    achPrestigeMasterTitle: 'Мастер пыли', achPrestigeMasterDesc: 'Сделать 5 престижей',
    achPrestigeFifthTitle: 'Пятый престиж', achPrestigeFifthDesc: 'Сделать 5 престижей',
    achCasinoJackpotTitle: 'Сорвал джекпот',
    achCasinoJackpotDesc: 'Выиграть в казино 10 000 ₽',
    achCasinoStreak10Title: '10 побед подряд',
    achCasinoStreak10Desc: 'Выиграть в казино 10 раз подряд',
    achCasinoLoseAllTitle: 'Проиграл всё',
    achCasinoLoseAllDesc: 'Проиграть в казино 1 000 ₽',
    achNoPrestigeTitle: 'Без перерождений', achNoPrestigeDesc: 'Скупить весь магазин, все не-престижные достижения, 50% улучшений пыли и ни разу не сделать престиж',
    earned: 'Получено', notEarned: 'Не получено', toastEarned: 'Вы выполнили достижение: {title}',
    statTotalClicks: 'Всего кликов: {v}', statTotalEarned: 'Всего ₽ заработано: {v}',
    statBlocksBroken: 'Блоков разбито: {v}', statPlayTime: 'Время в игре: {v}',
    statUpgradesBought: 'Куплено апгрейдов: {v}', statPrestigeCount: 'Количество престижей: {v}',
    statPrestigeMult: 'Множитель престижа: ×{v}',
    critLabel: 'Крит! ×5',
    prestigeInfo: '✦ Космическая пыль: <b>{points}</b><br>Номер престижа: <b>{count}</b><br>Планка: <b>{need} ₽ за 1 ✦</b><br>Накоплено с прошлого престижа: <b>{progress}</b><br>Можно получить: <b>{gain} ✦</b><br>Множитель: <b>×{mult}</b>',
    prestigeDo: 'Сделать престиж (+{gain} ✦)',
    prestigeDoDisabled: 'Нужно ещё {remaining} ₽',
    prestigeConfirmTitle: 'Сделать престиж?',
    prestigeConfirmText: 'Обычный прогресс (рубли, апгрейды, шахтёры, кирка) будет сброшен. Вы получите +{gain} космической пыли и множитель ×2. Планка следующего очка вырастет. Достижения, статистика и улучшения за пыль сохранятся.',
    prestigeUpClickTitle: 'Улучшение клика',
    prestigeUpClickDesc: '+1 к силе клика за уровень. Цена: {cost} ✦.',
    prestigeUpStartTitle: 'Улучшение старта',
    prestigeUpStartDesc: 'Стартовый капитал +100 ₽ и скидка 5% на апгрейды за уровень. Цена: {cost} ✦.',
    prestigeUpIncomeTitle: 'Множитель дохода',
    prestigeUpIncomeDesc: '+10% к доходу шахтёров и пассивному доходу за уровень. Цена: {cost} ✦.',
    prestigeUpCritTitle: 'Критический шанс',
    prestigeUpCritDesc: '+2% к шансу крита за уровень. Цена: {cost} ✦.',
    prestigeUpGoldTitle: 'Золотая жила',
    prestigeUpGoldDesc: '+10 очков к золотому блоку за уровень. Цена: {cost} ✦.',
    maxLevel: 'Макс. уровень',
    yes: 'Да', no: 'Нет',
    exchangerButton: 'Обменник',
    dollarClickTitle: 'Долларовый клик', dollarClickDesc: '+{n} к силе клика за уровень. Цена: {cost} $.',
    dollarMinerTitle: 'Долларовый шахтёр', dollarMinerDesc: '+{n}% к очкам шахтёров за уровень. Цена: {cost} $.',
    dollarIncomeTitle: 'Долларовый доход', dollarIncomeDesc: '+{n}% к пассивному доходу за уровень. Цена: {cost} $.',
    dustMined: '+{n} космической пыли'
  },
  en: {
    title: 'Clicker', clickButton: 'Click me', buyButton: 'Buy x2 for {cost} ₽',
    resetButton: '🔄 Reset progress', resetConfirm: 'Reset regular progress? Achievements, statistics and prestige are kept.',
    hardResetButton: '🗑️ Full reset', hardResetConfirm: 'FULL RESET! ALL data will be deleted: progress, achievements, statistics, prestige, upgrades and settings. This cannot be undone. Continue?',
    musicButton: 'Music', shopButton: 'Shop', achievementsButton: 'Achievements',
    statsButton: 'Statistics', bonusButton: 'Bonus', bonusButtonDone: 'Already claimed',
    prestigeButton: 'Cosmic Dust', stockButton: 'Stocks',
    soundOn: 'Sound: on', soundOff: 'Sound: off',
    totalClicksLabel: 'Clicks: {n}', cpsLabel: 'CPS: {n}',
    playTimeLabel: 'Played: {m}m {s}s', playTimeLabelH: 'Played: {h}h {m}m',
    prestigePointsLabel: '✦ Dust: {n}',
    locationLabel: 'Location: {name}',
    locCave: 'Cave', locDepth: 'Depth', locMountain: 'Mountain', locVolcano: 'Volcano', locCore: 'Earth Core', locSpace: 'Space',
    trackSlow: 'Slow', trackMedium: 'Medium', trackFast: 'Fast',
    play: 'Play', pause: 'Pause',
    incomeLabel: '+{income} ₽ per second', boostLabel: 'Boost ×{mult}: {s}s left',
    autoTitle: 'Auto Clicker', autoDesc: '+{perSec} ₽ per second. Cost: {cost} ₽.',
    gifTitle: 'GIF on screen', gifDesc: 'Animated picture and +1 ₽ per second. Cost: {cost} ₽.', gifBought: 'Bought',
    boosterTitle: 'Booster', boosterDesc: 'Multiplies passive income by 2. Cost: {cost} ₽.', bought: 'Bought',
    minerTitle: 'Hire miner', minerDesc: 'The miner walks at the bottom of the screen and mines blocks. Cost: {cost} ₽.', minerBought: 'Miner is already working',
    pickTitle: 'Upgrade pickaxe', pickLevel: 'Level: {level}. Speed x{mult}. Cost: {cost} ₽.', pickMax: 'Max level',
    secondMinerTitle: 'Double miner', secondMinerDesc: 'A second miner with its own lane and blocks. Cost: {cost} ₽.', secondMinerBought: 'Double miner is working',
    cartTitle: 'Ore cart', cartDesc: '+50% points from blocks. Cost: {cost} ₽.', cartBought: 'Cart bought',
    energyTitle: 'Energy drink', energyDesc: 'Boost ×3 for 30 seconds. Cost: {cost} ₽.', energyCooldown: 'Boost is already active',
    stockShopTitle: 'Stock exchange', stockShopDesc: 'Opens the stock panel: buy and sell stocks. Cost: {cost} ₽.', stockShopBought: 'Exchange is open',
    stockTitle: 'Stock exchange',
    stockBuyBtn: 'Buy 1', stockSellBtn: 'Sell 1', stockSellAllBtn: 'Sell all',
    locDepthTitle: 'Depth', locDepthDesc: 'New blocks: obsidian. Cost: {cost} ₽.', locDepthBought: 'Unlocked',
    locMountainTitle: 'Mountain', locMountainDesc: 'New blocks: obsidian and iron. Cost: {cost} ₽.', locMountainBought: 'Unlocked',
    locVolcanoTitle: 'Volcano', locVolcanoDesc: 'New blocks: magma, meteorite. Cost: {cost} ₽.', locVolcanoBought: 'Unlocked',
    locCoreTitle: 'Earth Core', locCoreDesc: 'New blocks: magma, obsidian, meteorite. Cost: {cost} ₽.', locCoreBought: 'Unlocked',
    locSpaceTitle: 'Space', locSpaceDesc: 'New blocks: star ore, dark matter. Cost: {cost} ₽.', locSpaceBought: 'Unlocked',
    achFirstClickTitle: 'Welcome', achFirstClickDesc: 'Make your first click',
    achThousandClicksTitle: 'Experienced', achThousandClicksDesc: 'Make 1,000 clicks',
    achShopperTitle: 'Shopper', achShopperDesc: 'Buy everything in the shop',
    achPickMasterTitle: 'Pickaxe master', achPickMasterDesc: 'Upgrade pickaxe to level 5 (miner required)',
    achRestartTitle: 'Start over', achRestartDesc: 'Press "Reset progress"',
    achTenThousandTitle: '10,000 clicks', achTenThousandDesc: 'Make 10,000 clicks',
    achHundredKTitle: '100,000 ₽', achHundredKDesc: 'Accumulate 100,000 ₽',
    achBoosterTitle: 'Booster', achBoosterDesc: 'Buy the booster',
    achTenBlocksTitle: '10 blocks in a row', achTenBlocksDesc: 'Break 10 blocks in a row with the miner',
    achFirstPrestigeTitle: 'First prestige', achFirstPrestigeDesc: 'Make your first prestige',
    achPrestigeCollectorTitle: 'Dust collector', achPrestigeCollectorDesc: 'Accumulate 10 cosmic dust',
    achPrestigeMasterTitle: 'Dust master', achPrestigeMasterDesc: 'Make 5 prestiges',
    achPrestigeFifthTitle: 'Fifth prestige', achPrestigeFifthDesc: 'Make 5 prestiges',
    achCasinoJackpotTitle: 'Jackpot!',
    achCasinoJackpotDesc: 'Win 10,000 ₽ in the casino',
    achCasinoStreak10Title: '10 wins in a row',
    achCasinoStreak10Desc: 'Win 10 times in a row in the casino',
    achCasinoLoseAllTitle: 'Lost it all',
    achCasinoLoseAllDesc: 'Lose 1,000 ₽ in the casino',
    achNoPrestigeTitle: 'No rebirths', achNoPrestigeDesc: 'Buy the whole shop, all non-prestige achievements, 50% of dust upgrades and never prestige',
    earned: 'Earned', notEarned: 'Not earned', toastEarned: 'Achievement unlocked: {title}',
    statTotalClicks: 'Total clicks: {v}', statTotalEarned: 'Total ₽ earned: {v}',
    statBlocksBroken: 'Blocks broken: {v}', statPlayTime: 'Play time: {v}',
    statUpgradesBought: 'Upgrades bought: {v}', statPrestigeCount: 'Prestige count: {v}',
    statPrestigeMult: 'Prestige multiplier: ×{v}',
    critLabel: 'Crit! ×5',
    prestigeInfo: '✦ Cosmic dust: <b>{points}</b><br>Prestige number: <b>{count}</b><br>Rate: <b>{need} ₽ per 1 ✦</b><br>Earned since last prestige: <b>{progress}</b><br>Can get now: <b>{gain} ✦</b><br>Multiplier: <b>×{mult}</b>',
    prestigeDo: 'Make prestige (+{gain} ✦)',
    prestigeDoDisabled: 'Need {remaining} ₽',
    prestigeConfirmTitle: 'Make prestige?',
    prestigeConfirmText: 'Regular progress (₽, upgrades, miners, pickaxe) will be reset. You will get +{gain} cosmic dust and a ×2 multiplier. The next prestige point rate will increase. Achievements, statistics and prestige upgrades are kept.',
    prestigeUpClickTitle: 'Click upgrade',
    prestigeUpClickDesc: '+1 to click power per level. Cost: {cost} ✦.',
    prestigeUpStartTitle: 'Start upgrade',
    prestigeUpStartDesc: 'Starting capital +100 ₽ and 5% discount on upgrades per level. Cost: {cost} ✦.',
    prestigeUpIncomeTitle: 'Income multiplier',
    prestigeUpIncomeDesc: '+10% to miner and passive income per level. Cost: {cost} ✦.',
    prestigeUpCritTitle: 'Crit chance',
    prestigeUpCritDesc: '+2% to crit chance per level. Cost: {cost} ✦.',
    prestigeUpGoldTitle: 'Gold vein',
    prestigeUpGoldDesc: '+10 points to gold block per level. Cost: {cost} ✦.',
    maxLevel: 'Max level',
    yes: 'Yes', no: 'No',
    exchangerButton: 'Exchanger',
    dollarClickTitle: 'Dollar click', dollarClickDesc: '+{n} to click power per level. Cost: {cost} $.',
    dollarMinerTitle: 'Dollar miner', dollarMinerDesc: '+{n}% to miner points per level. Cost: {cost} $.',
    dollarIncomeTitle: 'Dollar income', dollarIncomeDesc: '+{n}% to passive income per level. Cost: {cost} $.',
    dustMined: '+{n} cosmic dust'
  }
};

const MAX_PICKAXE_LEVEL = 5;
const PICKAXE_SPEED_MULT = [1, 1.5, 2, 2.5, 3];
const BASE_CRIT_CHANCE = 0.1;
const CRIT_MULT = 5;
const BASE_GOLD_BLOCK_SCORE = 50;
const GOLD_BLOCK_MIN_MS = 30000;
const GOLD_BLOCK_MAX_MS = 60000;
const PRESTIGE_RATES = [10000, 100000, 500000, 2500000];
const PRESTIGE_MULT = 2;
const DAILY_BONUS = 500;
const STOCK_BASE_PRICE = 100;
const STOCK_TICK_MS = 4000;
const STOCK_HISTORY_MAX = 24;
const UI_THROTTLE_MS = 100;
const HEAVY_UI_THROTTLE_MS = 500;
const AUTOSAVE_MS = 1000;
const MAX_MINERS = 5;
const DUST_CHANCE = 0.01;
const BASE_EXCHANGE_RATE = 95;

const MINER_TYPES = {
  normal: { id: 'normal', name: 'Обычный', cost: 150, speedMult: 1, scoreMult: 1, color: '#3b6ea5', desc: 'Средняя скорость, средние очки.' },
  fast:   { id: 'fast',   name: 'Быстрый', cost: 500, speedMult: 2, scoreMult: 0.6, color: '#2e7d32', desc: 'Бьёт часто, меньше очков за блок.' },
  strong: { id: 'strong', name: 'Сильный', cost: 1500, speedMult: 0.5, scoreMult: 2.5, color: '#8b3a3a', desc: 'Бьёт редко, много очков за блок.' },
  gold:   { id: 'gold',   name: 'Золотой', cost: 5000, speedMult: 1, scoreMult: 2, color: '#d4a017', desc: 'Даёт бонус к очкам и шанс на золотой блок.' }
};

const MINER_PICK_STYLES = {
  wood:    { name: 'Деревянная', cost: 0,    handle: '#7a4a1e', head: '#9a9a9a' },
  stone:   { name: 'Каменная',   cost: 200,  handle: '#6a4a2a', head: '#888888' },
  iron:    { name: 'Железная',   cost: 500,  handle: '#7a4a1e', head: '#c0c0c0' },
  gold:    { name: 'Золотая',    cost: 1500, handle: '#ffd700', head: '#ffd700' },
  diamond: { name: 'Алмазная',   cost: 5000, handle: '#7fffd4', head: '#7fffd4' }
};

const MINER_COSMETICS = {
  none:   { name: 'Без косметики', cost: 0,    icon: '' },
  helmet: { name: 'Каска',         cost: 300,  icon: '⛑️' },
  hat:    { name: 'Шляпа',         cost: 600,  icon: '🎩' },
  cape:   { name: 'Плащ',          cost: 1000, icon: '🦸' }
};

const LOCATIONS = [
  { id: 'cave', nameKey: 'locCave', blocks: [
    { type: 'stone', score: 1, chance: 0.6 },
    { type: 'coal', score: 2, chance: 0.3 },
    { type: 'iron', score: 3, chance: 0.1 }
  ]},
  { id: 'depth', nameKey: 'locDepth', blocks: [
    { type: 'stone', score: 2, chance: 0.5 },
    { type: 'coal', score: 4, chance: 0.3 },
    { type: 'iron', score: 6, chance: 0.15 },
    { type: 'obsidian', score: 10, chance: 0.05 }
  ]},
  { id: 'mountain', nameKey: 'locMountain', blocks: [
    { type: 'stone', score: 5, chance: 0.4 },
    { type: 'coal', score: 8, chance: 0.3 },
    { type: 'iron', score: 12, chance: 0.2 },
    { type: 'obsidian', score: 20, chance: 0.1 }
  ]},
  { id: 'volcano', nameKey: 'locVolcano', blocks: [
    { type: 'obsidian', score: 20, chance: 0.4 },
    { type: 'magma', score: 35, chance: 0.35 },
    { type: 'meteorite', score: 50, chance: 0.25 }
  ]},
  { id: 'core', nameKey: 'locCore', blocks: [
    { type: 'obsidian', score: 40, chance: 0.35 },
    { type: 'magma', score: 70, chance: 0.35 },
    { type: 'meteorite', score: 100, chance: 0.2 },
    { type: 'gold', score: 150, chance: 0.1 }
  ]},
  { id: 'space', nameKey: 'locSpace', blocks: [
    { type: 'meteorite', score: 100, chance: 0.4 },
    { type: 'starore', score: 200, chance: 0.35 },
    { type: 'darkmatter', score: 500, chance: 0.25 }
  ]}
];

const LOCATION_COSTS = { cave: 0, depth: 10000, mountain: 50000, volcano: 250000, core: 1000000, space: 5000000 };
const PRESTIGE_UPGRADES = [
  { id: 'clickUp', titleKey: 'prestigeUpClickTitle', descKey: 'prestigeUpClickDesc', baseCost: 1, costMult: 2, maxLevel: 10 },
  { id: 'startUp', titleKey: 'prestigeUpStartTitle', descKey: 'prestigeUpStartDesc', baseCost: 2, costMult: 2, maxLevel: 10 },
  { id: 'incomeUp', titleKey: 'prestigeUpIncomeTitle', descKey: 'prestigeUpIncomeDesc', baseCost: 2, costMult: 2, maxLevel: 10 },
  { id: 'critUp', titleKey: 'prestigeUpCritTitle', descKey: 'prestigeUpCritDesc', baseCost: 3, costMult: 2, maxLevel: 10 },
  { id: 'goldUp', titleKey: 'prestigeUpGoldTitle', descKey: 'prestigeUpGoldDesc', baseCost: 3, costMult: 2, maxLevel: 10 }
];

const GAME_KEYS = [
  'clicks', 'clickPower', 'upgradeCost',
  'autoClickerLevel', 'autoClickerCost',
  'gifBought', 'boosterBought',
  'pickaxeLevel', 'pickaxeCost',
  'cartBought',
  'totalClicks', 'totalEarned', 'blocksBroken', 'blocksInRow', 'upgradesBought',
  'prestigeCount', 'prestigeMultiplier', 'prestigePoints', 'prestigePointsClaimed',
  'playTime', 'lastBonusDate', 'soundEnabled', 'lang',
  'musicVolume', 'musicTrack', 'achievements', 'prestigeUpgrades',
  'stockBought', 'stocksOwned', 'stockPrice', 'stockHistory', 'stockAvgPrice',
  'purchasedLocations', 'currentLocation', 'buyModeShop', 'buyModeBottom',
  'customClickText', 'customClickColor', 'customTextColor', 'theme',
  'clickEffect', 'frameStyle', 'frameColor',
  'miners', 'minerCustomization',
  'purchasedPickStyles', 'purchasedCosmetics', 'clothesPurchased',
  'customSoundsEnabled', 'dollars', 'exchangeRate',
  'dollarClickLevel', 'dollarMinerLevel', 'dollarIncomeLevel',
  'dollarClickCost', 'dollarMinerCost', 'dollarIncomeCost'
];

let clicks = Number(localStorage.getItem('clicks')) || 0;
let clickPower = Number(localStorage.getItem('clickPower')) || 1;
let upgradeCost = Number(localStorage.getItem('upgradeCost')) || 50;
let lang = localStorage.getItem('lang') || 'ru';
let musicVolume = localStorage.getItem('musicVolume');
musicVolume = musicVolume === null ? 0.5 : Number(musicVolume);
let musicTrack = localStorage.getItem('musicTrack') || 'slow';

let autoClickerLevel = Number(localStorage.getItem('autoClickerLevel')) || 0;
let autoClickerCost = Number(localStorage.getItem('autoClickerCost')) || 100;
let gifBought = localStorage.getItem('gifBought') === 'true';
let boosterBought = localStorage.getItem('boosterBought') === 'true';
let cartBought = localStorage.getItem('cartBought') === 'true';

let pickaxeLevel = Number(localStorage.getItem('pickaxeLevel')) || 1;
if (pickaxeLevel < 1) pickaxeLevel = 1;
if (pickaxeLevel > MAX_PICKAXE_LEVEL) pickaxeLevel = MAX_PICKAXE_LEVEL;
let pickaxeCost = Number(localStorage.getItem('pickaxeCost')) || 200;

let miners = [];
try {
  miners = JSON.parse(localStorage.getItem('miners') || '[]');
  if (!Array.isArray(miners)) miners = [];
} catch (e) { miners = []; }
miners = miners.filter(function (id) { return MINER_TYPES[id]; });
if (miners.length > MAX_MINERS) miners = miners.slice(0, MAX_MINERS);

let minerCustomization = { clothes: '#3b6ea5', pick: 'wood', cosmetic: 'none' };
try {
  var mc = JSON.parse(localStorage.getItem('minerCustomization') || '{}');
  if (mc && typeof mc === 'object') {
    if (mc.clothes) minerCustomization.clothes = mc.clothes;
    if (mc.pick && MINER_PICK_STYLES[mc.pick]) minerCustomization.pick = mc.pick;
    if (mc.cosmetic && MINER_COSMETICS[mc.cosmetic]) minerCustomization.cosmetic = mc.cosmetic;
  }
} catch (e) {}
let purchasedPickStyles = {};
try {
  purchasedPickStyles = JSON.parse(localStorage.getItem('purchasedPickStyles') || '{"wood":true}');
  if (typeof purchasedPickStyles !== 'object' || purchasedPickStyles === null) purchasedPickStyles = { wood: true };
} catch (e) { purchasedPickStyles = { wood: true }; }
let purchasedCosmetics = {};
try {
  purchasedCosmetics = JSON.parse(localStorage.getItem('purchasedCosmetics') || '{"none":true}');
  if (typeof purchasedCosmetics !== 'object' || purchasedCosmetics === null) purchasedCosmetics = { none: true };
} catch (e) { purchasedCosmetics = { none: true }; }
let clothesPurchased = localStorage.getItem('clothesPurchased') === 'true';

let totalClicks = Number(localStorage.getItem('totalClicks')) || 0;
let totalEarned = Number(localStorage.getItem('totalEarned')) || 0;
let blocksBroken = Number(localStorage.getItem('blocksBroken')) || 0;
let blocksInRow = Number(localStorage.getItem('blocksInRow')) || 0;
let upgradesBought = Number(localStorage.getItem('upgradesBought')) || 0;
let prestigeCount = Number(localStorage.getItem('prestigeCount')) || 0;
let prestigeMultiplier = Number(localStorage.getItem('prestigeMultiplier')) || 1;
let prestigePoints = Number(localStorage.getItem('prestigePoints')) || 0;
let prestigePointsClaimed = Number(localStorage.getItem('prestigePointsClaimed')) || 0;
let playTime = Number(localStorage.getItem('playTime')) || 0;
let lastBonusDate = localStorage.getItem('lastBonusDate') || '';
let soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
let customSoundsEnabled = localStorage.getItem('customSoundsEnabled') !== 'false';

let dollars = Number(localStorage.getItem('dollars')) || 0;
let exchangeRate = Number(localStorage.getItem('exchangeRate')) || BASE_EXCHANGE_RATE;
let dollarClickLevel = Number(localStorage.getItem('dollarClickLevel')) || 0;
let dollarMinerLevel = Number(localStorage.getItem('dollarMinerLevel')) || 0;
let dollarIncomeLevel = Number(localStorage.getItem('dollarIncomeLevel')) || 0;
let dollarClickCost = Number(localStorage.getItem('dollarClickCost')) || 1;
let dollarMinerCost = Number(localStorage.getItem('dollarMinerCost')) || 2;
let dollarIncomeCost = Number(localStorage.getItem('dollarIncomeCost')) || 2;

let stockBought = localStorage.getItem('stockBought') === 'true';
let stocksOwned = Number(localStorage.getItem('stocksOwned')) || 0;
let stockPrice = Number(localStorage.getItem('stockPrice')) || STOCK_BASE_PRICE;
let stockAvgPrice = Number(localStorage.getItem('stockAvgPrice')) || 0;
let stockHistory = [];
try {
  stockHistory = JSON.parse(localStorage.getItem('stockHistory') || '[]');
  if (!Array.isArray(stockHistory)) stockHistory = [];
} catch (e) { stockHistory = []; }
if (stockHistory.length === 0) stockHistory = [stockPrice];
let purchasedLocations = [];
try {
  purchasedLocations = JSON.parse(localStorage.getItem('purchasedLocations') || '["cave"]');
  if (!Array.isArray(purchasedLocations) || purchasedLocations.length === 0) purchasedLocations = ['cave'];
  if (purchasedLocations.indexOf('cave') === -1) purchasedLocations.unshift('cave');
} catch (e) { purchasedLocations = ['cave']; }
let currentLocation = localStorage.getItem('currentLocation') || 'cave';
if (!LOCATIONS.some(function (l) { return l.id === currentLocation; })) {
  currentLocation = 'cave';
}
if (purchasedLocations.indexOf(currentLocation) === -1) currentLocation = 'cave';

let prestigeUpgrades = {};
try {
  prestigeUpgrades = JSON.parse(localStorage.getItem('prestigeUpgrades') || '{}');
  if (typeof prestigeUpgrades !== 'object' || prestigeUpgrades === null) prestigeUpgrades = {};
} catch (e) { prestigeUpgrades = {}; }
PRESTIGE_UPGRADES.forEach(function (u) {
  if (typeof prestigeUpgrades[u.id] !== 'number') prestigeUpgrades[u.id] = 0;
});


let panelPositions = {};
try {
  panelPositions = JSON.parse(localStorage.getItem('panelPositions') || '{}');
  if (typeof panelPositions !== 'object' || panelPositions === null) panelPositions = {};
} catch (e) { panelPositions = {}; }

let buyModeShop = localStorage.getItem('buyModeShop') || '1';
if (['1', '10', '100', 'max'].indexOf(buyModeShop) === -1) buyModeShop = '1';
let buyModeBottom = localStorage.getItem('buyModeBottom') || '1';
if (['1', '10', '100', 'max'].indexOf(buyModeBottom) === -1) buyModeBottom = '1';

let customClickText = localStorage.getItem('customClickText') || '';
let customClickColor = localStorage.getItem('customClickColor') || '';
let customTextColor = localStorage.getItem('customTextColor') || '';
let theme = localStorage.getItem('theme') || 'dark';
let clickEffect = localStorage.getItem('clickEffect') || 'none';
if (['none', 'leaves', 'lava', 'water', 'sparks', 'snow', 'stars', 'pixels', 'blood', 'confetti', 'smoke', 'coins'].indexOf(clickEffect) === -1) clickEffect = 'none';
let frameStyle = localStorage.getItem('frameStyle') || 'none';
if (['none', 'color', 'leaves', 'water', 'lava', 'sparks', 'fire', 'electric', 'bubbles'].indexOf(frameStyle) === -1) frameStyle = 'none';
let frameColor = localStorage.getItem('frameColor') || '#ffd54f';

let clickTimestamps = [];
let boostEndTime = 0;
let stockTimer = null;
let lightningTimer = null;
let activeShopTab = 'tabClick';
let lastUIUpdate = 0;
let lastHeavyUIUpdate = 0;
let uiScheduled = false;
let lastSavedClicks = clicks;

const counterElement = document.getElementById('counter');
const incomeDisplay = document.getElementById('incomeDisplay');
const boostDisplay = document.getElementById('boostDisplay');
const buttonElement = document.getElementById('clickBtn');
const clickFrame = document.getElementById('clickFrame');
const buyButton = document.getElementById('buyBtn');
const resetButton = document.getElementById('resetBtn');
const hardResetButton = document.getElementById('hardResetBtn');
const musicButton = document.getElementById('musicBtn');
const musicPanel = document.getElementById('musicPanel');
const trackSelect = document.getElementById('trackSelect');
const volumeSlider = document.getElementById('volumeSlider');
const playPauseBtn = document.getElementById('playPauseBtn');
const customSoundsToggle = document.getElementById('customSoundsToggle');
const langButton = document.getElementById('langBtn');
const shopButton = document.getElementById('shopBtn');
const shopPanel = document.getElementById('shopPanel');
const achButton = document.getElementById('achBtn');
const achPanel = document.getElementById('achievementsPanel');
const statsButton = document.getElementById('statsBtn');
const statsPanel = document.getElementById('statsPanel');
const stockButton = document.getElementById('stockBtn');
const stockPanel = document.getElementById('stockPanel');
const exchangerButton = document.getElementById('exchangerBtn');
const exchangerPanel = document.getElementById('exchangerPanel');
const exchangeRateEl = document.getElementById('exchangeRate');
const dollarsInExchanger = document.getElementById('dollarsInExchanger');
const rublesInExchanger = document.getElementById('rublesInExchanger');
const buyDollarsBtn = document.getElementById('buyDollarsBtn');
const sellDollarsBtn = document.getElementById('sellDollarsBtn');
const buyAllDollarsBtn = document.getElementById('buyAllDollarsBtn');
const sellAllDollarsBtn = document.getElementById('sellAllDollarsBtn');
const stockPriceEl = document.getElementById('stockPrice');
const stockChangeEl = document.getElementById('stockChange');
const stockChartEl = document.getElementById('stockChart');
const stocksOwnedEl = document.getElementById('stocksOwned');
const stockAvgPriceEl = document.getElementById('stockAvgPrice');
const stockPortfolioEl = document.getElementById('stockPortfolio');
const stockProfitEl = document.getElementById('stockProfit');
const stockBuyBtn = document.getElementById('stockBuyBtn');
const stockSellBtn = document.getElementById('stockSellBtn');
const stockSellAllBtn = document.getElementById('stockSellAllBtn');
const stockBuy25Btn = document.getElementById('stockBuy25Btn');
const stockBuy50Btn = document.getElementById('stockBuy50Btn');
const stockBuy100Btn = document.getElementById('stockBuy100Btn');
const stockSell25Btn = document.getElementById('stockSell25Btn');
const stockSell50Btn = document.getElementById('stockSell50Btn');
const stockSell100Btn = document.getElementById('stockSell100Btn');
const prestigeButton = document.getElementById('prestigeBtn');
const prestigePanel = document.getElementById('prestigePanel');
const prestigePanelInner = document.getElementById('prestigePanelInner');
const prestigeInfo = document.getElementById('prestigeInfo');
const prestigeUpgradesContainer = document.getElementById('prestigeUpgrades');
const prestigeDoBtn = document.getElementById('prestigeDoBtn');
const bonusButton = document.getElementById('bonusBtn');
const soundButton = document.getElementById('soundBtn');
const customButton = document.getElementById('customBtn');
const customPanel = document.getElementById('customPanel');
const customTextInput = document.getElementById('customTextInput');
const customColorInput = document.getElementById('customColorInput');
const customTextColorInput = document.getElementById('customTextColorInput');
const themeSelect = document.getElementById('themeSelect');
const clickEffectSelect = document.getElementById('clickEffectSelect');
const frameStyleSelect = document.getElementById('frameStyleSelect');
const frameColorInput = document.getElementById('frameColorInput');
const frameColorRow = document.getElementById('frameColorRow');
const minerClothesInput = document.getElementById('minerClothesInput');
const minerPickSelect = document.getElementById('minerPickSelect');
const minerCosmeticSelect = document.getElementById('minerCosmeticSelect');
const toastContainer = document.getElementById('toastContainer');
const totalClicksDisplay = document.getElementById('totalClicksDisplay');
const cpsDisplay = document.getElementById('cpsDisplay');
const playTimeDisplay = document.getElementById('playTimeDisplay');
const prestigePointsDisplay = document.getElementById('prestigePointsDisplay');
const dollarsDisplay = document.getElementById('dollarsDisplay');
const locationDisplay = document.getElementById('locationDisplay');
const buyAutoBtn = document.getElementById('buyAutoBtn');
const buyGifBtn = document.getElementById('buyGifBtn');
const buyBoosterBtn = document.getElementById('buyBoosterBtn');
const buyMinerNormalBtn = document.getElementById('buyMinerNormalBtn');
const buyMinerFastBtn = document.getElementById('buyMinerFastBtn');
const buyMinerStrongBtn = document.getElementById('buyMinerStrongBtn');
const buyMinerGoldBtn = document.getElementById('buyMinerGoldBtn');
const buyPickBtn = document.getElementById('buyPickBtn');
const buyCartBtn = document.getElementById('buyCartBtn');
const buyEnergyBtn = document.getElementById('buyEnergyBtn');
const buyStockBtn = document.getElementById('buyStockBtn');
const buyClickUpgradeBtn = document.getElementById('buyClickUpgradeBtn');
const buyPrestigeClickBtn = document.getElementById('buyPrestigeClickBtn');
const buyPrestigeStartBtn = document.getElementById('buyPrestigeStartBtn');
const buyPrestigeIncomeBtn = document.getElementById('buyPrestigeIncomeBtn');
const buyPrestigeCritBtn = document.getElementById('buyPrestigeCritBtn');
const buyPrestigeGoldBtn = document.getElementById('buyPrestigeGoldBtn');
const buyLocationDepthBtn = document.getElementById('buyLocationDepthBtn');
const buyLocationMountainBtn = document.getElementById('buyLocationMountainBtn');
const buyLocationVolcanoBtn = document.getElementById('buyLocationVolcanoBtn');
const buyLocationCoreBtn = document.getElementById('buyLocationCoreBtn');
const buyLocationSpaceBtn = document.getElementById('buyLocationSpaceBtn');
const buyDollarClickBtn = document.getElementById('buyDollarClickBtn');
const buyDollarMinerBtn = document.getElementById('buyDollarMinerBtn');
const buyDollarIncomeBtn = document.getElementById('buyDollarIncomeBtn');
const autoTitle = document.getElementById('autoTitle');
const autoDesc = document.getElementById('autoDesc');
const gifTitle = document.getElementById('gifTitle');
const gifDesc = document.getElementById('gifDesc');
const boosterTitle = document.getElementById('boosterTitle');
const boosterDesc = document.getElementById('boosterDesc');
const minerNormalTitle = document.getElementById('minerNormalTitle');
const minerNormalDesc = document.getElementById('minerNormalDesc');
const minerFastTitle = document.getElementById('minerFastTitle');
const minerFastDesc = document.getElementById('minerFastDesc');
const minerStrongTitle = document.getElementById('minerStrongTitle');
const minerStrongDesc = document.getElementById('minerStrongDesc');
const minerGoldTitle = document.getElementById('minerGoldTitle');
const minerGoldDesc = document.getElementById('minerGoldDesc');
const pickTitle = document.getElementById('pickTitle');
const pickDesc = document.getElementById('pickDesc');
const cartTitle = document.getElementById('cartTitle');
const cartDesc = document.getElementById('cartDesc');
const energyTitle = document.getElementById('energyTitle');
const energyDesc = document.getElementById('energyDesc');
const stockTitle = document.getElementById('stockTitle');
const stockDesc = document.getElementById('stockDesc');
const locDepthTitle = document.getElementById('locDepthTitle');
const locDepthDesc = document.getElementById('locDepthDesc');
const locMountainTitle = document.getElementById('locMountainTitle');
const locMountainDesc = document.getElementById('locMountainDesc');
const locVolcanoTitle = document.getElementById('locVolcanoTitle');
const locVolcanoDesc = document.getElementById('locVolcanoDesc');
const locCoreTitle = document.getElementById('locCoreTitle');
const locCoreDesc = document.getElementById('locCoreDesc');
const locSpaceTitle = document.getElementById('locSpaceTitle');
const locSpaceDesc = document.getElementById('locSpaceDesc');
const clickUpTitle = document.getElementById('clickUpTitle');
const clickUpDesc = document.getElementById('clickUpDesc');
const pClickTitle = document.getElementById('pClickTitle');
const pClickDesc = document.getElementById('pClickDesc');
const pStartTitle = document.getElementById('pStartTitle');
const pStartDesc = document.getElementById('pStartDesc');
const pIncomeTitle = document.getElementById('pIncomeTitle');
const pIncomeDesc = document.getElementById('pIncomeDesc');
const pCritTitle = document.getElementById('pCritTitle');
const pCritDesc = document.getElementById('pCritDesc');
const pGoldTitle = document.getElementById('pGoldTitle');
const pGoldDesc = document.getElementById('pGoldDesc');
const dClickTitle = document.getElementById('dClickTitle');
const dClickDesc = document.getElementById('dClickDesc');
const dMinerTitle = document.getElementById('dMinerTitle');
const dMinerDesc = document.getElementById('dMinerDesc');
const dIncomeTitle = document.getElementById('dIncomeTitle');
const dIncomeDesc = document.getElementById('dIncomeDesc');
const minerCountLabel = document.getElementById('minerCountLabel');

const minerArea = document.getElementById('minerArea');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalYes = document.getElementById('modalYes');
const modalNo = document.getElementById('modalNo');
const particleLayer = document.getElementById('particleLayer');
const lightningLayer = document.getElementById('lightningLayer');

function setText(el, text) { if (el) el.textContent = text; }
function setDisabled(el, v) { if (el) el.disabled = v; }
function addListener(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

let modalCallback = null;

function openModal(title, text, onYes, yesClass) {
  setText(modalTitle, title);
  setText(modalText, text);
  modalCallback = onYes;
  if (modalYes) modalYes.className = yesClass || 'primary';
  if (modalBackdrop) modalBackdrop.classList.add('show');
}
function closeModal() {
  if (modalBackdrop) modalBackdrop.classList.remove('show');
  modalCallback = null;
}
if (modalYes) modalYes.addEventListener('click', function () {
  const cb = modalCallback;
  closeModal();
  if (cb) cb();
});
if (modalNo) modalNo.addEventListener('click', closeModal);

const BIG_SUFFIXES = [
  { value: 1e63, suffix: 'Vg' },
  { value: 1e60, suffix: 'Ng' },
  { value: 1e57, suffix: 'Qd' },
  { value: 1e54, suffix: 'Sx' },
  { value: 1e51, suffix: 'Sp' },
  { value: 1e48, suffix: 'Oc' },
  { value: 1e45, suffix: 'No' },
  { value: 1e42, suffix: 'Dc' },
  { value: 1e39, suffix: 'Ud' },
  { value: 1e36, suffix: 'Dd' },
  { value: 1e33, suffix: 'Dc' },
  { value: 1e30, suffix: 'No' },
  { value: 1e27, suffix: 'Oc' },
  { value: 1e24, suffix: 'Sp' },
  { value: 1e21, suffix: 'Sx' },
  { value: 1e18, suffix: 'Qi' },
  { value: 1e15, suffix: 'Qa' },
  { value: 1e12, suffix: 'T' },
  { value: 1e9,  suffix: 'B' },
  { value: 1e6,  suffix: 'M' },
  { value: 1e3,  suffix: 'K' }
];

function formatNumber(n) {
  if (n === null || n === undefined || typeof n === 'object') return '0';
  n = Number(n);
  if (!isFinite(n)) return '∞';
  if (n < 1000) return String(Math.floor(n));
  for (let i = 0; i < BIG_SUFFIXES.length; i++) {
    if (n >= BIG_SUFFIXES[i].value) {
      const val = n / BIG_SUFFIXES[i].value;
      const rounded = val.toFixed(1);
      const trimmed = rounded.endsWith('.0') ? rounded.slice(0, -2) : rounded;
      return trimmed + BIG_SUFFIXES[i].suffix;
    }
  }
  return String(Math.floor(n));
}

function formatRub(n) {
  return formatNumber(n) + ' ₽';
}

function t(key) { return translations[lang][key]; }

function getBoostMult() { return Date.now() < boostEndTime ? 3 : 1; }
function getBoostRemaining() { const ms = boostEndTime - Date.now(); return ms > 0 ? Math.ceil(ms / 1000) : 0; }

function getPrestigeRate() {
  const idx = Math.min(prestigeCount, PRESTIGE_RATES.length - 1);
  let rate = PRESTIGE_RATES[idx];
  if (prestigeCount >= PRESTIGE_RATES.length) {
    for (let i = PRESTIGE_RATES.length; i <= prestigeCount; i++) {
      rate = rate * 5;
    }
  }
  return rate;
}

function getPendingPrestigePoints() {
  const rate = getPrestigeRate();
  const newEarned = totalEarned - prestigePointsClaimed;
  if (newEarned < rate) return 0;
  return Math.floor(newEarned / rate);
}

function getPrestigeProgress() {
  const rate = getPrestigeRate();
  return Math.min(rate, totalEarned - prestigePointsClaimed);
}

function getPrestigeUpgradeCost(upg, lvl) {
  const level = (typeof lvl === 'number') ? lvl : (prestigeUpgrades[upg.id] || 0);
  return upg.baseCost * Math.pow(upg.costMult, level);
}

function getStartDiscount() {
  const lvl = prestigeUpgrades.startUp || 0;
  return Math.min(0.5, lvl * 0.05);
}

function getStartCapital() {
  const lvl = prestigeUpgrades.startUp || 0;
  return lvl * 100;
}

function getIncomeMultiplierFromPrestige() {
  const lvl = prestigeUpgrades.incomeUp || 0;
  return 1 + lvl * 0.1;
}

function getCritChance() {
  const lvl = prestigeUpgrades.critUp || 0;
  return BASE_CRIT_CHANCE + lvl * 0.02;
}

function getGoldBlockScore() {
  const lvl = prestigeUpgrades.goldUp || 0;
  return BASE_GOLD_BLOCK_SCORE + lvl * 10;
}

function getClickPowerBonus() {
  const lvl = prestigeUpgrades.clickUp || 0;
  return lvl;
}

function getDollarClickBonus() {
  return dollarClickLevel * 5;
}

function getDollarMinerMult() {
  return 1 + dollarMinerLevel * 0.5;
}

function getDollarIncomeMult() {
  return 1 + dollarIncomeLevel * 0.2;
}

function getPassiveIncome() {
  let income = autoClickerLevel;
  if (gifBought) income += 1;
  if (boosterBought) income *= 2;
  income *= prestigeMultiplier;
  income *= getBoostMult();
  income *= getIncomeMultiplierFromPrestige();
  income *= getDollarIncomeMult();
  return Math.round(income);
}

function getMinerSpeed() {
  const idx = Math.max(0, Math.min(MAX_PICKAXE_LEVEL - 1, pickaxeLevel - 1));
  return 2 * PICKAXE_SPEED_MULT[idx];
}

function getCurrentLocation() {
  const loc = LOCATIONS.find(function (l) { return l.id === currentLocation; });
  return loc || LOCATIONS[0];
}

function getLocationName() {
  return t(getCurrentLocation().nameKey);
}

function updateGif() {
  let gif = document.getElementById('gifLayer');
  if (gifBought && !gif) {
    gif = document.createElement('div');
    gif.id = 'gifLayer';
    gif.textContent = '😺';
    gif.style.right = '20px';
    gif.style.top = '20px';
    document.body.appendChild(gif);
  } else if (!gifBought && gif) {
    gif.remove();
  }
}

function updateStockVisibility() {
  if (stockBought) {
    if (stockButton) stockButton.style.display = '';
    if (stockPanel) stockPanel.style.display = stockPanel.classList.contains('open') ? 'block' : 'none';
    if (stockTimer === null) startStockTimer();
  } else {
    if (stockButton) stockButton.style.display = 'none';
    if (stockPanel) stockPanel.style.display = 'none';
    stopStockTimer();
  }
}

// ---------- Темы ----------
function applyTheme(themeName) {
  const root = document.documentElement;
  const themes = {
    dark: {
      '--bg': '#121212', '--panel': '#1e1e1e', '--panel-alt': '#2a2a2a', '--panel-hover': '#3a3a3a',
      '--border': '#444', '--border-soft': '#333', '--text': '#e0e0e0', '--text-dim': '#b0b0b0',
      '--text-muted': '#a8a8a8', '--accent': '#ffd54f', '--btn-bg': '#2a2a2a', '--btn-text': '#ffffff',
      '--btn-border': '#666', '--danger-bg': '#4a1f1f', '--danger-border': '#8b3a3a', '--danger-text': '#ffd0d0',
      '--success-bg': '#2e5c2e', '--success-border': '#4caf50', '--success-text': '#e0ffe0',
      '--link-green': '#7ee87e', '--link-red': '#ff5252'
    },
    light: {
      '--bg': '#f2f2f2', '--panel': '#ffffff', '--panel-alt': '#e6e6e6', '--panel-hover': '#d4d4d4',
      '--border': '#bbbbbb', '--border-soft': '#cccccc', '--text': '#222222', '--text-dim': '#555555',
      '--text-muted': '#777777', '--accent': '#c79100', '--btn-bg': '#e0e0e0', '--btn-text': '#222222',
      '--btn-border': '#999999', '--danger-bg': '#f5c6c6', '--danger-border': '#b04a4a', '--danger-text': '#7a1f1f',
      '--success-bg': '#c8e6c9', '--success-border': '#4caf50', '--success-text': '#1b5e20',
      '--link-green': '#2e7d32', '--link-red': '#c62828'
    },
    mono: {
      '--bg': '#000000', '--panel': '#111111', '--panel-alt': '#222222', '--panel-hover': '#333333',
      '--border': '#666666', '--border-soft': '#444444', '--text': '#ffffff', '--text-dim': '#cccccc',
      '--text-muted': '#999999', '--accent': '#ffffff', '--btn-bg': '#222222', '--btn-text': '#ffffff',
      '--btn-border': '#888888', '--danger-bg': '#333333', '--danger-border': '#888888', '--danger-text': '#ffffff',
      '--success-bg': '#333333', '--success-border': '#888888', '--success-text': '#ffffff',
      '--link-green': '#ffffff', '--link-red': '#cccccc'
    },
    neon: {
      '--bg': '#0a0014', '--panel': '#150024', '--panel-alt': '#22003a', '--panel-hover': '#330055',
      '--border': '#ff00ff', '--border-soft': '#6600aa', '--text': '#e0f7ff', '--text-dim': '#a0d8ff',
      '--text-muted': '#7fb8e0', '--accent': '#00ffff', '--btn-bg': '#22003a', '--btn-text': '#00ffff',
      '--btn-border': '#00ffff', '--danger-bg': '#3a0020', '--danger-border': '#ff00aa', '--danger-text': '#ff80ff',
      '--success-bg': '#003a2a', '--success-border': '#00ffaa', '--success-text': '#80ffdd',
      '--link-green': '#00ffaa', '--link-red': '#ff0077'
    },
    green: {
      '--bg': '#0e1a0e', '--panel': '#162616', '--panel-alt': '#1f3a1f', '--panel-hover': '#2a4f2a',
      '--border': '#3d6b3d', '--border-soft': '#2d4f2d', '--text': '#d8f5d8', '--text-dim': '#a8d8a8',
      '--text-muted': '#88b888', '--accent': '#ffd54f', '--btn-bg': '#1f3a1f', '--btn-text': '#d8f5d8',
      '--btn-border': '#4caf50', '--danger-bg': '#4a1f1f', '--danger-border': '#8b3a3a', '--danger-text': '#ffd0d0',
      '--success-bg': '#2e5c2e', '--success-border': '#4caf50', '--success-text': '#e0ffe0',
      '--link-green': '#7ee87e', '--link-red': '#ff5252'
    },
    red: {
      '--bg': '#1a0505', '--panel': '#2a0a0a', '--panel-alt': '#3a1010', '--panel-hover': '#4a1515',
      '--border': '#8b3a3a', '--border-soft': '#5a2020', '--text': '#ffe0e0', '--text-dim': '#e0a0a0',
      '--text-muted': '#c08080', '--accent': '#ff9800', '--btn-bg': '#3a1010', '--btn-text': '#ffe0e0',
      '--btn-border': '#ff5722', '--danger-bg': '#6a2a2a', '--danger-border': '#b04a4a', '--danger-text': '#ffd0d0',
      '--success-bg': '#4a2a1a', '--success-border': '#ff9800', '--success-text': '#ffe0c0',
      '--link-green': '#ffb74d', '--link-red': '#ff5252'
    },
    blue: {
      '--bg': '#05101a', '--panel': '#0a1a2a', '--panel-alt': '#102a3a', '--panel-hover': '#153a4a',
      '--border': '#2a6a8b', '--border-soft': '#1a4a5a', '--text': '#e0f0ff', '--text-dim': '#a0c0e0',
      '--text-muted': '#80a0c0', '--accent': '#4fc3f7', '--btn-bg': '#102a3a', '--btn-text': '#e0f0ff',
      '--btn-border': '#29b6f6', '--danger-bg': '#3a1a2a', '--danger-border': '#8b3a5a', '--danger-text': '#ffd0e0',
      '--success-bg': '#0a3a2a', '--success-border': '#26a69a', '--success-text': '#c0ffe0',
      '--link-green': '#4dd0e1', '--link-red': '#ff5252'
    },
    gold: {
      '--bg': '#1a1405', '--panel': '#2a200a', '--panel-alt': '#3a2a10', '--panel-hover': '#4a3515',
      '--border': '#8b6a2a', '--border-soft': '#5a4a1a', '--text': '#fff5d0', '--text-dim': '#e0c080',
      '--text-muted': '#c0a060', '--accent': '#ffd700', '--btn-bg': '#3a2a10', '--btn-text': '#fff5d0',
      '--btn-border': '#ffd700', '--danger-bg': '#4a2a1a', '--danger-border': '#8b5a3a', '--danger-text': '#ffd0c0',
      '--success-bg': '#2a3a1a', '--success-border': '#ffd700', '--success-text': '#fff5c0',
      '--link-green': '#ffd700', '--link-red': '#ff8a65'
    },
    retro: {
      '--bg': '#2b2418', '--panel': '#3a3020', '--panel-alt': '#4a3d28', '--panel-hover': '#5a4a30',
      '--border': '#8b7a5a', '--border-soft': '#5a4a3a', '--text': '#f0e0c0', '--text-dim': '#c0b090',
      '--text-muted': '#a09070', '--accent': '#d4a017', '--btn-bg': '#4a3d28', '--btn-text': '#f0e0c0',
      '--btn-border': '#8b7a5a', '--danger-bg': '#5a2a2a', '--danger-border': '#8b4a4a', '--danger-text': '#f0d0d0',
      '--success-bg': '#3a4a2a', '--success-border': '#8b9a5a', '--success-text': '#e0f0c0',
      '--link-green': '#a0c060', '--link-red': '#d08080'
    },
    cosmos: {
      '--bg': '#050510', '--panel': '#0a0a20', '--panel-alt': '#12122a', '--panel-hover': '#1a1a3a',
      '--border': '#3a3a7a', '--border-soft': '#1a1a4a', '--text': '#e0e0ff', '--text-dim': '#a0a0d0',
      '--text-muted': '#8080b0', '--accent': '#b388ff', '--btn-bg': '#12122a', '--btn-text': '#e0e0ff',
      '--btn-border': '#7c4dff', '--danger-bg': '#2a1a3a', '--danger-border': '#6a3a8a', '--danger-text': '#e0c0f0',
      '--success-bg': '#1a2a4a', '--success-border': '#4d7cff', '--success-text': '#c0d0ff',
      '--link-green': '#80c0ff', '--link-red': '#ff80c0'
    }
  };
  const set = themes[themeName] || themes.dark;
  Object.keys(set).forEach(function (k) {
    root.style.setProperty(k, set[k]);
  });
}

function applyCustomTextColor() {
  if (customTextColor && customTextColor !== '') {
    document.documentElement.style.setProperty('--text', customTextColor);
    document.documentElement.style.setProperty('--text-dim', customTextColor);
    document.documentElement.style.setProperty('--text-muted', customTextColor);
    document.documentElement.style.setProperty('--btn-text', customTextColor);
  }
}

function applyClickButtonCustomization() {
  if (buttonElement) {
    if (customClickText && customClickText.trim() !== '') {
      buttonElement.textContent = customClickText;
    } else {
      buttonElement.textContent = t('clickButton');
    }
    if (customClickColor && customClickColor !== '') {
      buttonElement.style.background = customClickColor;
    } else {
      buttonElement.style.background = '';
    }
  }
}

function applyFrame() {
  if (!clickFrame) return;
  clickFrame.className = '';
  if (frameStyle === 'none') {
    clickFrame.classList.remove('active');
    stopLightning();
    return;
  }
  clickFrame.classList.add('active');
  if (frameStyle === 'color') {
    clickFrame.classList.add('style-color');
    clickFrame.style.setProperty('--frame-color', frameColor);
    stopLightning();
  } else {
    clickFrame.classList.add('style-' + frameStyle);
    clickFrame.style.removeProperty('--frame-color');
    if (frameStyle === 'electric') {
      startLightning();
    } else {
      stopLightning();
    }
  }
}

// ---------- Молния ----------
function ensureLightningLayer() {
  if (lightningLayer) return lightningLayer;
  const l = document.createElement('div');
  l.id = 'lightningLayer';
  document.body.appendChild(l);
  return l;
}

function spawnLightningBolt() {
  const layer = ensureLightningLayer();
  const w = window.innerWidth;
  const h = window.innerHeight;
  let x1, y1;
  if (clickFrame && clickFrame.getBoundingClientRect) {
    const r = clickFrame.getBoundingClientRect();
    const side = Math.floor(Math.random() * 4);
    if (side === 0) { x1 = r.left + Math.random() * r.width; y1 = r.top; }
    else if (side === 1) { x1 = r.right; y1 = r.top + Math.random() * r.height; }
    else if (side === 2) { x1 = r.left + Math.random() * r.width; y1 = r.bottom; }
    else { x1 = r.left; y1 = r.top + Math.random() * r.height; }
  } else {
    x1 = w / 2; y1 = h / 2;
  }
  let x2, y2;
  let attempts = 0;
  do {
    x2 = Math.random() * w;
    y2 = Math.random() * h;
    attempts++;
  } while (Math.hypot(x2 - x1, y2 - y1) < 150 && attempts < 10);

  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'lightning-bolt');
  const minX = Math.min(x1, x2) - 60;
  const minY = Math.min(y1, y2) - 60;
  const width = Math.abs(x2 - x1) + 120;
  const height = Math.abs(y2 - y1) + 120;
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);
  svg.style.left = minX + 'px';
  svg.style.top = minY + 'px';
  svg.setAttribute('viewBox', minX + ' ' + minY + ' ' + width + ' ' + height);

  const points = [];
  const segments = 8 + Math.floor(Math.random() * 5);
  points.push([x1, y1]);
  for (let i = 1; i < segments; i++) {
    const tt = i / segments;
    const baseX = x1 + (x2 - x1) * tt;
    const baseY = y1 + (y2 - y1) * tt;
    const jitter = 10 + Math.random() * 30;
    points.push([baseX + (Math.random() - 0.5) * jitter, baseY + (Math.random() - 0.5) * jitter]);
  }
  points.push([x2, y2]);

  const poly = document.createElementNS(ns, 'polyline');
  poly.setAttribute('points', points.map(function (p) { return p[0] + ',' + p[1]; }).join(' '));
  poly.setAttribute('fill', 'none');
  poly.setAttribute('stroke', '#e0f7ff');
  poly.setAttribute('stroke-width', '3');
  poly.setAttribute('stroke-linecap', 'round');
  poly.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(poly);

  const core = document.createElementNS(ns, 'polyline');
  core.setAttribute('points', points.map(function (p) { return p[0] + ',' + p[1]; }).join(' '));
  core.setAttribute('fill', 'none');
  core.setAttribute('stroke', '#ffffff');
  core.setAttribute('stroke-width', '1.2');
  core.setAttribute('stroke-linecap', 'round');
  core.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(core);

  const flash = document.createElement('div');
  flash.className = 'lightning-flash';
  flash.style.left = (x2 - 8) + 'px';
  flash.style.top = (y2 - 8) + 'px';

  layer.appendChild(flash);
  layer.appendChild(svg);

  setTimeout(function () {
    if (svg.parentNode) svg.parentNode.removeChild(svg);
    if (flash.parentNode) flash.parentNode.removeChild(flash);
  }, 500);

  playLightningSound();
}

function startLightning() {
  stopLightning();
  scheduleNextLightning();
}
function scheduleNextLightning() {
  if (lightningTimer) clearTimeout(lightningTimer);
  if (frameStyle !== 'electric') return;
  const delay = 2000 + Math.random() * 3000;
  lightningTimer = setTimeout(function () {
    if (frameStyle === 'electric') {
      spawnLightningBolt();
      scheduleNextLightning();
    }
  }, delay);
}
function stopLightning() {
  if (lightningTimer) { clearTimeout(lightningTimer); lightningTimer = null; }
}

function playLightningSound() {
  if (!customSoundsEnabled || !soundEnabled) return;
  try {
    ensureAudio();
    const now = audioCtx.currentTime;
    const bufferSize = Math.floor(audioCtx.sampleRate * 0.25);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.5);
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1200, now);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);

    const osc = audioCtx.createOscillator();
    const og = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1800, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.18);
    og.gain.setValueAtTime(0.2, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(og);
    og.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch (e) {}
}

// ---------- Частицы ----------
const MAX_PARTICLES = 120;
let particleCount = 0;

const EFFECT_CONFIGS = {
  leaves:   { colors: ['#7cb342', '#aed581', '#fbc02d', '#dce775', '#8bc34a'], gravity: 1,   spread: 1,   shape: 'square' },
  lava:     { colors: ['#ff5722', '#ff9800', '#ffeb3b', '#ff3d00', '#bf360c'], gravity: 1.5, spread: 1.2, shape: 'square' },
  water:    { colors: ['#29b6f6', '#4fc3f7', '#81d4fa', '#039be5', '#b3e5fc'], gravity: 2,   spread: 1.3, shape: 'circle' },
  sparks:   { colors: ['#fff59d', '#ffffff', '#ffd54f', '#ffee58', '#ffe082'], gravity: 0.3, spread: 1.4, shape: 'square' },
  snow:     { colors: ['#ffffff', '#e3f2fd', '#bbdefb', '#f5f5f5'],            gravity: 0.6, spread: 1.1, shape: 'circle' },
  stars:    { colors: ['#ffd54f', '#fff176', '#ffee58', '#ffffff'],           gravity: 0.4, spread: 1.3, shape: 'star' },
  pixels:   { colors: ['#e53935', '#43a047', '#1e88e5', '#fb8c00', '#8e24aa', '#fdd835'], gravity: 1, spread: 1.2, shape: 'square' },
  blood:    { colors: ['#b71c1c', '#d32f2f', '#e53935', '#ff1744'],            gravity: 1.8, spread: 1.2, shape: 'circle' },
  confetti: { colors: ['#e91e63', '#9c27b0', '#3f51b5', '#00bcd4', '#4caf50', '#ffeb3b', '#ff9800'], gravity: 0.8, spread: 1.5, shape: 'square' },
  smoke:    { colors: ['#9e9e9e', '#bdbdbd', '#757575', '#616161'],            gravity: -0.4, spread: 1.0, shape: 'cloud' },
  coins:    { colors: ['#ffd700', '#ffb300', '#ffca28', '#ffe082'],            gravity: 1.4, spread: 1.2, shape: 'coin' }
};

function spawnClickParticles(x, y) {
  if (clickEffect === 'none') return;
  const cfg = EFFECT_CONFIGS[clickEffect];
  if (!cfg) return;
  const count = 5 + Math.floor(Math.random() * 6);
  const layer = particleLayer;
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    if (particleCount >= MAX_PARTICLES) break;
    const p = document.createElement('div');
    p.className = 'particle';
    const color = cfg.colors[Math.floor(Math.random() * cfg.colors.length)];
    p.style.background = color;
    const size = 5 + Math.floor(Math.random() * 5);
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    if (cfg.shape === 'circle' || cfg.shape === 'coin') p.style.borderRadius = '50%';
    if (cfg.shape === 'star') {
      p.style.borderRadius = '2px';
      p.style.boxShadow = '0 0 6px ' + color;
    }
    if (cfg.shape === 'cloud') {
      p.style.borderRadius = '50%';
      p.style.opacity = '0.7';
      p.style.filter = 'blur(2px)';
    }
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    const angle = Math.random() * Math.PI * 2;
    const dist = (30 + Math.random() * 60) * cfg.spread;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist + 30 * cfg.gravity;
    p.style.setProperty('--dx', dx + 'px');
    p.style.setProperty('--dy', dy + 'px');
    const dur = 700 + Math.floor(Math.random() * 800);
    p.style.animationDuration = dur + 'ms';
    layer.appendChild(p);
    particleCount++;
    setTimeout(function () {
      if (p.parentNode) p.parentNode.removeChild(p);
      particleCount = Math.max(0, particleCount - 1);
    }, dur + 50);
  }
}

function scheduleUIUpdate() {
  if (uiScheduled) return;
  uiScheduled = true;
  requestAnimationFrame(function () {
    uiScheduled = false;
    const now = Date.now();
    if (now - lastUIUpdate < UI_THROTTLE_MS) return;
    lastUIUpdate = now;
    const heavy = (now - lastHeavyUIUpdate >= HEAVY_UI_THROTTLE_MS);
    if (heavy) lastHeavyUIUpdate = now;
    renderUI(heavy);
  });
}

function saveGame() {
  localStorage.setItem('clicks', clicks);
  localStorage.setItem('clickPower', clickPower);
  localStorage.setItem('upgradeCost', upgradeCost);
  localStorage.setItem('autoClickerLevel', autoClickerLevel);
  localStorage.setItem('autoClickerCost', autoClickerCost);
  localStorage.setItem('gifBought', gifBought);
  localStorage.setItem('boosterBought', boosterBought);
  localStorage.setItem('pickaxeLevel', pickaxeLevel);
  localStorage.setItem('pickaxeCost', pickaxeCost);
  localStorage.setItem('cartBought', cartBought);
  localStorage.setItem('totalClicks', totalClicks);
  localStorage.setItem('totalEarned', totalEarned);
  localStorage.setItem('blocksBroken', blocksBroken);
  localStorage.setItem('blocksInRow', blocksInRow);
  localStorage.setItem('upgradesBought', upgradesBought);
  localStorage.setItem('prestigeCount', prestigeCount);
  localStorage.setItem('prestigeMultiplier', prestigeMultiplier);
  localStorage.setItem('prestigePoints', prestigePoints);
  localStorage.setItem('prestigePointsClaimed', prestigePointsClaimed);
  localStorage.setItem('playTime', playTime);
  localStorage.setItem('lastBonusDate', lastBonusDate);
  localStorage.setItem('soundEnabled', soundEnabled);
  localStorage.setItem('customSoundsEnabled', customSoundsEnabled);
  localStorage.setItem('lang', lang);
  localStorage.setItem('musicVolume', musicVolume);
  localStorage.setItem('musicTrack', musicTrack);
  localStorage.setItem('achievements', JSON.stringify(earnedAchievements));
  localStorage.setItem('prestigeUpgrades', JSON.stringify(prestigeUpgrades));
  localStorage.setItem('stockBought', stockBought);
  localStorage.setItem('stocksOwned', stocksOwned);
  localStorage.setItem('stockPrice', stockPrice);
  localStorage.setItem('stockHistory', JSON.stringify(stockHistory));
  localStorage.setItem('stockAvgPrice', stockAvgPrice);
  localStorage.setItem('purchasedLocations', JSON.stringify(purchasedLocations));
  localStorage.setItem('currentLocation', currentLocation);
  localStorage.setItem('buyModeShop', buyModeShop);
  localStorage.setItem('buyModeBottom', buyModeBottom);
  localStorage.setItem('customClickText', customClickText);
  localStorage.setItem('customClickColor', customClickColor);
  localStorage.setItem('customTextColor', customTextColor);
  localStorage.setItem('theme', theme);
  localStorage.setItem('clickEffect', clickEffect);
  localStorage.setItem('frameStyle', frameStyle);
  localStorage.setItem('frameColor', frameColor);
  localStorage.setItem('miners', JSON.stringify(miners));
  localStorage.setItem('minerCustomization', JSON.stringify(minerCustomization));
  localStorage.setItem('purchasedPickStyles', JSON.stringify(purchasedPickStyles));
  localStorage.setItem('purchasedCosmetics', JSON.stringify(purchasedCosmetics));
  localStorage.setItem('clothesPurchased', clothesPurchased);
  localStorage.setItem('dollars', dollars);
  localStorage.setItem('exchangeRate', exchangeRate);
  localStorage.setItem('dollarClickLevel', dollarClickLevel);
  localStorage.setItem('dollarMinerLevel', dollarMinerLevel);
  localStorage.setItem('dollarIncomeLevel', dollarIncomeLevel);
  localStorage.setItem('dollarClickCost', dollarClickCost);
  localStorage.setItem('dollarMinerCost', dollarMinerCost);
  localStorage.setItem('dollarIncomeCost', dollarIncomeCost);
  lastSavedClicks = clicks;
}

function savePanelPos(id, left, top) {
  panelPositions[id] = { left: left, top: top };
  localStorage.setItem('panelPositions', JSON.stringify(panelPositions));
}

function applyPanelPosition(panel) {
  if (!panel) return;
  const id = panel.id;
  const pos = panelPositions[id];
  if (!pos) return;
  const left = Math.max(0, pos.left);
  const top = Math.max(0, pos.top);
  panel.style.left = left + 'px';
  panel.style.top = top + 'px';
  panel.style.right = 'auto';
  panel.style.bottom = 'auto';
  panel.style.transform = 'none';
}

function makeDraggable(panel, header) {
  if (!panel || !header) return;
  let startX = 0, startY = 0, startLeft = 0, startTop = 0, dragging = false;

  header.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return;
    if (e.target.closest('.panelClose')) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    const rect = panel.getBoundingClientRect();
    startLeft = rect.left;
    startTop = rect.top;
    panel.style.left = startLeft + 'px';
    panel.style.top = startTop + 'px';
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
    panel.style.transform = 'none';
    e.preventDefault();
  });

  function onMove(e) {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    let newLeft = startLeft + dx;
    let newTop = startTop + dy;
    const w = panel.offsetWidth;
    const h = panel.offsetHeight;
    const maxLeft = Math.max(0, window.innerWidth - w);
    const maxTop = Math.max(0, window.innerHeight - h);
    newLeft = Math.max(0, Math.min(newLeft, maxLeft));
    newTop = Math.max(0, Math.min(newTop, maxTop));
    panel.style.left = newLeft + 'px';
    panel.style.top = newTop + 'px';
  }

  function onUp() {
    if (!dragging) return;
    dragging = false;
    const rect = panel.getBoundingClientRect();
    savePanelPos(panel.id, Math.round(rect.left), Math.round(rect.top));
  }

  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', onUp);
}

function initDraggables() {
  document.querySelectorAll('.side-panel, #prestigePanelInner').forEach(function (panel) {
    const header = panel.querySelector('.panelHeader');
    if (!header) return;
    if (header._dragInit) return;
    header._dragInit = true;
    makeDraggable(panel, header);
  });
}

let audioCtx = null;
let masterGain = null;
let isPlaying = false;
let schedulerTimer = null;
let nextNoteTime = 0;
let currentStep = 0;
let activeNodes = [];

function ensureAudio() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = musicVolume;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playClickSound() {
  if (!soundEnabled) return;
  try {
    ensureAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.09);
  } catch (e) {}
}

function playHitSound() {
  if (!soundEnabled) return;
  try {
    ensureAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(180, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(60, audioCtx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch (e) {}
}

const TRACKS = {
  slow: { bpm: 60, wave: 'sine', notes: [261.63, 329.63, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23] },
  medium: { bpm: 100, wave: 'triangle', notes: [329.63, 392.00, 493.88, 392.00, 440.00, 523.25, 659.25, 523.25] },
  fast: { bpm: 140, wave: 'square', notes: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 698.46] }
};

function playNote(freq, wave, startTime, duration, gainLevel) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = wave;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
  activeNodes.push(osc);
  osc.onended = function () {
    const idx = activeNodes.indexOf(osc);
    if (idx !== -1) activeNodes.splice(idx, 1);
  };
}

function scheduleNote() {
  const track = TRACKS[musicTrack];
  const secondsPerBeat = 60 / track.bpm;
  const duration = secondsPerBeat * 0.9;
  const freq = track.notes[currentStep % track.notes.length];
  playNote(freq, track.wave, nextNoteTime, duration, 0.25);
  nextNoteTime += secondsPerBeat;
  currentStep++;
}

function scheduler() {
  if (!audioCtx) return;
  while (nextNoteTime < audioCtx.currentTime + 0.2) scheduleNote();
}

function startMusic() {
  ensureAudio();
  if (isPlaying) return;
  isPlaying = true;
  currentStep = 0;
  nextNoteTime = audioCtx.currentTime + 0.1;
  schedulerTimer = setInterval(scheduler, 50);
  updateMusicUI();
}

function stopMusic() {
  if (!isPlaying) return;
  isPlaying = false;
  if (schedulerTimer) { clearInterval(schedulerTimer); schedulerTimer = null; }
  activeNodes.forEach(function (osc) { try { osc.stop(); } catch (e) {} });
  activeNodes = [];
  updateMusicUI();
}

function updateMusicUI() {
  setText(musicButton, t('musicButton'));
  setText(playPauseBtn, isPlaying ? t('pause') : t('play'));
  if (trackSelect) {
    trackSelect.options[0].text = t('trackSlow');
    trackSelect.options[1].text = t('trackMedium');
    trackSelect.options[2].text = t('trackFast');
    trackSelect.value = musicTrack;
  }
  if (volumeSlider) volumeSlider.value = musicVolume;
  if (customSoundsToggle) customSoundsToggle.checked = customSoundsEnabled;
}
function formatPlayTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return t('playTimeLabelH').replace('{h}', h).replace('{m}', m);
  return t('playTimeLabel').replace('{m}', m).replace('{s}', s);
}

function updateStatsUI() {
  if (!statsPanel) return;
  setText(statsButton, t('statsButton'));
  const wasOpen = statsPanel.style.display === 'block';
  statsPanel.innerHTML = '<div class="panelHeader">' + t('statsButton') + '<button class="panelClose" data-close="statsPanel">×</button></div>';
  const list = document.createElement('div');
  const rows = [
    t('statTotalClicks').replace('{v}', formatNumber(totalClicks)),
    t('statTotalEarned').replace('{v}', formatRub(totalEarned)),
    t('statBlocksBroken').replace('{v}', formatNumber(blocksBroken)),
    t('statPlayTime').replace('{v}', formatPlayTime(playTime)),
    t('statUpgradesBought').replace('{v}', formatNumber(upgradesBought)),
    t('statPrestigeCount').replace('{v}', formatNumber(prestigeCount)),
    t('statPrestigeMult').replace('{v}', prestigeMultiplier.toFixed(2))
  ];
  rows.forEach(function (text) {
    const row = document.createElement('div');
    row.className = 'statRow';
    row.textContent = text;
    list.appendChild(row);
  });
  statsPanel.appendChild(list);
  statsPanel.style.display = wasOpen ? 'block' : 'none';
  bindCloseButtons();
  initDraggables();
}

function totalCostGeo(startCost, mult, n) {
  if (n <= 0) return 0;
  if (mult === 1) return startCost * n;
  return Math.round(startCost * (Math.pow(mult, n) - 1) / (mult - 1));
}

function maxAffordable(startCost, mult, budget) {
  if (budget < startCost) return 0;
  if (mult <= 1) return Math.floor(budget / startCost);
  const val = budget * (mult - 1) / startCost + 1;
  const n = Math.floor(Math.log(val) / Math.log(mult));
  let count = Math.max(0, n);
  while (totalCostGeo(startCost, mult, count) > budget) count--;
  while (totalCostGeo(startCost, mult, count + 1) <= budget) count++;
  return count;
}

function planPurchase(startCost, mult, budget, maxN) {
  const cap = (typeof maxN === 'number') ? maxN : Infinity;
  let wanted;
  if (buyModeShop === 'max') {
    wanted = maxAffordable(startCost, mult, budget);
    if (wanted > cap) wanted = cap;
  } else {
    wanted = Number(buyModeShop);
    if (wanted > cap) wanted = cap;
  }
  if (wanted <= 0) return { amount: 0, cost: 0 };
  const cost = totalCostGeo(startCost, mult, wanted);
  return { amount: wanted, cost: cost };
}

function clickUpgradeTotalCost(n, startCost) {
  if (n <= 0) return 0;
  return Math.round(startCost * (Math.pow(2, n) - 1));
}

function maxClickUpgradesAffordable(startCost, budget) {
  if (budget < startCost) return 0;
  let n = Math.floor(Math.log(budget / startCost + 1) / Math.log(2));
  while (n > 0 && clickUpgradeTotalCost(n, startCost) > budget) n--;
  while (clickUpgradeTotalCost(n + 1, startCost) <= budget) n++;
  return n;
}

function planClickUpgradePurchase(budget) {
  const discount = getStartDiscount();
  const startCost = Math.round(upgradeCost * (1 - discount));
  let amount;
  if (buyModeBottom === 'max') {
    amount = maxClickUpgradesAffordable(startCost, budget);
  } else {
    amount = Number(buyModeBottom);
  }
  if (amount <= 0) return { amount: 0, cost: 0, startCost: startCost };
  return { amount: amount, cost: clickUpgradeTotalCost(amount, startCost), startCost: startCost };
}

function purchaseClickUpgrade() {
  const plan = planClickUpgradePurchase(clicks);
  if (plan.amount <= 0) return;
  if (clicks < plan.cost) return;

  clicks -= plan.cost;
  clickPower = clickPower * Math.pow(2, plan.amount);
  upgradeCost = upgradeCost * Math.pow(2, plan.amount);
  upgradesBought += plan.amount;

  saveGame();
  scheduleUIUpdate();
}

function updateShopUI() {
  setText(shopButton, t('shopButton'));
  const discount = getStartDiscount();

  setText(autoTitle, t('autoTitle'));
  var autoPlan = planPurchase(autoClickerCost * (1 - discount), 1.6, clicks, Infinity);
  if (autoPlan.amount > 0) {
    setText(autoDesc, '+{perSec} ₽ в секунду. Купить ×{n} — {cost} ₽.'
      .replace('{perSec}', formatNumber(autoClickerLevel + autoPlan.amount))
      .replace('{n}', formatNumber(autoPlan.amount))
      .replace('{cost}', formatNumber(autoPlan.cost)));
  } else {
    setText(autoDesc, '+{perSec} ₽ в секунду. Цена: {cost} ₽.'
      .replace('{perSec}', formatNumber(autoClickerLevel + 1))
      .replace('{cost}', formatNumber(Math.round(autoClickerCost * (1 - discount)))));
  }
  setDisabled(buyAutoBtn, autoPlan.amount <= 0);

  setText(gifTitle, t('gifTitle'));
  setText(gifDesc, gifBought ? t('gifBought') : t('gifDesc').replace('{cost}', formatNumber(Math.round(200 * (1 - discount)))));
  setDisabled(buyGifBtn, gifBought || clicks < Math.round(200 * (1 - discount)));

  setText(boosterTitle, t('boosterTitle'));
  setText(boosterDesc, boosterBought ? t('bought') : t('boosterDesc').replace('{cost}', formatNumber(Math.round(500 * (1 - discount)))));
  setDisabled(buyBoosterBtn, boosterBought || clicks < Math.round(500 * (1 - discount)));

  setText(minerCountLabel, 'Шахтёров: ' + miners.length + ' / ' + MAX_MINERS);

  const nType = MINER_TYPES.normal;
  setText(minerNormalTitle, 'Купить обычного шахтёра (' + miners.length + '/' + MAX_MINERS + ')');
  setText(minerNormalDesc, nType.desc + ' Цена: ' + formatNumber(Math.round(nType.cost * (1 - discount))) + ' ₽.');
  setDisabled(buyMinerNormalBtn, miners.length >= MAX_MINERS || clicks < Math.round(nType.cost * (1 - discount)));

  const fType = MINER_TYPES.fast;
  setText(minerFastTitle, 'Купить быстрого шахтёра');
  setText(minerFastDesc, fType.desc + ' Цена: ' + formatNumber(Math.round(fType.cost * (1 - discount))) + ' ₽.');
  setDisabled(buyMinerFastBtn, miners.length >= MAX_MINERS || clicks < Math.round(fType.cost * (1 - discount)));

  const sType = MINER_TYPES.strong;
  setText(minerStrongTitle, 'Купить сильного шахтёра');
  setText(minerStrongDesc, sType.desc + ' Цена: ' + formatNumber(Math.round(sType.cost * (1 - discount))) + ' ₽.');
  setDisabled(buyMinerStrongBtn, miners.length >= MAX_MINERS || clicks < Math.round(sType.cost * (1 - discount)));

  const gType = MINER_TYPES.gold;
  setText(minerGoldTitle, 'Купить золотого шахтёра');
  setText(minerGoldDesc, gType.desc + ' Цена: ' + formatNumber(Math.round(gType.cost * (1 - discount))) + ' ₽.');
  setDisabled(buyMinerGoldBtn, miners.length >= MAX_MINERS || clicks < Math.round(gType.cost * (1 - discount)));

  setText(pickTitle, t('pickTitle'));
  if (pickaxeLevel >= MAX_PICKAXE_LEVEL) {
    setText(pickDesc, t('pickMax'));
    setDisabled(buyPickBtn, true);
  } else {
    var pickPlan = planPurchase(pickaxeCost * (1 - discount), 2, clicks, MAX_PICKAXE_LEVEL - pickaxeLevel);
    if (pickPlan.amount > 0) {
      setText(pickDesc, 'Уровень: {level}. Купить ×{n} — {cost} ₽.'
        .replace('{level}', formatNumber(pickaxeLevel))
        .replace('{n}', formatNumber(pickPlan.amount))
        .replace('{cost}', formatNumber(pickPlan.cost)));
    } else {
      setText(pickDesc, t('pickLevel')
        .replace('{level}', formatNumber(pickaxeLevel))
        .replace('{mult}', formatNumber(PICKAXE_SPEED_MULT[pickaxeLevel]))
        .replace('{cost}', formatNumber(Math.round(pickaxeCost * (1 - discount)))));
    }
    setDisabled(buyPickBtn, pickPlan.amount <= 0);
  }

  setText(cartTitle, t('cartTitle'));
  setText(cartDesc, cartBought ? t('cartBought') : t('cartDesc').replace('{cost}', formatNumber(Math.round(750 * (1 - discount)))));
  setDisabled(buyCartBtn, cartBought || clicks < Math.round(750 * (1 - discount)));

  setText(energyTitle, t('energyTitle'));
  setText(energyDesc, getBoostRemaining() > 0 ? t('energyCooldown') : t('energyDesc').replace('{cost}', formatNumber(Math.round(300 * (1 - discount)))));
  setDisabled(buyEnergyBtn, getBoostRemaining() > 0 || clicks < Math.round(300 * (1 - discount)));

  setText(stockTitle, t('stockShopTitle'));
  setText(stockDesc, stockBought ? t('stockShopBought') : t('stockShopDesc').replace('{cost}', formatNumber(Math.round(500 * (1 - discount)))));
  setDisabled(buyStockBtn, stockBought || clicks < Math.round(500 * (1 - discount)));

  PRESTIGE_UPGRADES.forEach(function (upg) {
    const lvl = prestigeUpgrades[upg.id] || 0;
    const maxed = lvl >= upg.maxLevel;
    const plan = planPurchase(upg.baseCost, upg.costMult, prestigePoints, upg.maxLevel - lvl);
    const titles = { clickUp: pClickTitle, startUp: pStartTitle, incomeUp: pIncomeTitle, critUp: pCritTitle, goldUp: pGoldTitle };
    const descs = { clickUp: pClickDesc, startUp: pStartDesc, incomeUp: pIncomeDesc, critUp: pCritDesc, goldUp: pGoldDesc };
    const btns = { clickUp: buyPrestigeClickBtn, startUp: buyPrestigeStartBtn, incomeUp: buyPrestigeIncomeBtn, critUp: buyPrestigeCritBtn, goldUp: buyPrestigeGoldBtn };
    if (titles[upg.id]) setText(titles[upg.id], t(upg.titleKey) + ' (' + lvl + '/' + upg.maxLevel + ')');
    if (descs[upg.id]) {
      if (maxed) {
        setText(descs[upg.id], t('maxLevel'));
      } else if (plan.amount > 0) {
        setText(descs[upg.id], 'Купить ур. ' + (lvl + plan.amount) + ' за ' + formatNumber(plan.cost) + ' ✦.');
      } else {
        setText(descs[upg.id], t(upg.descKey).replace('{cost}', formatNumber(getPrestigeUpgradeCost(upg))));
      }
    }
    if (btns[upg.id]) setDisabled(btns[upg.id], maxed || plan.amount <= 0);
  });

  if (clickUpTitle) setText(clickUpTitle, t('prestigeUpClickTitle'));
  if (clickUpDesc) {
    var clickPlan = planClickUpgradePurchase(clicks);
    if (clickPlan.amount > 0) {
      setText(clickUpDesc, 'Купить ×{n} (x{mult}) — {cost} ₽.'
        .replace('{n}', formatNumber(clickPlan.amount))
        .replace('{mult}', formatNumber(Math.pow(2, clickPlan.amount)))
        .replace('{cost}', formatNumber(clickPlan.cost)));
    } else {
      setText(clickUpDesc, t('prestigeUpClickDesc').replace('{cost}', formatNumber(clickPlan.startCost)));
    }
  }
  if (buyClickUpgradeBtn) setDisabled(buyClickUpgradeBtn, true);

  setText(locDepthTitle, t('locDepthTitle'));
  setText(locDepthDesc, purchasedLocations.indexOf('depth') !== -1 ? t('locDepthBought') : t('locDepthDesc').replace('{cost}', formatNumber(LOCATION_COSTS.depth)));
  setDisabled(buyLocationDepthBtn, purchasedLocations.indexOf('depth') !== -1 || clicks < LOCATION_COSTS.depth);

  setText(locMountainTitle, t('locMountainTitle'));
  setText(locMountainDesc, purchasedLocations.indexOf('mountain') !== -1 ? t('locMountainBought') : t('locMountainDesc').replace('{cost}', formatNumber(LOCATION_COSTS.mountain)));
  setDisabled(buyLocationMountainBtn, purchasedLocations.indexOf('mountain') !== -1 || clicks < LOCATION_COSTS.mountain);

  setText(locVolcanoTitle, t('locVolcanoTitle'));
  setText(locVolcanoDesc, purchasedLocations.indexOf('volcano') !== -1 ? t('locVolcanoBought') : t('locVolcanoDesc').replace('{cost}', formatNumber(LOCATION_COSTS.volcano)));
  setDisabled(buyLocationVolcanoBtn, purchasedLocations.indexOf('volcano') !== -1 || clicks < LOCATION_COSTS.volcano);

  setText(locCoreTitle, t('locCoreTitle'));
  setText(locCoreDesc, purchasedLocations.indexOf('core') !== -1 ? t('locCoreBought') : t('locCoreDesc').replace('{cost}', formatNumber(LOCATION_COSTS.core)));
  setDisabled(buyLocationCoreBtn, purchasedLocations.indexOf('core') !== -1 || clicks < LOCATION_COSTS.core);

  setText(locSpaceTitle, t('locSpaceTitle'));
  setText(locSpaceDesc, purchasedLocations.indexOf('space') !== -1 ? t('locSpaceBought') : t('locSpaceDesc').replace('{cost}', formatNumber(LOCATION_COSTS.space)));
  setDisabled(buyLocationSpaceBtn, purchasedLocations.indexOf('space') !== -1 || clicks < LOCATION_COSTS.space);

  setText(dClickTitle, t('dollarClickTitle') + ' (ур. ' + dollarClickLevel + ')');
  setText(dClickDesc, t('dollarClickDesc').replace('{n}', 5).replace('{cost}', formatNumber(dollarClickCost)));
  setDisabled(buyDollarClickBtn, dollars < dollarClickCost);

  setText(dMinerTitle, t('dollarMinerTitle') + ' (ур. ' + dollarMinerLevel + ')');
  setText(dMinerDesc, t('dollarMinerDesc').replace('{n}', 50).replace('{cost}', formatNumber(dollarMinerCost)));
  setDisabled(buyDollarMinerBtn, dollars < dollarMinerCost);

  setText(dIncomeTitle, t('dollarIncomeTitle') + ' (ур. ' + dollarIncomeLevel + ')');
  setText(dIncomeDesc, t('dollarIncomeDesc').replace('{n}', 20).replace('{cost}', formatNumber(dollarIncomeCost)));
  setDisabled(buyDollarIncomeBtn, dollars < dollarIncomeCost);

  document.querySelectorAll('#buyModeBar .buyModeBtn').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-buy-mode') === buyModeShop);
  });
}
function updateStockUI() {
  setText(stockButton, t('stockButton'));
  if (stockPriceEl) stockPriceEl.textContent = formatNumber(stockPrice);
  const prev = stockHistory.length >= 2 ? stockHistory[stockHistory.length - 2] : stockPrice;
  const diff = stockPrice - prev;
  const pct = prev ? (diff / prev * 100) : 0;
  if (stockChangeEl) {
    stockChangeEl.textContent = (diff >= 0 ? '+' : '') + formatNumber(Math.abs(diff)) + ' (' + (diff >= 0 ? '+' : '') + pct.toFixed(1) + '%)';
    stockChangeEl.className = 'stockChange ' + (diff >= 0 ? 'up' : 'down');
  }

  if (stockChartEl) {
    stockChartEl.innerHTML = '';
    const min = Math.min.apply(null, stockHistory);
    const max = Math.max.apply(null, stockHistory);
    const range = Math.max(1, max - min);
    stockHistory.forEach(function (price, idx) {
      const bar = document.createElement('div');
      bar.className = 'stockBar';
      const prevPrice = idx > 0 ? stockHistory[idx - 1] : price;
      if (price < prevPrice) bar.classList.add('down');
      const h = Math.max(2, Math.round((price - min) / range * 76) + 2);
      bar.style.height = h + 'px';
      stockChartEl.appendChild(bar);
    });
  }

  if (stocksOwnedEl) stocksOwnedEl.textContent = formatNumber(stocksOwned);
  if (stockAvgPriceEl) stockAvgPriceEl.textContent = stocksOwned > 0 ? formatNumber(stockAvgPrice) : '0';
  const portfolio = stocksOwned * stockPrice;
  if (stockPortfolioEl) stockPortfolioEl.textContent = formatNumber(portfolio);
  const profit = stocksOwned > 0 ? (stockPrice - stockAvgPrice) * stocksOwned : 0;
  if (stockProfitEl) {
    stockProfitEl.textContent = (profit >= 0 ? '+' : '') + formatNumber(Math.abs(profit));
    stockProfitEl.className = 'stockProfit ' + (profit >= 0 ? 'up' : 'down');
  }

  setText(stockBuyBtn, t('stockBuyBtn'));
  setText(stockSellBtn, t('stockSellBtn'));
  setText(stockSellAllBtn, t('stockSellAllBtn'));
  setDisabled(stockBuyBtn, clicks < stockPrice);
  setDisabled(stockSellBtn, stocksOwned < 1);
  setDisabled(stockSellAllBtn, stocksOwned < 1);

  const canBuy25 = clicks >= Math.max(stockPrice, Math.floor(clicks * 0.25) >= stockPrice ? Math.floor(clicks * 0.25) : stockPrice) && clicks >= stockPrice;
  setDisabled(stockBuy25Btn, !canBuy25);
  const canBuy50 = clicks >= stockPrice;
  setDisabled(stockBuy50Btn, !canBuy50);
  setDisabled(stockBuy100Btn, clicks < stockPrice);

  setDisabled(stockSell25Btn, stocksOwned < 1);
  setDisabled(stockSell50Btn, stocksOwned < 1);
  setDisabled(stockSell100Btn, stocksOwned < 1);
}

function updateStockPrice() {
  if (!stockBought) return;
  const changePct = (Math.random() * 0.1 + 0.05) * (Math.random() < 0.5 ? -1 : 1);
  stockPrice = Math.max(1, Math.round(stockPrice * (1 + changePct) * 100) / 100);
  stockHistory.push(stockPrice);
  if (stockHistory.length > STOCK_HISTORY_MAX) stockHistory.shift();
  localStorage.setItem('stockPrice', stockPrice);
  localStorage.setItem('stockHistory', JSON.stringify(stockHistory));
  updateStockUI();
  updateExchangeRateFromStocks();
}

function updateExchangeRateFromStocks() {
  const ratio = stockPrice / STOCK_BASE_PRICE;
  let rate = BASE_EXCHANGE_RATE * (1 / ratio);
  rate = Math.max(10, Math.min(500, Math.round(rate)));
  exchangeRate = rate;
  localStorage.setItem('exchangeRate', exchangeRate);
  updateExchangerUI();
}

function updateExchangerUI() {
  if (exchangeRateEl) exchangeRateEl.textContent = '1 $ = ' + formatNumber(exchangeRate) + ' ₽';
  if (dollarsInExchanger) dollarsInExchanger.textContent = formatNumber(dollars);
  if (rublesInExchanger) rublesInExchanger.textContent = formatNumber(clicks);
  if (buyDollarsBtn) buyDollarsBtn.textContent = 'Купить 1 $ за ' + formatNumber(exchangeRate) + ' ₽';
  if (sellDollarsBtn) sellDollarsBtn.textContent = 'Продать 1 $ за ' + formatNumber(exchangeRate) + ' ₽';
  setDisabled(buyDollarsBtn, clicks < exchangeRate);
  setDisabled(sellDollarsBtn, dollars < 1);
  setDisabled(buyAllDollarsBtn, clicks < exchangeRate);
  setDisabled(sellAllDollarsBtn, dollars < 1);
}

function startStockTimer() {
  if (stockTimer) clearInterval(stockTimer);
  stockTimer = setInterval(updateStockPrice, STOCK_TICK_MS);
}

function stopStockTimer() {
  if (stockTimer) { clearInterval(stockTimer); stockTimer = null; }
}

function updatePrestigeUI() {
  setText(prestigeButton, t('prestigeButton'));
  const rate = getPrestigeRate();
  const progress = getPrestigeProgress();
  const pending = getPendingPrestigePoints();
  if (prestigeInfo) {
    prestigeInfo.innerHTML = t('prestigeInfo')
      .replace('{points}', formatNumber(prestigePoints))
      .replace('{count}', formatNumber(prestigeCount))
      .replace('{need}', formatNumber(rate))
      .replace('{progress}', formatNumber(progress))
      .replace('{gain}', formatNumber(pending))
      .replace('{mult}', prestigeMultiplier.toFixed(2));
  }

  if (pending >= 1) {
    setText(prestigeDoBtn, t('prestigeDo').replace('{gain}', formatNumber(pending)));
    setDisabled(prestigeDoBtn, false);
  } else {
    const remaining = Math.max(0, rate - progress);
    setText(prestigeDoBtn, t('prestigeDoDisabled').replace('{remaining}', formatNumber(remaining)));
    setDisabled(prestigeDoBtn, true);
  }

  if (prestigeUpgradesContainer) {
    prestigeUpgradesContainer.innerHTML = '';
    PRESTIGE_UPGRADES.forEach(function (upg) {
      const lvl = prestigeUpgrades[upg.id] || 0;
      const maxed = lvl >= upg.maxLevel;
      const nextCost = getPrestigeUpgradeCost(upg, lvl);
      const btn = document.createElement('button');
      btn.className = 'shopItem';
      btn.disabled = maxed || prestigePoints < nextCost;
      const title = document.createElement('span');
      title.textContent = t(upg.titleKey) + ' (ур. ' + lvl + '/' + upg.maxLevel + ')';
      const desc = document.createElement('span');
      desc.className = 'shopDesc';
      if (maxed) {
        desc.textContent = t('maxLevel');
      } else {
        desc.textContent = 'Купить ур. ' + (lvl + 1) + ' за ' + formatNumber(nextCost) + ' ✦.';
      }
      btn.appendChild(title);
      btn.appendChild(desc);
      btn.addEventListener('click', function () {
        if (maxed || prestigePoints < nextCost) return;
        prestigePoints -= nextCost;
        prestigeUpgrades[upg.id] = lvl + 1;
        upgradesBought += 1;
        saveGame();
        scheduleUIUpdate();
      });
      prestigeUpgradesContainer.appendChild(btn);
    });
  }
}

function renderLightUI() {
  if (counterElement) counterElement.textContent = formatRub(clicks);
  if (incomeDisplay) incomeDisplay.textContent = t('incomeLabel').replace('{income}', formatNumber(getPassiveIncome()));
  if (totalClicksDisplay) totalClicksDisplay.textContent = t('totalClicksLabel').replace('{n}', formatNumber(totalClicks));
  if (cpsDisplay) cpsDisplay.textContent = t('cpsLabel').replace('{n}', clickTimestamps.length);
  if (playTimeDisplay) playTimeDisplay.textContent = formatPlayTime(playTime);
  if (prestigePointsDisplay) prestigePointsDisplay.textContent = t('prestigePointsLabel').replace('{n}', formatNumber(prestigePoints));
  if (dollarsDisplay) dollarsDisplay.textContent = '$ ' + formatNumber(dollars);
  if (locationDisplay) locationDisplay.textContent = t('locationLabel').replace('{name}', getLocationName());
  if (boostDisplay) boostDisplay.textContent = getBoostRemaining() > 0 ? t('boostLabel').replace('{mult}', 3).replace('{s}', getBoostRemaining()) : '';

  setText(resetButton, t('resetButton'));
  setText(hardResetButton, t('hardResetButton'));
  setText(statsButton, t('statsButton'));
  setText(soundButton, soundEnabled ? t('soundOn') : t('soundOff'));
  setText(exchangerButton, t('exchangerButton'));

  applyClickButtonCustomization();

  var clickPlan = planClickUpgradePurchase(clicks);
  if (clickPlan.amount > 0) {
    if (clickPlan.amount === 1) {
      setText(buyButton, 'Купить x2 за ' + formatNumber(clickPlan.cost) + ' ₽');
    } else {
      setText(buyButton, 'Купить ×' + formatNumber(clickPlan.amount) + ' (x' + formatNumber(Math.pow(2, clickPlan.amount)) + ') за ' + formatNumber(clickPlan.cost) + ' ₽');
    }
    setDisabled(buyButton, false);
  } else {
    setText(buyButton, 'Купить x2 за ' + formatNumber(clickPlan.startCost) + ' ₽');
    setDisabled(buyButton, true);
  }

  document.querySelectorAll('#bottomBuyModes .buyModeBtn').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-buy-mode') === buyModeBottom);
  });

  setText(langButton, lang === 'ru' ? 'EN' : 'RU');

  updateStockVisibility();
  updateExchangerUI();
}
function renderUI(heavy) {
  document.title = t('title');
  document.documentElement.lang = lang;
  renderLightUI();

  updateMusicUI();

  if (heavy) {
    const today = new Date().toISOString().slice(0, 10);
    if (lastBonusDate === today) {
      setText(bonusButton, t('bonusButtonDone'));
      setDisabled(bonusButton, true);
    } else {
      setText(bonusButton, t('bonusButton'));
      setDisabled(bonusButton, false);
    }

    updateShopUI();
    updateAchievementsUI();
    updateStatsUI();
    updateStockUI();
    updatePrestigeUI();
    updateGif();
    checkAchievements();
    updateStockVisibility();
  }
}

// ---------- Шахтёры ----------
let minerInstances = [];
let goldTimer = null;

function pickBlockType() {
  const loc = getCurrentLocation();
  const r = Math.random();
  let sum = 0;
  for (let i = 0; i < loc.blocks.length; i++) {
    sum += loc.blocks[i].chance;
    if (r < sum) return loc.blocks[i];
  }
  return loc.blocks[0];
}

function createMinerElement(typeId, lane) {
  const type = MINER_TYPES[typeId];
  const clothesColor = (minerCustomization && minerCustomization.clothes) ? minerCustomization.clothes : (type ? type.color : '#3b6ea5');
  const pickStyle = MINER_PICK_STYLES[minerCustomization.pick] || MINER_PICK_STYLES.wood;
  const cosmetic = MINER_COSMETICS[minerCustomization.cosmetic] || MINER_COSMETICS.none;

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 90 140');
  svg.classList.add('miner-svg', 'lane' + lane);
  svg.style.left = '0px';

  const rectBody = document.createElementNS(svgNS, 'rect');
  rectBody.setAttribute('x', '30');
  rectBody.setAttribute('y', '60');
  rectBody.setAttribute('width', '30');
  rectBody.setAttribute('height', '45');
  rectBody.setAttribute('rx', '6');
  rectBody.setAttribute('fill', clothesColor);
  svg.appendChild(rectBody);

  const circleHead = document.createElementNS(svgNS, 'circle');
  circleHead.setAttribute('cx', '45');
  circleHead.setAttribute('cy', '40');
  circleHead.setAttribute('r', '20');
  circleHead.setAttribute('fill', '#f2c9a0');
  svg.appendChild(circleHead);

  if (cosmetic === MINER_COSMETICS.hat) {
    const hat = document.createElementNS(svgNS, 'rect');
    hat.setAttribute('x', '22');
    hat.setAttribute('y', '20');
    hat.setAttribute('width', '46');
    hat.setAttribute('height', '10');
    hat.setAttribute('fill', '#4a2a10');
    svg.appendChild(hat);
    const hatTop = document.createElementNS(svgNS, 'rect');
    hatTop.setAttribute('x', '30');
    hatTop.setAttribute('y', '5');
    hatTop.setAttribute('width', '30');
    hatTop.setAttribute('height', '18');
    hatTop.setAttribute('fill', '#4a2a10');
    svg.appendChild(hatTop);
  } else if (cosmetic === MINER_COSMETICS.helmet) {
    const helmet = document.createElementNS(svgNS, 'path');
    helmet.setAttribute('d', 'M22 38 Q45 12 68 38 Z');
    helmet.setAttribute('fill', '#f2c200');
    svg.appendChild(helmet);
    const lamp = document.createElementNS(svgNS, 'circle');
    lamp.setAttribute('cx', '45');
    lamp.setAttribute('cy', '22');
    lamp.setAttribute('r', '5');
    lamp.setAttribute('fill', '#fff59d');
    svg.appendChild(lamp);
  } else {
    const hair = document.createElementNS(svgNS, 'path');
    hair.setAttribute('d', 'M22 38 Q45 12 68 38 Z');
    hair.setAttribute('fill', '#f2c200');
    svg.appendChild(hair);
  }

  const eye = document.createElementNS(svgNS, 'circle');
  eye.setAttribute('cx', '52');
  eye.setAttribute('cy', '40');
  eye.setAttribute('r', '2.5');
  eye.setAttribute('fill', '#222');
  svg.appendChild(eye);

  const legL = document.createElementNS(svgNS, 'rect');
  legL.setAttribute('x', '34');
  legL.setAttribute('y', '105');
  legL.setAttribute('width', '10');
  legL.setAttribute('height', '30');
  legL.setAttribute('fill', clothesColor);
  svg.appendChild(legL);
  const legR = document.createElementNS(svgNS, 'rect');
  legR.setAttribute('x', '46');
  legR.setAttribute('y', '105');
  legR.setAttribute('width', '10');
  legR.setAttribute('height', '30');
  legR.setAttribute('fill', clothesColor);
  svg.appendChild(legR);

  const arm = document.createElementNS(svgNS, 'rect');
  arm.setAttribute('x', '55');
  arm.setAttribute('y', '70');
  arm.setAttribute('width', '25');
  arm.setAttribute('height', '7');
  arm.setAttribute('rx', '3');
  arm.setAttribute('fill', '#f2c9a0');
  svg.appendChild(arm);

  const handle = document.createElementNS(svgNS, 'rect');
  handle.setAttribute('x', '70');
  handle.setAttribute('y', '45');
  handle.setAttribute('width', '6');
  handle.setAttribute('height', '55');
  handle.setAttribute('fill', pickStyle.handle);
  svg.appendChild(handle);
  const head = document.createElementNS(svgNS, 'path');
  head.setAttribute('d', 'M58 45 Q73 30 88 45 Q73 40 58 45 Z');
  head.setAttribute('fill', pickStyle.head);
  svg.appendChild(head);

  if (cosmetic === MINER_COSMETICS.cape) {
    const cape = document.createElementNS(svgNS, 'rect');
    cape.setAttribute('x', '25');
    cape.setAttribute('y', '60');
    cape.setAttribute('width', '40');
    cape.setAttribute('height', '50');
    cape.setAttribute('rx', '4');
    cape.setAttribute('fill', '#b71c1c');
    cape.setAttribute('opacity', '0.85');
    svg.appendChild(cape);
  }

  return svg;
}

function spawnBlockForMiner(miner) {
  if (miner.blockObj) return;
  const bt = pickBlockType();
  const block = document.createElement('div');
  block.className = 'block ' + bt.type + ' lane' + miner.lane;
  const x = miner.x - 130;
  block.style.left = x + 'px';
  minerArea.appendChild(block);
  miner.blockObj = { el: block, score: bt.score, type: bt.type };
  miner.block = block;
}

function removeBlockForMiner(miner) {
  if (miner.blockObj && miner.blockObj.el) miner.blockObj.el.remove();
  miner.blockObj = null;
  miner.block = null;
}

function breakBlockForMiner(miner) {
  if (!miner.blockObj) return;
  const obj = miner.blockObj;
  const type = obj.type;
  const el = obj.el;
  const leftPos = parseInt(el.style.left, 10) || 0;
  const typeDef = MINER_TYPES[miner.type] || MINER_TYPES.normal;

  let finalScore = obj.score * typeDef.scoreMult;
  if (cartBought) finalScore = finalScore * 1.5;
  finalScore = finalScore * getDollarMinerMult();
  finalScore = Math.round(finalScore * prestigeMultiplier);
  if (getBoostMult() > 1) finalScore = Math.round(finalScore * getBoostMult());
  finalScore = Math.round(finalScore * getIncomeMultiplierFromPrestige());
  if (miner.type === 'gold') finalScore = Math.round(finalScore * 1.5);

  playHitSound();

  const float = document.createElement('div');
  float.className = 'scoreFloat' + (type === 'gold' ? ' gold' : '');
  float.textContent = '+' + finalScore + ' ₽';
  float.style.left = leftPos + 'px';
  float.style.bottom = (20 + miner.lane * 30) + 'px';
  minerArea.appendChild(float);
  setTimeout(function () { float.remove(); }, 800);

  el.classList.add('breaking');
  setTimeout(function () { el.remove(); }, 350);

  clicks = clicks + finalScore;
  totalEarned = totalEarned + finalScore;
  blocksBroken = blocksBroken + 1;
  blocksInRow = blocksInRow + 1;

  if (Math.random() < DUST_CHANCE) {
    const dustGain = 1 + Math.floor(Math.random() * 5);
    prestigePoints += dustGain;
    localStorage.setItem('prestigePoints', prestigePoints);
    const dustFloat = document.createElement('div');
    dustFloat.className = 'scoreFloat dust';
    dustFloat.textContent = '+' + dustGain + ' ✦';
    dustFloat.style.left = leftPos + 'px';
    dustFloat.style.bottom = (40 + miner.lane * 30) + 'px';
    minerArea.appendChild(dustFloat);
    setTimeout(function () { dustFloat.remove(); }, 900);
    showToast(t('dustMined').replace('{n}', dustGain));
  }

  miner.blockObj = null;
  miner.block = null;
  scheduleUIUpdate();
}

function spawnGoldBlock() {
  if (miners.length === 0) return;
  for (let i = 0; i < minerInstances.length; i++) {
    const m = minerInstances[i];
    if (!m.blockObj) {
      const block = document.createElement('div');
      block.className = 'block gold lane' + m.lane;
      block.style.left = (m.x - 130) + 'px';
      minerArea.appendChild(block);
      m.blockObj = { el: block, score: getGoldBlockScore(), type: 'gold' };
      m.block = block;
      break;
    }
  }
}

function scheduleGoldBlock() {
  if (goldTimer) clearTimeout(goldTimer);
  const delay = GOLD_BLOCK_MIN_MS + Math.random() * (GOLD_BLOCK_MAX_MS - GOLD_BLOCK_MIN_MS);
  goldTimer = setTimeout(function () {
    spawnGoldBlock();
    scheduleGoldBlock();
  }, delay);
}

function startMiners() {
  stopMiners();
  if (!minerArea) return;
  if (miners.length === 0) {
    minerArea.style.display = 'none';
    return;
  }
  minerArea.style.display = 'block';
  minerArea.innerHTML = '';
  minerInstances = [];

  for (let i = 0; i < miners.length; i++) {
    const typeId = miners[i];
    const lane = i;
    const el = createMinerElement(typeId, lane);
    minerArea.appendChild(el);
    const x = window.innerWidth;
    el.style.left = x + 'px';
    const inst = {
      el: el,
      type: typeId,
      x: x,
      lane: lane,
      block: null,
      blockObj: null
    };
    minerInstances.push(inst);
  }

  scheduleGoldBlock();
}

function stopMiners() {
  if (goldTimer) { clearTimeout(goldTimer); goldTimer = null; }
  for (let i = 0; i < minerInstances.length; i++) {
    removeBlockForMiner(minerInstances[i]);
  }
  minerInstances = [];
  if (minerArea) {
    minerArea.innerHTML = '';
    minerArea.style.display = 'none';
  }
}

setInterval(function () {
  if (minerInstances.length === 0) return;
  const baseSpeed = getMinerSpeed();
  for (let i = 0; i < minerInstances.length; i++) {
    const m = minerInstances[i];
    const typeDef = MINER_TYPES[m.type] || MINER_TYPES.normal;
    const speed = baseSpeed * typeDef.speedMult;
    m.x -= speed;
    if (m.x < -100) {
      m.x = window.innerWidth;
      removeBlockForMiner(m);
    }
    m.el.style.left = m.x + 'px';

    if (!m.blockObj) spawnBlockForMiner(m);
    else {
      const blockLeft = parseInt(m.blockObj.el.style.left, 10) || 0;
      if (m.x - 20 <= blockLeft + 96) breakBlockForMiner(m);
    }
  }
}, 50);

function updatePickaxeColor() {}

function doClick(e) {
  playClickSound();
  const now = Date.now();
  clickTimestamps.push(now);
  clickTimestamps = clickTimestamps.filter(function (ts) { return now - ts <= 1000; });

  let px, py;
  if (e && typeof e.clientX === 'number' && (e.clientX !== 0 || e.clientY !== 0)) {
    px = e.clientX;
    py = e.clientY;
  } else if (buttonElement) {
    const rect = buttonElement.getBoundingClientRect();
    px = rect.left + rect.width / 2;
    py = rect.top + rect.height / 2;
  } else {
    px = window.innerWidth / 2;
    py = window.innerHeight / 2;
  }
  spawnClickParticles(px, py);

  let gain = clickPower + getClickPowerBonus() + getDollarClickBonus();
  if (Math.random() < getCritChance()) {
    gain = gain * CRIT_MULT;
    showCrit();
  }
  gain = Math.round(gain * prestigeMultiplier);
  if (getBoostMult() > 1) gain = Math.round(gain * getBoostMult());
  gain = Math.round(gain * getIncomeMultiplierFromPrestige());

  clicks = clicks + gain;
  totalClicks = totalClicks + 1;
  totalEarned = totalEarned + gain;

  scheduleUIUpdate();
}

function showCrit() {
  if (!buttonElement) return;
  const crit = document.createElement('div');
  crit.id = 'critFloat';
  crit.textContent = t('critLabel');
  const rect = buttonElement.getBoundingClientRect();
  crit.style.left = (rect.left + rect.width / 2 - 40) + 'px';
  crit.style.top = (rect.top - 30) + 'px';
  document.body.appendChild(crit);
  setTimeout(function () { crit.remove(); }, 800);
}
function resetRegularProgress() {
  // --- переменные состояния ---
  clicks = 0;
  clickPower = 1;
  upgradeCost = 50;
  autoClickerLevel = 0;
  autoClickerCost = 100;
  gifBought = false;
  boosterBought = false;
  pickaxeLevel = 1;
  pickaxeCost = 200;
  cartBought = false;
  boostEndTime = 0;

  totalClicks = 0;
  totalEarned = 0;
  blocksBroken = 0;
  blocksInRow = 0;
  playTime = 0;

  stockBought = false;
  stocksOwned = 0;
  stockPrice = STOCK_BASE_PRICE;
  stockAvgPrice = 0;
  stockHistory = [STOCK_BASE_PRICE];

  purchasedLocations = ['cave'];
  currentLocation = 'cave';

  dollars = 0;
  exchangeRate = BASE_EXCHANGE_RATE;
  dollarClickLevel = 0;
  dollarMinerLevel = 0;
  dollarIncomeLevel = 0;
  dollarClickCost = 1;
  dollarMinerCost = 2;
  dollarIncomeCost = 2;

  miners = [];
  stopMiners();

  clickTimestamps = [];

  // --- localStorage ---
  var regularKeys = [
    'clicks', 'clickPower', 'upgradeCost',
    'autoClickerLevel', 'autoClickerCost',
    'gifBought', 'boosterBought',
    'pickaxeLevel', 'pickaxeCost',
    'cartBought',
    'totalClicks', 'totalEarned', 'blocksBroken', 'blocksInRow',
    'miners',
    'stockBought', 'stocksOwned', 'stockPrice', 'stockHistory', 'stockAvgPrice',
    'purchasedLocations', 'currentLocation',
    'dollars', 'exchangeRate',
    'dollarClickLevel', 'dollarMinerLevel', 'dollarIncomeLevel',
    'dollarClickCost', 'dollarMinerCost', 'dollarIncomeCost',
    'playTime', 'boostEndTime', 'clickTimestamps'
  ];
  regularKeys.forEach(function (k) { localStorage.removeItem(k); });

  // --- таймеры ---
  stopStockTimer();
  if (stockPanel) stockPanel.style.display = 'none';
  updateStockVisibility();

  // --- перерисовать UI и сохранить ---
  saveGame();
  scheduleUIUpdate();
}
function hardResetAll() {
  GAME_KEYS.forEach(function (k) { localStorage.removeItem(k); });
  localStorage.clear();

  // Обнуляем все переменные состояния
  clicks = 0;
  clickPower = 1;
  upgradeCost = 50;
  autoClickerLevel = 0;
  autoClickerCost = 100;
  gifBought = false;
  boosterBought = false;
  pickaxeLevel = 1;
  pickaxeCost = 200;
  cartBought = false;
  totalClicks = 0;
  totalEarned = 0;
  blocksBroken = 0;
  blocksInRow = 0;
  upgradesBought = 0;
  prestigeCount = 0;
  prestigeMultiplier = 1;
  prestigePoints = 0;
  prestigePointsClaimed = 0;
  playTime = 0;
  lastBonusDate = '';
  soundEnabled = true;
  customSoundsEnabled = true;
  lang = 'ru';
  musicVolume = 0.5;
  musicTrack = 'slow';
  earnedAchievements = [];
  prestigeUpgrades = {};
  PRESTIGE_UPGRADES.forEach(function (u) { prestigeUpgrades[u.id] = 0; });
  boostEndTime = 0;
  clickTimestamps = [];
  buyModeShop = '1';
  buyModeBottom = '1';
  customClickText = '';
  customClickColor = '';
  customTextColor = '';
  theme = 'dark';
  clickEffect = 'none';
  frameStyle = 'none';
  frameColor = '#ffd54f';

  dollars = 0;
  exchangeRate = BASE_EXCHANGE_RATE;
  dollarClickLevel = 0;
  dollarMinerLevel = 0;
  dollarIncomeLevel = 0;
  dollarClickCost = 1;
  dollarMinerCost = 2;
  dollarIncomeCost = 2;

  stockBought = false;
  stocksOwned = 0;
  stockPrice = STOCK_BASE_PRICE;
  stockAvgPrice = 0;
  stockHistory = [STOCK_BASE_PRICE];

  purchasedLocations = ['cave'];
  currentLocation = 'cave';

  panelPositions = {};

  miners = [];
  minerCustomization = { clothes: '#3b6ea5', pick: 'wood', cosmetic: 'none' };
  purchasedPickStyles = { wood: true };
  purchasedCosmetics = { none: true };
  clothesPurchased = false;

  stopMiners();
  stopMusic();
  stopStockTimer();
  stopLightning();
  if (stockPanel) stockPanel.style.display = 'none';
  updateStockVisibility();
  applyTheme('dark');
  applyCustomTextColor();
  applyClickButtonCustomization();
  applyFrame();
  scheduleUIUpdate();
}

function bindCloseButtons() {
  document.querySelectorAll('[data-close]').forEach(function (btn) {
    if (btn._bound) return;
    btn._bound = true;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const id = btn.getAttribute('data-close');
      const panel = document.getElementById(id);
      if (!panel) return;
      if (id === 'prestigePanel') {
        panel.classList.remove('show');
      } else {
        panel.style.display = 'none';
        if (id === 'stockPanel') panel.classList.remove('open');
      }
    });
  });
}
bindCloseButtons();
initDraggables();

function applyAllPanelPositions() {
  document.querySelectorAll('.side-panel').forEach(function (panel) {
    applyPanelPosition(panel);
  });
  if (prestigePanelInner) applyPanelPosition(prestigePanelInner);
}

function togglePanel(panel) {
  if (!panel) return;
  const isOpen = panel.style.display === 'block';
  panel.style.display = isOpen ? 'none' : 'block';
  if (!isOpen) {
    applyPanelPosition(panel);
    scheduleUIUpdate();
  } else if (panel === stockPanel) {
    panel.classList.remove('open');
  }
}

addListener(shopButton, 'click', function () { togglePanel(shopPanel); });
addListener(achButton, 'click', function () { togglePanel(achPanel); });
addListener(statsButton, 'click', function () { togglePanel(statsPanel); });
addListener(stockButton, 'click', function () {
  if (!stockBought) {
    showToast(t('stockShopBought'));
    return;
  }
  togglePanel(stockPanel);
  if (stockPanel) stockPanel.classList.toggle('open', stockPanel.style.display === 'block');
});
addListener(exchangerButton, 'click', function () { togglePanel(exchangerPanel); });
addListener(musicButton, 'click', function () { togglePanel(musicPanel); });
addListener(customButton, 'click', function () { togglePanel(customPanel); });
addListener(prestigeButton, 'click', function () {
  if (prestigePanel) prestigePanel.classList.add('show');
  updatePrestigeUI();
});

document.querySelectorAll('.shopTab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    const target = tab.getAttribute('data-tab');
    activeShopTab = target;
    document.querySelectorAll('.shopTab').forEach(function (x) { x.classList.remove('active'); });
    document.querySelectorAll('.shopTabContent').forEach(function (c) { c.classList.remove('active'); });
    tab.classList.add('active');
    const content = document.getElementById(target);
    if (content) content.classList.add('active');
  });
});

document.querySelectorAll('#buyModeBar .buyModeBtn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    buyModeShop = btn.getAttribute('data-buy-mode');
    localStorage.setItem('buyModeShop', buyModeShop);
    document.querySelectorAll('#buyModeBar .buyModeBtn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-buy-mode') === buyModeShop);
    });
    scheduleUIUpdate();
  });
});

document.querySelectorAll('#bottomBuyModes .buyModeBtn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    buyModeBottom = btn.getAttribute('data-buy-mode');
    localStorage.setItem('buyModeBottom', buyModeBottom);
    document.querySelectorAll('#bottomBuyModes .buyModeBtn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-buy-mode') === buyModeBottom);
    });
    scheduleUIUpdate();
  });
});

addListener(buttonElement, 'click', doClick);
addListener(buyButton, 'click', purchaseClickUpgrade);

addListener(customTextInput, 'input', function () {
  customClickText = customTextInput.value;
  localStorage.setItem('customClickText', customClickText);
  applyClickButtonCustomization();
});
addListener(customColorInput, 'input', function () {
  customClickColor = customColorInput.value;
  localStorage.setItem('customClickColor', customClickColor);
  applyClickButtonCustomization();
});
addListener(customTextColorInput, 'input', function () {
  customTextColor = customTextColorInput.value;
  localStorage.setItem('customTextColor', customTextColor);
  applyCustomTextColor();
});
addListener(themeSelect, 'change', function () {
  theme = themeSelect.value;
  localStorage.setItem('theme', theme);
  applyTheme(theme);
  applyCustomTextColor();
});
addListener(clickEffectSelect, 'change', function () {
  clickEffect = clickEffectSelect.value;
  localStorage.setItem('clickEffect', clickEffect);
});
addListener(frameStyleSelect, 'change', function () {
  frameStyle = frameStyleSelect.value;
  localStorage.setItem('frameStyle', frameStyle);
  if (frameColorRow) frameColorRow.style.display = (frameStyle === 'color') ? 'block' : 'none';
  applyFrame();
});
addListener(frameColorInput, 'input', function () {
  frameColor = frameColorInput.value;
  localStorage.setItem('frameColor', frameColor);
  applyFrame();
});
addListener(customSoundsToggle, 'change', function () {
  customSoundsEnabled = customSoundsToggle.checked;
  localStorage.setItem('customSoundsEnabled', customSoundsEnabled);
});

addListener(minerClothesInput, 'input', function () {
  if (!clothesPurchased) {
    if (clicks < 100) {
      minerClothesInput.value = minerCustomization.clothes;
      return;
    }
    clicks -= 100;
    clothesPurchased = true;
    localStorage.setItem('clothesPurchased', 'true');
  }
  minerCustomization.clothes = minerClothesInput.value;
  localStorage.setItem('minerCustomization', JSON.stringify(minerCustomization));
  startMiners();
  saveGame();
  scheduleUIUpdate();
});
addListener(minerPickSelect, 'change', function () {
  const styleId = minerPickSelect.value;
  const style = MINER_PICK_STYLES[styleId];
  if (!style) return;
  if (!purchasedPickStyles[styleId]) {
    if (clicks < style.cost) {
      minerPickSelect.value = minerCustomization.pick;
      return;
    }
    clicks -= style.cost;
    purchasedPickStyles[styleId] = true;
    localStorage.setItem('purchasedPickStyles', JSON.stringify(purchasedPickStyles));
  }
  minerCustomization.pick = styleId;
  localStorage.setItem('minerCustomization', JSON.stringify(minerCustomization));
  startMiners();
  saveGame();
  scheduleUIUpdate();
});
addListener(minerCosmeticSelect, 'change', function () {
  const cosId = minerCosmeticSelect.value;
  const cos = MINER_COSMETICS[cosId];
  if (!cos) return;
  if (!purchasedCosmetics[cosId]) {
    if (clicks < cos.cost) {
      minerCosmeticSelect.value = minerCustomization.cosmetic;
      return;
    }
    clicks -= cos.cost;
    purchasedCosmetics[cosId] = true;
    localStorage.setItem('purchasedCosmetics', JSON.stringify(purchasedCosmetics));
  }
  minerCustomization.cosmetic = cosId;
  localStorage.setItem('minerCustomization', JSON.stringify(minerCustomization));
  startMiners();
  saveGame();
  scheduleUIUpdate();
});

function buyMinerType(typeId) {
  if (miners.length >= MAX_MINERS) return;
  const type = MINER_TYPES[typeId];
  if (!type) return;
  const cost = Math.round(type.cost * (1 - getStartDiscount()));
  if (clicks < cost) return;
  clicks -= cost;
  miners.push(typeId);
  upgradesBought += 1;
  startMiners();
  saveGame();
  scheduleUIUpdate();
}

addListener(buyMinerNormalBtn, 'click', function () { buyMinerType('normal'); });
addListener(buyMinerFastBtn, 'click', function () { buyMinerType('fast'); });
addListener(buyMinerStrongBtn, 'click', function () { buyMinerType('strong'); });
addListener(buyMinerGoldBtn, 'click', function () { buyMinerType('gold'); });

addListener(buyAutoBtn, 'click', function () {
  const discount = getStartDiscount();
  const plan = planPurchase(autoClickerCost * (1 - discount), 1.6, clicks, Infinity);
  if (plan.amount <= 0) return;
  if (clicks < plan.cost) return;
  clicks -= plan.cost;
  autoClickerLevel += plan.amount;
  autoClickerCost = Math.round(autoClickerCost * Math.pow(1.6, plan.amount));
  upgradesBought += plan.amount;
  saveGame();
  scheduleUIUpdate();
});

addListener(buyGifBtn, 'click', function () {
  const cost = Math.round(200 * (1 - getStartDiscount()));
  if (gifBought || clicks < cost) return;
  clicks -= cost;
  gifBought = true;
  upgradesBought += 1;
  updateGif();
  saveGame();
  scheduleUIUpdate();
});

addListener(buyBoosterBtn, 'click', function () {
  const cost = Math.round(500 * (1 - getStartDiscount()));
  if (boosterBought || clicks < cost) return;
  clicks -= cost;
  boosterBought = true;
  upgradesBought += 1;
  saveGame();
  scheduleUIUpdate();
});

addListener(buyCartBtn, 'click', function () {
  const cost = Math.round(750 * (1 - getStartDiscount()));
  if (cartBought || clicks < cost) return;
  clicks -= cost;
  cartBought = true;
  upgradesBought += 1;
  saveGame();
  scheduleUIUpdate();
});

addListener(buyPickBtn, 'click', function () {
  if (pickaxeLevel >= MAX_PICKAXE_LEVEL) return;
  const discount = getStartDiscount();
  const plan = planPurchase(pickaxeCost * (1 - discount), 2, clicks, MAX_PICKAXE_LEVEL - pickaxeLevel);
  if (plan.amount <= 0) return;
  if (clicks < plan.cost) return;
  clicks -= plan.cost;
  pickaxeLevel += plan.amount;
  pickaxeCost = Math.round(pickaxeCost * Math.pow(2, plan.amount));
  upgradesBought += plan.amount;
  saveGame();
  scheduleUIUpdate();
});

addListener(buyEnergyBtn, 'click', function () {
  const cost = Math.round(300 * (1 - getStartDiscount()));
  if (getBoostRemaining() > 0 || clicks < cost) return;
  clicks -= cost;
  boostEndTime = Date.now() + 30000;
  upgradesBought += 1;
  saveGame();
  scheduleUIUpdate();
});

addListener(buyStockBtn, 'click', function () {
  const cost = Math.round(500 * (1 - getStartDiscount()));
  if (stockBought || clicks < cost) return;
  clicks -= cost;
  stockBought = true;
  upgradesBought += 1;
  startStockTimer();
  updateStockVisibility();
  saveGame();
  scheduleUIUpdate();
});

function buyPrestigeUpgradeFromShop(upg) {
  const lvl = prestigeUpgrades[upg.id] || 0;
  if (lvl >= upg.maxLevel) return;
  const cost = getPrestigeUpgradeCost(upg, lvl);
  if (prestigePoints < cost) return;
  prestigePoints -= cost;
  prestigeUpgrades[upg.id] = lvl + 1;
  upgradesBought += 1;
  saveGame();
  scheduleUIUpdate();
}

addListener(buyPrestigeClickBtn, 'click', function () { buyPrestigeUpgradeFromShop(PRESTIGE_UPGRADES[0]); });
addListener(buyPrestigeStartBtn, 'click', function () { buyPrestigeUpgradeFromShop(PRESTIGE_UPGRADES[1]); });
addListener(buyPrestigeIncomeBtn, 'click', function () { buyPrestigeUpgradeFromShop(PRESTIGE_UPGRADES[2]); });
addListener(buyPrestigeCritBtn, 'click', function () { buyPrestigeUpgradeFromShop(PRESTIGE_UPGRADES[3]); });
addListener(buyPrestigeGoldBtn, 'click', function () { buyPrestigeUpgradeFromShop(PRESTIGE_UPGRADES[4]); });

function buyLocation(id) {
  if (purchasedLocations.indexOf(id) !== -1) return;
  const cost = LOCATION_COSTS[id];
  if (clicks < cost) return;
  clicks -= cost;
  purchasedLocations.push(id);
  currentLocation = id;
  upgradesBought += 1;
  saveGame();
  scheduleUIUpdate();
}

addListener(buyLocationDepthBtn, 'click', function () { buyLocation('depth'); });
addListener(buyLocationMountainBtn, 'click', function () { buyLocation('mountain'); });
addListener(buyLocationVolcanoBtn, 'click', function () { buyLocation('volcano'); });
addListener(buyLocationCoreBtn, 'click', function () { buyLocation('core'); });
addListener(buyLocationSpaceBtn, 'click', function () { buyLocation('space'); });

addListener(buyDollarClickBtn, 'click', function () {
  if (dollars < dollarClickCost) return;
  dollars -= dollarClickCost;
  dollarClickLevel += 1;
  dollarClickCost = Math.round(dollarClickCost * 2);
  upgradesBought += 1;
  saveGame();
  scheduleUIUpdate();
});
addListener(buyDollarMinerBtn, 'click', function () {
  if (dollars < dollarMinerCost) return;
  dollars -= dollarMinerCost;
  dollarMinerLevel += 1;
  dollarMinerCost = Math.round(dollarMinerCost * 2);
  upgradesBought += 1;
  saveGame();
  scheduleUIUpdate();
});
addListener(buyDollarIncomeBtn, 'click', function () {
  if (dollars < dollarIncomeCost) return;
  dollars -= dollarIncomeCost;
  dollarIncomeLevel += 1;
  dollarIncomeCost = Math.round(dollarIncomeCost * 2);
  upgradesBought += 1;
  saveGame();
  scheduleUIUpdate();
});

// ---------- Обменник ----------
addListener(buyDollarsBtn, 'click', function () {
  if (clicks < exchangeRate) return;
  clicks -= exchangeRate;
  dollars += 1;
  saveGame();
  scheduleUIUpdate();
});
addListener(sellDollarsBtn, 'click', function () {
  if (dollars < 1) return;
  dollars -= 1;
  clicks += exchangeRate;
  saveGame();
  scheduleUIUpdate();
});
addListener(buyAllDollarsBtn, 'click', function () {
  if (clicks < exchangeRate) return;
  const toBuy = Math.floor(clicks / exchangeRate);
  if (toBuy <= 0) return;
  const spent = toBuy * exchangeRate;
  clicks -= spent;
  dollars += toBuy;
  saveGame();
  scheduleUIUpdate();
});
addListener(sellAllDollarsBtn, 'click', function () {
  if (dollars < 1) return;
  const toSell = dollars;
  const gain = toSell * exchangeRate;
  dollars -= toSell;
  clicks += gain;
  saveGame();
  scheduleUIUpdate();
});

// ---------- Биржа ----------
addListener(stockBuyBtn, 'click', function () {
  if (clicks < stockPrice) return;
  clicks -= stockPrice;
  const totalCost = stockAvgPrice * stocksOwned + stockPrice;
  stocksOwned += 1;
  stockAvgPrice = totalCost / stocksOwned;
  saveGame();
  scheduleUIUpdate();
});
addListener(stockSellBtn, 'click', function () {
  if (stocksOwned < 1) return;
  clicks += stockPrice;
  stocksOwned -= 1;
  if (stocksOwned === 0) stockAvgPrice = 0;
  saveGame();
  scheduleUIUpdate();
});
addListener(stockSellAllBtn, 'click', function () {
  if (stocksOwned < 1) return;
  clicks += stockPrice * stocksOwned;
  stocksOwned = 0;
  stockAvgPrice = 0;
  saveGame();
  scheduleUIUpdate();
});

function buyStockPercent(pct) {
  if (clicks < stockPrice) return;
  const budget = Math.floor(clicks * pct / 100);
  let toBuy = Math.floor(budget / stockPrice);
  if (pct === 100) toBuy = Math.floor(clicks / stockPrice);
  if (toBuy <= 0) return;
  const spent = toBuy * stockPrice;
  if (spent > clicks) return;
  clicks -= spent;
  const totalCost = stockAvgPrice * stocksOwned + spent;
  stocksOwned += toBuy;
  stockAvgPrice = totalCost / stocksOwned;
  saveGame();
  scheduleUIUpdate();
}

function sellStockPercent(pct) {
  if (stocksOwned < 1) return;
  let toSell = Math.floor(stocksOwned * pct / 100);
  if (pct === 100) toSell = stocksOwned;
  if (toSell < 1) toSell = 1;
  if (toSell > stocksOwned) toSell = stocksOwned;
  const gain = toSell * stockPrice;
  clicks += gain;
  stocksOwned -= toSell;
  if (stocksOwned === 0) stockAvgPrice = 0;
  saveGame();
  scheduleUIUpdate();
}

addListener(stockBuy25Btn, 'click', function () { buyStockPercent(25); });
addListener(stockBuy50Btn, 'click', function () { buyStockPercent(50); });
addListener(stockBuy100Btn, 'click', function () { buyStockPercent(100); });
addListener(stockSell25Btn, 'click', function () { sellStockPercent(25); });
addListener(stockSell50Btn, 'click', function () { sellStockPercent(50); });
addListener(stockSell100Btn, 'click', function () { sellStockPercent(100); });

function doPrestige() {
  const gain = getPendingPrestigePoints();
  if (gain < 1) return;
  prestigePoints += gain;
  prestigePointsClaimed = totalEarned;
  prestigeCount += 1;
  prestigeMultiplier = prestigeMultiplier * PRESTIGE_MULT;

  clicks = getStartCapital();
  clickPower = 1;
  upgradeCost = 50;
  autoClickerLevel = 0;
  autoClickerCost = 100;
  gifBought = false;
  boosterBought = false;
  pickaxeLevel = 1;
  pickaxeCost = 200;
  cartBought = false;
  boostEndTime = 0;
  stockBought = false;
  stocksOwned = 0;
  stockPrice = STOCK_BASE_PRICE;
  stockAvgPrice = 0;
  stockHistory = [STOCK_BASE_PRICE];
  purchasedLocations = ['cave'];
  currentLocation = 'cave';
  miners = [];
  stopMiners();

  stopStockTimer();
  if (stockPanel) stockPanel.style.display = 'none';
  updateStockVisibility();
  saveGame();
  scheduleUIUpdate();
}

addListener(prestigeDoBtn, 'click', function () {
  const gain = getPendingPrestigePoints();
  if (gain < 1) return;
  openModal(
    t('prestigeConfirmTitle'),
    t('prestigeConfirmText').replace('{gain}', formatNumber(gain)),
    doPrestige,
    'primary'
  );
});

addListener(resetButton, 'click', function () {
  openModal(t('resetButton'), t('resetConfirm'), function () {
    resetRegularProgress();
    grantAchievement('restart');
  }, 'primary');
});

addListener(hardResetButton, 'click', function () {
  openModal(t('hardResetButton'), t('hardResetConfirm'), function () {
    hardResetAll();
  }, 'danger');
});

addListener(bonusButton, 'click', function () {
  const today = new Date().toISOString().slice(0, 10);
  if (lastBonusDate === today) return;
  lastBonusDate = today;
  clicks += DAILY_BONUS;
  totalEarned += DAILY_BONUS;
  localStorage.setItem('lastBonusDate', lastBonusDate);
  showToast('+' + formatNumber(DAILY_BONUS) + ' ₽');
  saveGame();
  scheduleUIUpdate();
});

addListener(soundButton, 'click', function () {
  soundEnabled = !soundEnabled;
  localStorage.setItem('soundEnabled', soundEnabled);
  scheduleUIUpdate();
});

addListener(langButton, 'click', function () {
  lang = (lang === 'ru') ? 'en' : 'ru';
  localStorage.setItem('lang', lang);
  scheduleUIUpdate();
  renderUI(true);
});

addListener(playPauseBtn, 'click', function () {
  if (isPlaying) stopMusic();
  else startMusic();
});

addListener(trackSelect, 'change', function () {
  musicTrack = trackSelect.value;
  localStorage.setItem('musicTrack', musicTrack);
  if (isPlaying) {
    stopMusic();
    startMusic();
  } else {
    updateMusicUI();
  }
});

addListener(volumeSlider, 'input', function () {
  musicVolume = Number(volumeSlider.value);
  localStorage.setItem('musicVolume', musicVolume);
  if (masterGain) masterGain.gain.value = musicVolume;
});

let lastTick = Date.now();
setInterval(function () {
  const now = Date.now();
  const dt = (now - lastTick) / 1000;
  lastTick = now;

  const income = getPassiveIncome();
  if (income > 0) {
    const gain = income * dt;
    clicks += gain;
    totalEarned += gain;
  }
  playTime += dt;
  scheduleUIUpdate();
}, 100);

setInterval(saveGame, AUTOSAVE_MS);

if (customTextInput) customTextInput.value = customClickText;
if (customColorInput) customColorInput.value = customClickColor || '#2a2a2a';
if (customTextColorInput) customTextColorInput.value = customTextColor || '#e0e0e0';
if (themeSelect) themeSelect.value = theme;
if (clickEffectSelect) clickEffectSelect.value = clickEffect;
if (frameStyleSelect) frameStyleSelect.value = frameStyle;
if (frameColorInput) frameColorInput.value = frameColor;
if (frameColorRow) frameColorRow.style.display = (frameStyle === 'color') ? 'block' : 'none';
if (minerClothesInput) minerClothesInput.value = minerCustomization.clothes;
if (minerPickSelect) minerPickSelect.value = minerCustomization.pick;
if (minerCosmeticSelect) minerCosmeticSelect.value = minerCustomization.cosmetic;
if (customSoundsToggle) customSoundsToggle.checked = customSoundsEnabled;
applyTheme(theme);
applyCustomTextColor();
applyClickButtonCustomization();
applyFrame();
updateExchangeRateFromStocks();

applyAllPanelPositions();
if (miners.length > 0) startMiners();
if (stockBought) startStockTimer();
renderUI(true);
updateStockVisibility();
// ============================================================
// КАЗИНО
// ============================================================
(function () {
  'use strict';

  function lsGet(key, def) {
    try {
      var v = localStorage.getItem(key);
      return v === null ? def : v;
    } catch (e) { return def; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  var casinoBtn = document.getElementById('casinoBtn');
  var casinoPanel = document.getElementById('casinoPanel');
  if (!casinoBtn || !casinoPanel) return;

  // --- Открытие/закрытие панели ---
  casinoBtn.addEventListener('click', function () {
    var isOpen = casinoPanel.style.display === 'block';
    if (!isOpen) {
      casinoPanel.style.display = 'block';
    } else {
      casinoPanel.style.display = 'none';
    }
  });

  // Закрытие по крестику (использует общий механизм bindCloseButtons из script.js,
  // но на случай его отсутствия — свой обработчик)
  var closeBtn = casinoPanel.querySelector('.panelClose');
  if (closeBtn) {
    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      casinoPanel.style.display = 'none';
    });
  }

  // --- Вкладки игр ---
  var tabButtons = casinoPanel.querySelectorAll('.casinoTab');
  var gameBlocks = casinoPanel.querySelectorAll('.casinoGame');
  tabButtons.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-casino-tab');
      tabButtons.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      gameBlocks.forEach(function (g) { g.classList.remove('active'); });
      var block = document.getElementById('casino' + target.charAt(0).toUpperCase() + target.slice(1));
      if (block) block.classList.add('active');
    });
  });

  // --- Статистика казино ---
  var casinoStats = {
    won: Number(lsGet('casinoWon', '0')) || 0,
    lost: Number(lsGet('casinoLost', '0')) || 0,
    streak: Number(lsGet('casinoStreak', '0')) || 0
  };
  window.casinoStats = casinoStats;
  var casinoWonEl = document.getElementById('casinoWon');
  var casinoLostEl = document.getElementById('casinoLost');
  var casinoStreakEl = document.getElementById('casinoStreak');

  function formatMoney(n) { return Math.floor(n).toLocaleString('ru-RU') + ' ₽'; }

  function renderCasinoStats() {
    if (casinoWonEl) casinoWonEl.textContent = formatMoney(casinoStats.won);
    if (casinoLostEl) casinoLostEl.textContent = formatMoney(casinoStats.lost);
    if (casinoStreakEl) casinoStreakEl.textContent = String(casinoStats.streak);
    lsSet('casinoWon', String(casinoStats.won));
    lsSet('casinoLost', String(casinoStats.lost));
    lsSet('casinoStreak', String(casinoStats.streak));
  }
  renderCasinoStats();

  // --- Проверка и списание ставки ---
  // Ставка в рублях. Лимит — 25% от текущих денег (clicks).
  // clicks — глобальная переменная из script.js.
 
 function getClicks() {
  var ls = Number(localStorage.getItem('clicks'));
  if (!isNaN(ls) && ls > 0) return ls;
  if (typeof clicks === 'number') return clicks;
  if (typeof window.clicks === 'number') return window.clicks;
  return 0;
}
function setClicks(v) {
  window.clicks = v;
  if (typeof clicks !== 'undefined') clicks = v;
  try { localStorage.setItem('clicks', String(v)); } catch (e) {}
  try { if (typeof saveGame === 'function') saveGame(); } catch (e) {}
  try { if (typeof scheduleUIUpdate === 'function') scheduleUIUpdate(); } catch (e) {}
}
  function maxBet() {
  var c = getClicks();
  console.log('balance for maxBet:', c);
  if (!c || c <= 0) {
    c = Number(localStorage.getItem('clicks')) || 0;
  }
  return Math.max(1, Math.floor(c * 0.25));
}

  function validateBet(bet) {
    if (!isFinite(bet) || bet <= 0) return { ok: false, msg: 'Введите ставку больше 0.' };
    if (bet > maxBet()) return { ok: false, msg: 'Ставка не может превышать 25% от ваших денег (макс. ' + maxBet() + ' ₽).' };
    if (bet > getClicks()) return { ok: false, msg: 'Недостаточно денег.' };
    return { ok: true };
  }

  function applyResult(wonAmount, lostAmount) {
    var cur = getClicks();
    setClicks(Math.max(0, cur - lostAmount + wonAmount));
    if (wonAmount > 0) {
      casinoStats.won += wonAmount;
      casinoStats.streak += 1;
    } else {
      casinoStats.lost += lostAmount;
      casinoStats.streak = 0;
    }
    renderCasinoStats();
    if (typeof checkAchievements === 'function') checkAchievements();
  }

 
  // ============================================================
  // РУЛЕТКА
  // ============================================================
  var rouletteBetEl = document.getElementById('rouletteBet');
  var rouletteWheel = document.getElementById('rouletteWheel');
  var rouletteResultEl = document.getElementById('rouletteResult');
  var rouletteRedBtn = document.getElementById('rouletteRed');
  var rouletteBlackBtn = document.getElementById('rouletteBlack');
  var rouletteBusy = false;

  function playRoulette(color) {
    if (rouletteBusy) return;
    var bet = Number(rouletteBetEl.value);
    var v = validateBet(bet);
    if (!v.ok) { if (rouletteResultEl) rouletteResultEl.textContent = v.msg; return; }

    rouletteBusy = true;
    if (rouletteRedBtn) rouletteRedBtn.disabled = true;
    if (rouletteBlackBtn) rouletteBlackBtn.disabled = true;
    if (rouletteResultEl) { rouletteResultEl.textContent = 'Крутим…'; rouletteResultEl.className = 'casinoResult'; }
    if (rouletteWheel) rouletteWheel.classList.add('spinning');

    // Списываем ставку сразу


    setTimeout(function () {
      if (rouletteWheel) rouletteWheel.classList.remove('spinning');

      // 0..36, 37 = зеро (0)
      var spin = Math.floor(Math.random() * 37);
      var isRed = spin > 0 && spin % 2 === 1; // 1,3,5... — красное
      var isBlack = spin > 0 && spin % 2 === 0;
      var isZero = spin === 0;

      var win = false;
      if (color === 'red' && isRed) win = true;
      if (color === 'black' && isBlack) win = true;

      if (win) {
        var payout = bet * 2;
        applyResult(payout, 0);
        if (rouletteResultEl) {
          rouletteResultEl.textContent = 'Выигрыш! ' + formatMoney(payout);
          rouletteResultEl.className = 'casinoResult win';
        }
      } else {
        applyResult(0, bet);
        if (rouletteResultEl) {
          rouletteResultEl.textContent = (isZero ? 'Зеро! ' : '') + 'Проигрыш ' + formatMoney(bet);
          rouletteResultEl.className = 'casinoResult lose';
        }
      }

      rouletteBusy = false;
      if (rouletteRedBtn) rouletteRedBtn.disabled = false;
      if (rouletteBlackBtn) rouletteBlackBtn.disabled = false;
    }, 900);
  }

  if (rouletteRedBtn) rouletteRedBtn.addEventListener('click', function () { playRoulette('red'); });
  if (rouletteBlackBtn) rouletteBlackBtn.addEventListener('click', function () { playRoulette('black'); });

  // ============================================================
  // КОСТИ
  // ============================================================
  var diceBetEl = document.getElementById('diceBet');
  var diceVisual = document.getElementById('diceVisual');
  var diceResultEl = document.getElementById('diceResult');
  var diceEvenBtn = document.getElementById('diceEven');
  var diceOddBtn = document.getElementById('diceOdd');
  var diceSevenBtn = document.getElementById('diceSeven');
  var diceBusy = false;

  function playDice(mode) {
    if (diceBusy) return;
    var bet = Number(diceBetEl.value);
    var v = validateBet(bet);
    if (!v.ok) { if (diceResultEl) diceResultEl.textContent = v.msg; return; }

    diceBusy = true;
    if (diceEvenBtn) diceEvenBtn.disabled = true;
    if (diceOddBtn) diceOddBtn.disabled = true;
    if (diceSevenBtn) diceSevenBtn.disabled = true;
    if (diceResultEl) { diceResultEl.textContent = 'Бросаем…'; diceResultEl.className = 'casinoResult'; }

    var faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    var interval = setInterval(function () {
      var a = 1 + Math.floor(Math.random() * 6);
      var b = 1 + Math.floor(Math.random() * 6);
      if (diceVisual) diceVisual.textContent = faces[a - 1] + ' ' + faces[b - 1];
    }, 80);

    setTimeout(function () {
      clearInterval(interval);
      var a = 1 + Math.floor(Math.random() * 6);
      var b = 1 + Math.floor(Math.random() * 6);
      var sum = a + b;
      if (diceVisual) diceVisual.textContent = faces[a - 1] + ' ' + faces[b - 1];

      var win = false;
      var payout = 0;
      if (mode === 'even' && sum % 2 === 0) { win = true; payout = bet * 2; }
      if (mode === 'odd' && sum % 2 === 1) { win = true; payout = bet * 2; }
      if (mode === 'seven' && sum === 7) { win = true; payout = bet * 5; }

      if (win) {
        applyResult(payout, 0);
        if (diceResultEl) {
          diceResultEl.textContent = 'Выигрыш! Сумма ' + sum + ' — ' + formatMoney(payout);
          diceResultEl.className = 'casinoResult win';
        }
      } else {
        applyResult(0, bet);
        if (diceResultEl) {
          diceResultEl.textContent = 'Проигрыш. Сумма ' + sum + ' — ' + formatMoney(bet);
          diceResultEl.className = 'casinoResult lose';
        }
      }

      diceBusy = false;
      if (diceEvenBtn) diceEvenBtn.disabled = false;
      if (diceOddBtn) diceOddBtn.disabled = false;
      if (diceSevenBtn) diceSevenBtn.disabled = false;
    }, 900);
  }

  if (diceEvenBtn) diceEvenBtn.addEventListener('click', function () { playDice('even'); });
  if (diceOddBtn) diceOddBtn.addEventListener('click', function () { playDice('odd'); });
  if (diceSevenBtn) diceSevenBtn.addEventListener('click', function () { playDice('seven'); });

  // ============================================================
  // СЛОТ-МАШИНА
  // ============================================================
  var slotsBetEl = document.getElementById('slotsBet');
  var slotsVisual = document.getElementById('slotsVisual');
  var slotsResultEl = document.getElementById('slotsResult');
  var slotsSpinBtn = document.getElementById('slotsSpin');
  var slotsBusy = false;

  var SLOT_SYMBOLS = ['🍒', '🍋', '🍊', '🍇', '🍉', '7️⃣'];
  var SLOT_WEIGHTS = [30, 25, 20, 15, 7, 3];

  function pickSlotSymbol() {
    var total = SLOT_WEIGHTS.reduce(function (a, b) { return a + b; }, 0);
    var r = Math.random() * total;
    var acc = 0;
    for (var i = 0; i < SLOT_SYMBOLS.length; i++) {
      acc += SLOT_WEIGHTS[i];
      if (r < acc) return SLOT_SYMBOLS[i];
    }
    return SLOT_SYMBOLS[0];
  }

  function playSlots() {
    if (slotsBusy) return;
    var bet = Number(slotsBetEl.value);
    var v = validateBet(bet);
    if (!v.ok) { if (slotsResultEl) slotsResultEl.textContent = v.msg; return; }

    slotsBusy = true;
    if (slotsSpinBtn) slotsSpinBtn.disabled = true;
    if (slotsResultEl) { slotsResultEl.textContent = 'Крутим…'; slotsResultEl.className = 'casinoResult'; }

    var interval = setInterval(function () {
      if (slotsVisual) {
        slotsVisual.textContent = pickSlotSymbol() + ' ' + pickSlotSymbol() + ' ' + pickSlotSymbol();
      }
    }, 80);

    setTimeout(function () {
      clearInterval(interval);
      var s1 = pickSlotSymbol();
      var s2 = pickSlotSymbol();
      var s3 = pickSlotSymbol();
      if (slotsVisual) slotsVisual.textContent = s1 + ' ' + s2 + ' ' + s3;

      var win = false;
      var mult = 0;
      if (s1 === s2 && s2 === s3) {
        if (s1 === '7️⃣') { mult = 10; win = true; }
        else if (s1 === '🍒') { mult = 5; win = true; }
        else { mult = 3; win = true; }
      } else if (s1 === s2 || s2 === s3 || s1 === s3) {
        mult = 1.5;
        win = true;
      }

      if (win) {
        var payout = Math.floor(bet * mult);
        applyResult(payout, 0);
        if (slotsResultEl) {
          slotsResultEl.textContent = 'Выигрыш ×' + mult + '! ' + formatMoney(payout);
          slotsResultEl.className = 'casinoResult win';
        }
      } else {
        applyResult(0, bet);
        if (slotsResultEl) {
          slotsResultEl.textContent = 'Проигрыш ' + formatMoney(bet);
          slotsResultEl.className = 'casinoResult lose';
        }
      }

      slotsBusy = false;
      if (slotsSpinBtn) slotsSpinBtn.disabled = false;
    }, 900);
  }

  if (slotsSpinBtn) slotsSpinBtn.addEventListener('click', spinSlots);

  function spinSlots() { playSlots(); }

  // --- Сброс статистики казино при обычном и полном сбросе ---
  // Перехватываем resetBtn и hardResetBtn, если они есть на странице
  // (обычно на settings.html, но подстрахуемся и здесь).
  var resetBtn = document.getElementById('resetBtn');
  var hardResetBtn = document.getElementById('hardResetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      casinoStats.won = 0;
      casinoStats.lost = 0;
      casinoStats.streak = 0;
      renderCasinoStats();
    });
  }
  if (hardResetBtn) {
    hardResetBtn.addEventListener('click', function () {
      casinoStats.won = 0;
      casinoStats.lost = 0;
      casinoStats.streak = 0;
      renderCasinoStats();
    });
  }

})();