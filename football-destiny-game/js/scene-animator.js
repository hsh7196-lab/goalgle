/**
 * 80억 분의 1: 축구 황제 전생기 - 실시간 그래픽 상황 애니메이터 (SVG + CSS Stage)
 * 현재 나이, 상황(일상/훈련/경기/위기/이적/트로피/실패), 배속에 맞춰 생동감 있는 그래픽 애니메이션 렌더링
 */

class SceneAnimator {
  constructor() {
    this.container = null;
    this.currentMood = "baby"; // baby, kid, youth, prime, veteran, crisis, transfer, celebrate, slump
    this.caption = "";
    this.speed = 1;
    this.isPaused = true;
    this.transientMoodTimeout = null;
  }

  init(containerEl) {
    this.container = containerEl;
  }

  setSpeed(speed) {
    this.speed = speed;
    this.isPaused = (speed === 0);
    if (!this.container) return;

    // 배속에 비례한 애니메이션 속도 배율 적용
    const mult = speed === 0 ? 0 : (speed >= 16 ? 0.3 : speed >= 8 ? 0.45 : speed >= 4 ? 0.65 : speed >= 2 ? 0.85 : 1.0);
    this.container.style.setProperty("--anim-duration-mult", mult === 0 ? "9999s" : `${mult}s`);
    this.container.classList.toggle("anim-paused", this.isPaused);
  }

  /**
   * 상태 기반 자동 씬 선택
   */
  updateFromState(state, overrideMood = null, customCaption = null) {
    if (!this.container) return;

    let mood = overrideMood;
    let caption = customCaption;

    if (!mood) {
      if (state.currentEvent && state.hasPendingChoice) {
        if (state.currentEvent.isTransfer) {
          mood = "transfer";
          caption = `✈️ 이적 시장 협상 대기 · 현재 구단: ${state.currentClub}`;
        } else if (state.currentEvent.isCrisis) {
          mood = "crisis";
          caption = `🚨 운명의 위기 발생! (${state.age}세) · 신중한 선택 필요`;
        } else if (state.age >= 17) {
          mood = "prime";
          caption = `🏟️ ${state.currentClub} 빅매치 / 커리어 분기 (${state.age}세)`;
        }
      }
    }

    if (!mood) {
      if (state.age <= 3) {
        mood = "baby";
        caption = caption || `🍼 ${state.legend.birthPlace} 유아기 (${state.age}세 ${state.month % 12}개월)`;
      } else if (state.age <= 10) {
        mood = "kid";
        caption = caption || `⚽ 동네 골목길에서 공을 차며 꿈을 키우는 중 (${state.age}세)`;
      } else if (state.age <= 16) {
        mood = "youth";
        caption = caption || `🏃 ${state.currentClub} 유소년 아카데미 훈련 중 (${state.age}세)`;
      } else if (state.age <= 34) {
        mood = "prime";
        const mvText = state.marketValue > 0 ? ` · 몸값 €${state.marketValue.toFixed(1)}M` : "";
        caption = caption || `🔥 ${state.currentClub} 현역 활약 중${mvText}`;
      } else {
        mood = "veteran";
        caption = caption || `👑 ${state.currentClub} 베테랑 황혼기 (${state.age}세)`;
      }
    }

    this.currentMood = mood;
    this.caption = caption;
    this.render(state);
  }

  /**
   * 일시적 이벤트 연출 (골/성공, 이적, 위기 실패 등) 후 다시 기본 씬으로 자연 복귀
   */
  flashMood(mood, caption, state, durationMs = 1600) {
    if (this.transientMoodTimeout) {
      clearTimeout(this.transientMoodTimeout);
    }
    this.updateFromState(state, mood, caption);
    this.transientMoodTimeout = setTimeout(() => {
      this.transientMoodTimeout = null;
      this.updateFromState(window.gameEngine.getState());
    }, durationMs);
  }

  render(state) {
    if (!this.container) return;

    const mvBadge = state.marketValue > 0
      ? `<span class="scene-mv-pill"><i class="fa-solid fa-coins"></i> €${state.marketValue.toFixed(1)}M</span>`
      : `<span class="scene-mv-pill rookie"><i class="fa-solid fa-seedling"></i> 유망주</span>`;

    const clubPill = `<span class="scene-club-pill"><i class="fa-solid fa-shield-halved"></i> ${state.currentClub}</span>`;

    this.container.className = `scene-stage mood-${this.currentMood} ${this.isPaused ? "anim-paused" : ""}`;
    this.container.innerHTML = `
      <div class="scene-backdrop">${this.getBackdropSvg(this.currentMood)}</div>
      <div class="scene-actors">${this.getActorsSvg(this.currentMood)}</div>
      <div class="scene-hud-top">
        ${clubPill}
        ${mvBadge}
      </div>
      <div class="scene-hud-bottom">
        <span class="scene-caption">${this.caption}</span>
      </div>
    `;
  }

