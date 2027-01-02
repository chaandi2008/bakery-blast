(function () {
  'use strict';

  const ADMOB_CONFIG = {
    appId: 'ca-app-pub-4548467356930835~6036046720',
    rewardedId: 'ca-app-pub-4548467356930835/5614685373',
    interstitialId: 'ca-app-pub-4548467356930835/6251669145',
    isTesting: false 
  };

  function getPlugin() {
    try {
      return window.Capacitor &&
        window.Capacitor.Plugins &&
        window.Capacitor.Plugins.AdMob
        ? window.Capacitor.Plugins.AdMob
        : null;
    } catch (e) {
      return null;
    }
  }

  let initialized = false;
  async function ensureInit() {
    const AdMob = getPlugin();
    if (!AdMob || initialized) return !!AdMob;
    try {
      await AdMob.initialize({
        initializeForTesting: ADMOB_CONFIG.isTesting
      });
      initialized = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  window.KITCHEN_ADS = {
    async showRewarded() {
      const ok = await ensureInit();
      const AdMob = getPlugin();
      if (!ok || !AdMob || !navigator.onLine) return { rewarded: false };
      try {
        await AdMob.prepareRewardVideoAd({
          adId: ADMOB_CONFIG.rewardedId,
          isTesting: ADMOB_CONFIG.isTesting
        });
        const rewardItem = await AdMob.showRewardVideoAd();
        return { rewarded: !!rewardItem };
      } catch (e) {
        return { rewarded: false };
      }
    },

    async showInterstitial() {
      const ok = await ensureInit();
      const AdMob = getPlugin();
      if (!ok || !AdMob || !navigator.onLine) return false;
      try {
        await AdMob.prepareInterstitial({
          adId: ADMOB_CONFIG.interstitialId,
          isTesting: ADMOB_CONFIG.isTesting
        });
        await AdMob.showInterstitial();
        return true;
      } catch (e) {
        return false;
      }
    }
  };
})();
