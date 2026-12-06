// CYBERNE'X 3D - Preconfigured Monetization & Release SDK
// Safe mock/test mode is enabled by default for live preview.
// Wire showRewardedAd / showInterstitial / toggleProPack to Stripe, itch.io, Poki, or AdMob SDKs for production.
const MonetizationConfig = {
        testMode: true,
        proPackPrice: '$2.99',
        sponsorText: "POWERED BY AVANT-GARDE // CYBERNE'X STUDIO RELEASE",
        interstitialCooldownMs: 45000
      };

      const MonetizationSDK = {
        adFree: localStorage.getItem('cyberne_x_pro_pack') === '1',
        bestScore: parseInt(localStorage.getItem('cyberne_x_best') || '0', 10) || 0,
        score: 0,
        scoreMultiplier: 1,
        lastInterstitialAt: 0,
        updateScoreUI() {
          if (this.score > this.bestScore) {
            this.bestScore = this.score;
            localStorage.setItem('cyberne_x_best', String(this.bestScore));
          }
          const ms = document.getElementById('menu-score');
          const mb = document.getElementById('menu-best');
          if (ms) ms.textContent = String(this.score);
          if (mb) mb.textContent = String(this.bestScore);
        },
        addScore(pts) {
          this.score += Math.round(pts * this.scoreMultiplier);
          this.updateScoreUI();
        },
        showToast(msg, ms = 2400) {
          const t = document.getElementById('ad-sim-toast');
          if (!t) return;
          t.textContent = msg;
          t.style.display = 'block';
          clearTimeout(this._toastTimer);
          this._toastTimer = setTimeout(() => { t.style.display = 'none'; }, ms);
        },
        showRewardedAd(onReward) {
          if (this.adFree) {
            this.showToast('PRO PACK ACTIVE: INSTANT REVIVE & 2X SCORE!');
            onReward();
            return;
          }
          this.showToast('SPONSORED BRIEFING (MOCK AD) — REWARDING IN 2s...', 2200);
          setTimeout(() => {
            this.showToast('REWARD GRANTED: FULL ARMOR + 2X SCORE!');
            onReward();
          }, 2000);
        },
        showInterstitial(onDone) {
          const now = Date.now();
          if (this.adFree || (now - this.lastInterstitialAt < MonetizationConfig.interstitialCooldownMs)) {
            if (onDone) onDone();
            return;
          }
          this.lastInterstitialAt = now;
          this.showToast('INTERSTITIAL AD SLOT (MOCK MODE) — CONTINUING...', 1500);
          setTimeout(() => { if (onDone) onDone(); }, 900);
        },
        toggleProPack() {
          this.adFree = !this.adFree;
          localStorage.setItem('cyberne_x_pro_pack', this.adFree ? '1' : '0');
          const btn = document.getElementById('btn-pro-pack');
          if (btn) btn.textContent = this.adFree ? 'PRO PACK: ACTIVE' : `PRO PACK (${MonetizationConfig.proPackPrice})`;
          this.showToast(this.adFree ? 'PRO PACK UNLOCKED: ADS REMOVED + BONUS GEAR!' : 'STANDARD AD-SUPPORTED MODE');
          return this.adFree;
        }
      };
window.MonetizationConfig = MonetizationConfig;
window.MonetizationSDK = MonetizationSDK;
