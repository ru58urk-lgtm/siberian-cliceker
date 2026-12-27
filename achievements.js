const ACHIEVEMENTS = [
  { id: 'firstClick', titleKey: 'achFirstClickTitle', descKey: 'achFirstClickDesc' },
  { id: 'thousandClicks', titleKey: 'achThousandClicksTitle', descKey: 'achThousandClicksDesc' },
  { id: 'shopper', titleKey: 'achShopperTitle', descKey: 'achShopperDesc' },
  { id: 'pickMaster', titleKey: 'achPickMasterTitle', descKey: 'achPickMasterDesc' },
  { id: 'restart', titleKey: 'achRestartTitle', descKey: 'achRestartDesc' },
  { id: 'tenThousand', titleKey: 'achTenThousandTitle', descKey: 'achTenThousandDesc' },
  { id: 'hundredK', titleKey: 'achHundredKTitle', descKey: 'achHundredKDesc' },
  { id: 'booster', titleKey: 'achBoosterTitle', descKey: 'achBoosterDesc' },
  { id: 'tenBlocks', titleKey: 'achTenBlocksTitle', descKey: 'achTenBlocksDesc' },
  { id: 'firstPrestige', titleKey: 'achFirstPrestigeTitle', descKey: 'achFirstPrestigeDesc' },
  { id: 'prestigeCollector', titleKey: 'achPrestigeCollectorTitle', descKey: 'achPrestigeCollectorDesc' },
  { id: 'prestigeMaster', titleKey: 'achPrestigeMasterTitle', descKey: 'achPrestigeMasterDesc' },
  { id: 'prestigeFifth', titleKey: 'achPrestigeFifthTitle', descKey: 'achPrestigeFifthDesc' },
  { id: 'noPrestige', titleKey: 'achNoPrestigeTitle', descKey: 'achNoPrestigeDesc' },
  { id: 'casinoJackpot', titleKey: 'achCasinoJackpotTitle', descKey: 'achCasinoJackpotDesc' },
  { id: 'casinoStreak10', titleKey: 'achCasinoStreak10Title', descKey: 'achCasinoStreak10Desc' },
  { id: 'casinoLoseAll', titleKey: 'achCasinoLoseAllTitle', descKey: 'achCasinoLoseAllDesc' }
];
let earnedAchievements = [];
try {
  earnedAchievements = JSON.parse(localStorage.getItem('achievements') || '[]');
  if (!Array.isArray(earnedAchievements)) earnedAchievements = [];
} catch (e) { earnedAchievements = []; }

function isAchievementEarned(id) {
  try {
    var arr = JSON.parse(localStorage.getItem('achievements')) || [];
    return Array.isArray(arr) && arr.indexOf(id) !== -1;
  } catch (e) { return false; }
}

