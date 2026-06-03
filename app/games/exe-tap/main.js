class MockMonetizationProvider {
  async showRewarded() {
    await new Promise((r) => setTimeout(r, 700));
    return { rewarded: true };
  }

  async showInterstitial() {
    await new Promise((r) => setTimeout(r, 500));
    return { shown: true };
  }

  async purchase(productId) {
    await new Promise((r) => setTimeout(r, 600));
    return { success: true, productId };
  }

  async restorePurchases() {
    return { remove_ads: false };
  }
}

class Analytics {
  constructor() {
    this.endpoint = window.__ANALYTICS_ENDPOINT__ || "";
  }

  track(event, payload = {}) {
    const data = { event, ts: Date.now(), ...payload };
    console.log("[analytics]", data);

    if (!this.endpoint) return;
    fetch(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      keepalive: true,
    }).catch(() => {});
  }
}

const monetizationAdapter = window.monetization || new MockMonetizationProvider();
const analytics = new Analytics();

const RUN_DURATION_SECONDS = 30;
const DAILY_BONUS_COINS = 200;
const REWARDED_COINS = 120;
const DAILY_COOLDOWN_MS = Number(window.__DAILY_COOLDOWN_MS__ || 24 * 60 * 60 * 1000);

const state = {
  score: 0,
  coins: 0,
  bestScore: Number(localStorage.getItem("bestScore") || 0),
  timeLeft: RUN_DURATION_SECONDS,
  running: false,
  removeAds: JSON.parse(localStorage.getItem("removeAds") || "false"),
  x2Until: Number(localStorage.getItem("x2Until") || 0),
  boostLevel: Number(localStorage.getItem("boostLevel") || 1),
  lastDailyClaimAt: Number(localStorage.getItem("lastDailyClaimAt") || 0),
};

const els = {
  score: document.getElementById("score"),
  coins: document.getElementById("coins"),
  bestScore: document.getElementById("bestScore"),
  timeLeft: document.getElementById("timeLeft"),
  timeProgress: document.getElementById("timeProgress"),
  tapBtn: document.getElementById("tapBtn"),
  startBtn: document.getElementById("startBtn"),
  rewardBtn: document.getElementById("rewardBtn"),
  interstitialBtn: document.getElementById("interstitialBtn"),
  dailyBtn: document.getElementById("dailyBtn"),
  message: document.getElementById("message"),
  fxLayer: document.getElementById("fxLayer"),
  shopButtons: [...document.querySelectorAll(".shop button")],
};

let timerId = null;

function getBoostPrice() {
  return 200 + (state.boostLevel - 1) * 75;
}

function canClaimDailyBonus() {
  return Date.now() - state.lastDailyClaimAt >= DAILY_COOLDOWN_MS;
}

function setMessage(text, kind = "info") {
  els.message.textContent = text;
  els.message.dataset.kind = kind;
}

function isX2Active() {
  return Date.now() < state.x2Until;
}

function render() {
  els.score.textContent = String(state.score);
  els.coins.textContent = String(state.coins);
  els.bestScore.textContent = String(state.bestScore);
  els.timeLeft.textContent = String(state.timeLeft);

  if (els.timeProgress) {
    const pct = Math.max(0, Math.min(100, (state.timeLeft / RUN_DURATION_SECONDS) * 100));
    els.timeProgress.style.width = `${pct}%`;
  }

  const boostBtn = els.shopButtons.find((btn) => btn.dataset.item === "x2_boost");
  if (boostBtn) {
    boostBtn.textContent = `Купить x2 буст Lv.${state.boostLevel} (${getBoostPrice()} монет)`;
  }

  if (els.dailyBtn) {
    els.dailyBtn.disabled = !canClaimDailyBonus();
    els.dailyBtn.textContent = canClaimDailyBonus()
      ? `Ежедневный бонус (+${DAILY_BONUS_COINS})`
      : `Ежедневный бонус (доступен через ${Math.ceil((DAILY_COOLDOWN_MS - (Date.now() - state.lastDailyClaimAt)) / 1000)}с)`;
  }
}

function popTapButton() {
  if (!els.tapBtn) return;
  els.tapBtn.classList.remove("tap-pop");
  void els.tapBtn.offsetWidth;
  els.tapBtn.classList.add("tap-pop");
}

function shakeApp() {
  const app = document.querySelector(".app");
  if (!app) return;
  app.classList.remove("screen-shake");
  void app.offsetWidth;
  app.classList.add("screen-shake");
}