  getBackdropSvg(mood) {
    if (mood === "crisis") {
      return `
        <svg viewBox="0 0 600 160" preserveAspectRatio="none" class="scene-svg-bg">
          <defs>
            <linearGradient id="crisisGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3b0a12"/>
              <stop offset="100%" stop-color="#130812"/>
            </linearGradient>
          </defs>
          <rect width="600" height="160" fill="url(#crisisGrad)"/>
          <path class="ecg-line" d="M0,90 L140,90 L160,55 L175,120 L195,30 L215,130 L230,90 L380,90 L400,60 L415,115 L430,40 L445,120 L460,90 L600,90"
            fill="none" stroke="#ef4444" stroke-width="2.5" stroke-opacity="0.7"/>
          <g class="rain-group">
            <line x1="80" y1="0" x2="65" y2="35" stroke="#fca5a5" stroke-opacity="0.25" stroke-width="1.5"/>
            <line x1="220" y1="15" x2="205" y2="50" stroke="#fca5a5" stroke-opacity="0.25" stroke-width="1.5"/>
            <line x1="360" y1="5" x2="345" y2="40" stroke="#fca5a5" stroke-opacity="0.25" stroke-width="1.5"/>
            <line x1="500" y1="10" x2="485" y2="45" stroke="#fca5a5" stroke-opacity="0.25" stroke-width="1.5"/>
          </g>
        </svg>
      `;
    }

    if (mood === "transfer") {
      return `
        <svg viewBox="0 0 600 160" preserveAspectRatio="none" class="scene-svg-bg">
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0f294a"/>
              <stop offset="100%" stop-color="#1e1b4b"/>
            </linearGradient>
          </defs>
          <rect width="600" height="160" fill="url(#skyGrad)"/>
          <circle cx="80" cy="40" r="1.5" fill="#fff" opacity="0.6"/>
          <circle cx="240" cy="25" r="2" fill="#f59e0b" opacity="0.7"/>
          <circle cx="480" cy="45" r="1.5" fill="#fff" opacity="0.5"/>
          <path d="M40,125 Q300,30 560,115" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6,6" opacity="0.5"/>
          <rect x="0" y="132" width="600" height="28" fill="#0b1322"/>
        </svg>
      `;
    }

    if (mood === "baby") {
      return `
        <svg viewBox="0 0 600 160" preserveAspectRatio="none" class="scene-svg-bg">
          <defs>
            <linearGradient id="babyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#13223b"/>
              <stop offset="100%" stop-color="#1d2d44"/>
            </linearGradient>
          </defs>
          <rect width="600" height="160" fill="url(#babyGrad)"/>
          <circle cx="510" cy="36" r="18" fill="#fde68a" opacity="0.85"/>
          <circle cx="518" cy="32" r="16" fill="#13223b"/>
          <circle cx="120" cy="30" r="1.5" fill="#fef08a" class="twinkle"/>
          <circle cx="280" cy="22" r="2" fill="#fef08a" class="twinkle"/>
          <circle cx="410" cy="42" r="1.5" fill="#fef08a" class="twinkle"/>
          <rect x="0" y="128" width="600" height="32" fill="#0f172a"/>
        </svg>
      `;
    }

    if (mood === "kid") {
      return `
        <svg viewBox="0 0 600 160" preserveAspectRatio="none" class="scene-svg-bg">
          <defs>
            <linearGradient id="kidGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2b1e3e"/>
              <stop offset="70%" stop-color="#432841"/>
              <stop offset="100%" stop-color="#1e1b2e"/>
            </linearGradient>
          </defs>
          <rect width="600" height="160" fill="url(#kidGrad)"/>
          <!-- 골목 집 실루엣 -->
          <rect x="30" y="65" width="75" height="63" fill="#161b29"/>
          <polygon points="25,65 67,42 110,65" fill="#1e2436"/>
          <rect x="48" y="85" width="14" height="16" fill="#f59e0b" opacity="0.5"/>
          <rect x="460" y="55" width="95" height="73" fill="#161b29"/>
          <rect x="490" y="75" width="16" height="18" fill="#f59e0b" opacity="0.4"/>
          <!-- 흙바닥 -->
          <rect x="0" y="126" width="600" height="34" fill="#2a211b"/>
        </svg>
      `;
    }

    // youth, prime, veteran, celebrate, slump -> Stadium!
    const turfColor = mood === "slump" ? "#0e2920" : "#0b4630";
    const turfStripe = mood === "slump" ? "#113226" : "#0e553b";
    return `
      <svg viewBox="0 0 600 160" preserveAspectRatio="none" class="scene-svg-bg">
        <defs>
          <linearGradient id="stadSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${mood === 'veteran' ? '#2c1d11' : '#081224'}"/>
            <stop offset="100%" stop-color="#0d1c33"/>
          </linearGradient>
        </defs>
        <rect width="600" height="160" fill="url(#stadSky)"/>
        <!-- 관중석 실루엣 -->
        <path d="M0,115 L0,70 Q300,52 600,70 L600,115 Z" fill="#111a2e"/>
        <!-- 조명탑 빛줄기 -->
        <polygon points="75,20 15,125 180,125" fill="#ffffff" opacity="0.06" class="spotlight-beam"/>
        <polygon points="525,20 420,125 585,125" fill="#ffffff" opacity="0.06" class="spotlight-beam"/>
        <circle cx="75" cy="22" r="5" fill="#fde68a"/>
        <circle cx="525" cy="22" r="5" fill="#fde68a"/>
        <!-- 잔디 그라운드 -->
        <rect x="0" y="114" width="600" height="46" fill="${turfColor}"/>
        <rect x="60" y="114" width="60" height="46" fill="${turfStripe}"/>
        <rect x="180" y="114" width="60" height="46" fill="${turfStripe}"/>
        <rect x="300" y="114" width="60" height="46" fill="${turfStripe}"/>
        <rect x="420" y="114" width="60" height="46" fill="${turfStripe}"/>
        <line x1="0" y1="114" x2="600" y2="114" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1.5"/>
      </svg>
    `;
  }