function grantAchievement(id) {
  if (isAchievementEarned(id)) return;
  earnedAchievements.push(id);
  localStorage.setItem('achievements', JSON.stringify(earnedAchievements));
  try { if (typeof updateAchievementsUI === 'function') updateAchievementsUI(); } catch (e) {}
  const ach = ACHIEVEMENTS.find(function (a) { return a.id === id; });
  if (ach) {
    try { showToast(t('toastEarned').replace('{title}', t(ach.titleKey))); } catch (e) {}
  }
}
function checkAchievements() {
  try {
    if (totalClicks >= 1 && !isAchievementEarned('firstClick')) grantAchievement('firstClick');
    if (totalClicks >= 1000 && !isAchievementEarned('thousandClicks')) grantAchievement('thousandClicks');
    const shopperDone = clickPower >= 2 && autoClickerLevel >= 1 && gifBought && boosterBought && miners.length >= 1 && pickaxeLevel >= MAX_PICKAXE_LEVEL;
    if (shopperDone && !isAchievementEarned('shopper')) grantAchievement('shopper');
    if (miners.length >= 1 && pickaxeLevel >= MAX_PICKAXE_LEVEL && !isAchievementEarned('pickMaster')) grantAchievement('pickMaster');
    if (totalClicks >= 10000 && !isAchievementEarned('tenThousand')) grantAchievement('tenThousand');
    if (clicks >= 100000 && !isAchievementEarned('hundredK')) grantAchievement('hundredK');
    if (boosterBought && !isAchievementEarned('booster')) grantAchievement('booster');
    if (blocksInRow >= 10 && !isAchievementEarned('tenBlocks')) grantAchievement('tenBlocks');
    if (prestigeCount >= 1 && !isAchievementEarned('firstPrestige')) grantAchievement('firstPrestige');
    if (prestigePoints >= 10 && !isAchievementEarned('prestigeCollector')) grantAchievement('prestigeCollector');
    if (prestigeCount >= 5 && !isAchievementEarned('prestigeMaster')) grantAchievement('prestigeMaster');
    if (prestigeCount >= 5 && !isAchievementEarned('prestigeFifth')) grantAchievement('prestigeFifth');
    if (casinoStats.won >= 10000 && !isAchievementEarned('casinoJackpot')) grantAchievement('casinoJackpot');
    if (casinoStats.streak >= 10 && !isAchievementEarned('casinoStreak10')) grantAchievement('casinoStreak10');
    if (casinoStats.lost >= 1000 && !isAchievementEarned('casinoLoseAll')) grantAchievement('casinoLoseAll');

    if (!isAchievementEarned('noPrestige') && prestigeCount === 0) {
      const allNonPrestige = [
        'firstClick', 'thousandClicks', 'shopper', 'pickMaster', 'restart',
        'tenThousand', 'hundredK', 'booster', 'tenBlocks'
      ];
      const hasAllNonPrestige = allNonPrestige.every(function (id) { return isAchievementEarned(id); });
      const allLocations = LOCATIONS.every(function (l) { return purchasedLocations.indexOf(l.id) !== -1; });
      const allMinersBought = miners.length >= 4 && dollarClickLevel >= 1 && dollarMinerLevel >= 1 && dollarIncomeLevel >= 1;
      const prestigeBought = PRESTIGE_UPGRADES.reduce(function (sum, u) { return sum + (prestigeUpgrades[u.id] || 0); }, 0);
      const maxPrestigeLevels = PRESTIGE_UPGRADES.reduce(function (sum, u) { return sum + u.maxLevel; }, 0);
      const halfPrestige = prestigeBought >= Math.ceil(maxPrestigeLevels * 0.5);
      if (hasAllNonPrestige && allLocations && allMinersBought && halfPrestige && stockBought) {
        grantAchievement('noPrestige');
      }
    }
  } catch (e) {}
}
function showToast(message) {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(function () {
    toast.classList.add('hide');
    setTimeout(function () { toast.remove(); }, 400);
  }, 3500);
}
window.updateAchievementsUI = updateAchievementsUI;
function updateAchievementsUI() {
  if (!achPanel) return;
  setText(achButton, t('achievementsButton'));
  const wasOpen = achPanel.style.display === 'block';
  achPanel.innerHTML = '<div class="panelHeader">' + t('achievementsButton') + '<button class="panelClose" data-close="achievementsPanel">×</button></div>';
  const list = document.createElement('div');
  ACHIEVEMENTS.forEach(function (ach) {
    const earned = isAchievementEarned(ach.id);
    const item = document.createElement('div');
    item.className = 'achItem' + (earned ? ' earned' : '');
    const icon = document.createElement('div');
    icon.className = 'achIcon';
    icon.textContent = earned ? '✅' : '⬜';
    const text = document.createElement('div');
    text.className = 'achText';
    const title = document.createElement('span');
    title.textContent = t(ach.titleKey);
    const desc = document.createElement('span');
    desc.className = 'achDesc';
    desc.textContent = t(ach.descKey);
    text.appendChild(title);
    text.appendChild(desc);
    const status = document.createElement('div');
    status.className = 'achStatus';
    status.textContent = earned ? t('earned') : t('notEarned');
    item.appendChild(icon);
    item.appendChild(text);
    item.appendChild(status);
    list.appendChild(item);
  });
  achPanel.appendChild(list);
  achPanel.style.display = wasOpen ? 'block' : 'none';
  bindCloseButtons();
  initDraggables();
}