function spawnTapFx(text, crit = false) {
  const node = document.createElement("span");
  node.className = `tap-fx${crit ? " crit" : ""}`;
  node.textContent = text;

  const jitterX = (Math.random() - 0.5) * 24;
  const jitterY = (Math.random() - 0.5) * 10;

  const host = els.tapBtn || els.fxLayer || document.body;
  const hostRect = host.getBoundingClientRect();

  node.style.left = `${hostRect.width / 2 + jitterX}px`;
  node.style.top = `${hostRect.height / 2 + jitterY}px`;

  host.appendChild(node);
  node.addEventListener("animationend", () => node.remove(), { once: true });
}

function tap() {
  if (!state.running) return;

  const crit = Math.random() < 0.1;
  const base = crit ? 3 : 1;
  const mult = isX2Active() ? 2 : 1;
  const gain = base * mult;

  state.score += gain;
  state.coins += gain;

  popTapButton();
  spawnTapFx(crit ? `+${gain} CRIT!` : `+${gain}`, crit);
  if (crit) shakeApp();

  setMessage(crit ? `КРИТ! +${gain}` : `+${gain}`, crit ? "crit" : "gain");
  render();
}

function endRun() {
  state.running = false;
  clearInterval(timerId);
  timerId = null;

  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    localStorage.setItem("bestScore", String(state.bestScore));
  }

  analytics.track("run_end", {
    score: state.score,
    bestScore: state.bestScore,
    coins: state.coins,
  });

  if (!state.removeAds) {
    monetizationAdapter.showInterstitial().catch(() => {});
  }

  setMessage(`Ран завершен. Счёт: ${state.score}`, "info");
  render();
}

function startRun() {
  if (state.running) return;

  state.running = true;
  state.score = 0;
  state.timeLeft = RUN_DURATION_SECONDS;

  analytics.track("run_start", { coins: state.coins, boostLevel: state.boostLevel });
  setMessage("Поехали!", "info");
  render();

  timerId = setInterval(() => {
    state.timeLeft -= 1;
    render();
    if (state.timeLeft <= 0) endRun();
  }, 1000);
}

async function claimRewarded() {
  const result = await monetizationAdapter.showRewarded();
  if (result.rewarded) {
    state.coins += REWARDED_COINS;
    analytics.track("ad_rewarded_shown", { rewardCoins: REWARDED_COINS });
    setMessage(`Награда получена: +${REWARDED_COINS} монет`, "gain");
    render();
  }
}

function claimDailyBonus() {
  if (!canClaimDailyBonus()) {
    setMessage("Ежедневный бонус пока недоступен", "warn");
    return;
  }

  state.coins += DAILY_BONUS_COINS;
  state.lastDailyClaimAt = Date.now();
  localStorage.setItem("lastDailyClaimAt", String(state.lastDailyClaimAt));

  analytics.track("daily_bonus_claimed", { rewardCoins: DAILY_BONUS_COINS });
  setMessage(`Ежедневный бонус: +${DAILY_BONUS_COINS} монет`, "gain");
  render();
}

async function handleShop(item) {
  if (item === "x2_boost") {
    const price = getBoostPrice();

    if (state.coins < price) {
      setMessage("Недостаточно монет", "warn");
      return;
    }

    state.coins -= price;
    state.x2Until = Date.now() + 10 * 60 * 1000;
    state.boostLevel += 1;

    localStorage.setItem("x2Until", String(state.x2Until));
    localStorage.setItem("boostLevel", String(state.boostLevel));

    analytics.track("soft_purchase", { item, price, boostLevel: state.boostLevel });
    setMessage("x2 активирован на 10 минут", "gain");
    render();
    return;
  }

  const purchased = await monetizationAdapter.purchase(item);
  if (!purchased.success) {
    setMessage("Покупка не удалась", "warn");
    return;
  }

  analytics.track("purchase_success", { item });

  if (item === "remove_ads") {
    state.removeAds = true;
    localStorage.setItem("removeAds", "true");
    setMessage("Реклама отключена", "gain");
  }

  if (item === "coin_pack_500") {
    state.coins += 500;
    setMessage("Получено +500 монет", "gain");
  }

  render();
}

function init() {
  analytics.track("session_start", { bestScore: state.bestScore, coins: state.coins });

  els.tapBtn.addEventListener("click", tap);
  els.startBtn.addEventListener("click", startRun);
  els.rewardBtn.addEventListener("click", () =>
    claimRewarded().catch(() => setMessage("Rewarded не доступен", "warn"))
  );
  els.interstitialBtn.addEventListener("click", () => {
    monetizationAdapter
      .showInterstitial()
      .then(() => setMessage("Interstitial показан", "info"))
      .catch(() => setMessage("Interstitial не доступен", "warn"));
  });

  if (els.dailyBtn) {
    els.dailyBtn.addEventListener("click", claimDailyBonus);
  }

  els.shopButtons.forEach((btn) =>
    btn.addEventListener("click", () => handleShop(btn.dataset.item).catch(() => setMessage("Ошибка покупки", "warn")))
  );

  render();
}

init();