  getActorsSvg(mood) {
    if (mood === "baby") {
      return `
        <div class="actor-stage baby-actor">
          <div class="crib-icon"><i class="fa-solid fa-baby-carriage"></i></div>
          <div class="rolling-ball-mini"><i class="fa-solid fa-futbol"></i></div>
        </div>
      `;
    }

    if (mood === "kid") {
      return `
        <div class="actor-stage">
          <div class="runner-kid"><i class="fa-solid fa-child-reaching"></i></div>
          <div class="kicked-ball"><i class="fa-solid fa-futbol"></i></div>
          <div class="wall-target"></div>
        </div>
      `;
    }

    if (mood === "crisis") {
      return `
        <div class="actor-stage crisis-actor">
          <div class="crisis-pulse-ring"></div>
          <div class="crisis-icon"><i class="fa-solid fa-heart-crack"></i></div>
        </div>
      `;
    }

    if (mood === "transfer") {
      return `
        <div class="actor-stage transfer-actor">
          <div class="flying-plane"><i class="fa-solid fa-plane-departure"></i></div>
          <div class="contract-badge"><i class="fa-solid fa-file-signature"></i> TRANSFER OFFER</div>
        </div>
      `;
    }

    if (mood === "celebrate") {
      return `
        <div class="actor-stage celebrate-actor">
          <div class="trophy-rise"><i class="fa-solid fa-trophy"></i></div>
          <div class="goal-banner">GOAL / SUCCESS!</div>
          <div class="ball-net"><i class="fa-solid fa-futbol"></i></div>
        </div>
      `;
    }

    if (mood === "slump") {
      return `
        <div class="actor-stage slump-actor">
          <div class="slump-player"><i class="fa-solid fa-person-falling-burst"></i></div>
          <div class="goalpost-miss"><i class="fa-solid fa-triangle-exclamation"></i></div>
        </div>
      `;
    }

    // youth / prime / veteran: Player dribbling & shooting toward goal net!
    return `
      <div class="actor-stage pitch-actor">
        <div class="pitch-runner"><i class="fa-solid fa-person-running"></i></div>
        <div class="pitch-ball"><i class="fa-solid fa-futbol"></i></div>
        <div class="goal-net-box">
          <svg width="48" height="44" viewBox="0 0 48 44">
            <path d="M4,42 L4,6 L44,6 L44,42" fill="rgba(255,255,255,0.06)" stroke="#f8fafc" stroke-width="2.5"/>
            <line x1="14" y1="6" x2="14" y2="42" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1"/>
            <line x1="24" y1="6" x2="24" y2="42" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1"/>
            <line x1="34" y1="6" x2="34" y2="42" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1"/>
            <line x1="4" y1="18" x2="44" y2="18" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1"/>
            <line x1="4" y1="30" x2="44" y2="30" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1"/>
          </svg>
        </div>
      </div>
    `;
  }
}

window.sceneAnimator = new SceneAnimator();
