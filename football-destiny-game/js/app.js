/**
 * 80억 분의 1: 축구 황제 전생기 - 메인 UI 애플리케이션 컨트롤러
 * 49인 레전드 로스터 필터링, 실시간 그래픽 씬 연동, 선택 즉시 시간 자동 재개, 몸값/이적 UI
 */

document.addEventListener("DOMContentLoaded", () => {
  // 뷰 및 로스터 요소
  const introView = document.getElementById("intro-view");
  const gameView = document.getElementById("game-view");
  const hofView = document.getElementById("hof-view");

  const legendGrid = document.getElementById("legend-grid");
  const eraTabs = document.querySelectorAll(".era-tab");
  const legendSearchInput = document.getElementById("legend-search-input");
  const selectedLegendLabel = document.getElementById("selected-legend-label");
  const playerNameInput = document.getElementById("player-name-input");
  const btnStartGame = document.getElementById("btn-start-game");
  const btnRandomDestiny = document.getElementById("btn-random-destiny");
  const btnSoundToggle = document.getElementById("btn-sound-toggle");

  // 시간 및 씬 요소
  const dateDisplay = document.getElementById("date-display");
  const ageDetailDisplay = document.getElementById("age-detail-display");
  const timeStatusNotice = document.getElementById("time-status-notice");
  const speedButtons = document.querySelectorAll(".btn-speed");
  const sceneStage = document.getElementById("scene-stage");

  // 출생증 & 몸값 요소
  const passportName = document.getElementById("passport-name");
  const passportBirthDate = document.getElementById("passport-birthdate");
  const passportBirthPlace = document.getElementById("passport-birthplace");
  const passportClass = document.getElementById("passport-class");
  const passportParents = document.getElementById("passport-parents");
  const passportEnvDesc = document.getElementById("passport-env-desc");
  const passportTrait = document.getElementById("passport-trait");

  const mvAmount = document.getElementById("mv-amount");
  const mvTrendBadge = document.getElementById("mv-trend-badge");
  const mvPeak = document.getElementById("mv-peak");
  const miniMatches = document.getElementById("mini-matches");
  const miniGoals = document.getElementById("mini-goals");
  const miniAssists = document.getElementById("mini-assists");
  const miniBallon = document.getElementById("mini-ballon");
  const clubHistoryList = document.getElementById("club-history-list");

  // 스탯 바
  const statBars = {
    physical: { val: document.getElementById("stat-physical-val"), fill: document.getElementById("stat-physical-fill") },
    vision: { val: document.getElementById("stat-vision-val"), fill: document.getElementById("stat-vision-fill") },
    technique: { val: document.getElementById("stat-technique-val"), fill: document.getElementById("stat-technique-fill") },
    mentality: { val: document.getElementById("stat-mentality-val"), fill: document.getElementById("stat-mentality-fill") },
    durability: { val: document.getElementById("stat-durability-val"), fill: document.getElementById("stat-durability-fill") },
    reputation: { val: document.getElementById("stat-reputation-val"), fill: document.getElementById("stat-reputation-fill") }
  };

  const trophyCabinet = document.getElementById("trophy-cabinet");
  const ageDisplay = document.getElementById("age-display");
  const yearDisplay = document.getElementById("year-display");
  const currentClubDisplay = document.getElementById("current-club-display");

  // 이벤트 카드
  const activeEventCard = document.getElementById("active-event-card");
  const eventTypeBadge = document.getElementById("event-type-badge");
  const eventTitle = document.getElementById("event-title");
  const eventContext = document.getElementById("event-context");
  const eventHistoryFact = document.getElementById("event-history-fact");
  const choicesContainer = document.getElementById("choices-container");
  const decisionResultBox = document.getElementById("decision-result-box");

  // 타임라인
  const timelineFeed = document.getElementById("timeline-feed");

  // 명예의 전당
  const hofRank = document.getElementById("hof-rank");
  const hofTitle = document.getElementById("hof-title");
  const hofDesc = document.getElementById("hof-desc");
  const hofCareerJourney = document.getElementById("hof-career-journey");
  const comparisonTable = document.getElementById("comparison-table");
  const btnRestart = document.getElementById("btn-restart");
  const btnShare = document.getElementById("btn-share");

  let selectedLegendId = "messi";
  let currentFilterEra = "all";
  let currentSearchQuery = "";

  // 타이머 상태
  let timerInterval = null;
  let currentSpeed = 0;
  let lastActiveSpeed = 2; // 선택 완료 시 자동으로 흐를 기본 속도 (2x)
  let isProcessingChoice = false;

  const speedIntervalMap = {
    0: 0,
    1: 600,
    2: 300,
    4: 150,
    8: 75,
    16: 35
  };

  // ========================================================
  // 1. 49인 레전드 로스터 동적 렌더링 & 필터/검색
  // ========================================================
  function renderLegendRoster() {
    const allLegends = Object.values(window.LEGENDS_DATA || {});
    const query = currentSearchQuery.trim().toLowerCase();

    const filtered = allLegends.filter(l => {
      const matchEra = currentFilterEra === "all" || l.era === currentFilterEra;
      if (!matchEra) return false;
      if (!query) return true;
      return (
        l.name.toLowerCase().includes(query) ||
        l.englishName.toLowerCase().includes(query) ||
        l.nationality.toLowerCase().includes(query) ||
        (l.peakClub || "").toLowerCase().includes(query) ||
        (l.debutClub || "").toLowerCase().includes(query)
      );
    });

    legendGrid.innerHTML = "";
    if (filtered.length === 0) {
      legendGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; color:#94a3b8;">검색 조건에 맞는 레전드가 없습니다.</div>`;
      return;
    }

    filtered.forEach(l => {
      const card = document.createElement("article");
      card.className = `legend-card ${l.id === selectedLegendId ? "selected" : ""}`;
      card.setAttribute("data-legend-id", l.id);

      const ballonCount = l.realStats?.ballonDor || 0;
      const ballonHtml = ballonCount > 0
        ? `<span class="ballon-count-pill"><i class="fa-solid fa-trophy"></i> 발롱도르 ${ballonCount}회</span>`
        : `<span class="badge-tag" style="color:#60a5fa; border-color:rgba(59,130,246,0.35);">특별 전설</span>`;

      card.innerHTML = `
        <div class="card-top">
          <div class="card-avatar">
            <i class="${l.initialTrait?.icon || 'fa-solid fa-futbol'}"></i>
          </div>
          <div class="card-name-group">
            <h3>${l.name}</h3>
            <span>${l.nationality} · ${l.birthYear}년생 · ${l.position || "레전드"}</span>
          </div>
        </div>
        <div class="card-badge-row">
          ${ballonHtml}
          <span class="badge-tag">${l.debutClub || l.birthPlace}</span>
          <span class="badge-tag highlight">${l.socialClass.split("(")[0].trim()}</span>
        </div>
        <p class="card-desc">${l.environmentDesc}</p>
        <div class="card-initial-stats">
          <div class="mini-stat">
            <span class="mini-stat-label">테크닉</span>
            <span class="mini-stat-val">${l.initialStats.technique}</span>
          </div>
          <div class="mini-stat">
            <span class="mini-stat-label">시야</span>
            <span class="mini-stat-val">${l.initialStats.vision}</span>
          </div>
          <div class="mini-stat">
            <span class="mini-stat-label">피지컬</span>
            <span class="mini-stat-val">${l.initialStats.physical}</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        window.soundEngine.playClick();
        selectLegend(l.id);
      });

      legendGrid.appendChild(card);
    });
  }

  function selectLegend(legendId) {
    selectedLegendId = legendId;
    const legend = window.LEGENDS_DATA[legendId];
    if (!legend) return;

    document.querySelectorAll(".legend-card").forEach(c => {
      c.classList.toggle("selected", c.getAttribute("data-legend-id") === legendId);
    });

    const bCount = legend.realStats?.ballonDor || 0;
    const bStr = bCount > 0 ? `발롱도르 ${bCount}회` : "특별 레전드";
    selectedLegendLabel.textContent = `${legend.name} (${legend.birthYear} · ${legend.nationality} · ${bStr})`;

    if (!playerNameInput.value || playerNameInput.getAttribute("data-auto") === "true") {
      playerNameInput.value = legend.name;
      playerNameInput.setAttribute("data-auto", "true");
    }
  }

  // 시대 탭 필터링
  eraTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      window.soundEngine.playClick();
      eraTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentFilterEra = tab.getAttribute("data-era");
      renderLegendRoster();
    });
  });

  legendSearchInput.addEventListener("input", (e) => {
    currentSearchQuery = e.target.value;
    renderLegendRoster();
  });

  playerNameInput.addEventListener("input", () => {
    playerNameInput.removeAttribute("data-auto");
  });

  // 80억 분의 1 전체 로스터 무작위 추첨
  btnRandomDestiny.addEventListener("click", () => {
    window.soundEngine.playRoll();
    const ids = Object.keys(window.LEGENDS_DATA);
    let counter = 0;
    const interval = setInterval(() => {
      const randId = ids[Math.floor(Math.random() * ids.length)];
      selectLegend(randId);
      counter++;
      if (counter > 10) {
        clearInterval(interval);
        const finalId = ids[Math.floor(Math.random() * ids.length)];
        currentFilterEra = "all";
        currentSearchQuery = "";
        legendSearchInput.value = "";
        eraTabs.forEach(t => t.classList.toggle("active", t.getAttribute("data-era") === "all"));
        selectedLegendId = finalId;
        renderLegendRoster();
        selectLegend(finalId);
        window.soundEngine.playSuccess();
      }
    }, 65);
  });

  // 사운드 토글
  btnSoundToggle.addEventListener("click", () => {
    const isMuted = window.soundEngine.toggleMute();
    btnSoundToggle.innerHTML = isMuted
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
    btnSoundToggle.style.color = isMuted ? "#94a3b8" : "var(--gold-accent)";
  });

  // 초기 로스터 렌더
  renderLegendRoster();
  selectLegend("messi");

  // ========================================================
  // 2. 게임 시작 버튼 클릭 (0세 탄생)
  // ========================================================
  btnStartGame.addEventListener("click", () => {
    window.soundEngine.playSuccess();
    window.soundEngine.playWhistle();

    const name = playerNameInput.value.trim();
    const state = window.gameEngine.startNewGame(selectedLegendId, name);

    introView.style.display = "none";
    hofView.style.display = "none";
    gameView.style.display = "grid";

    window.sceneAnimator.init(sceneStage);
    lastActiveSpeed = 2; // 기본 자동 재생 속도 2x

    renderPassport();
    renderStats();
    updateDateDisplay();
    renderInitialTimeline();
    decisionResultBox.style.display = "none";
    renderCurrentEvent();

    // 0세 첫 선택지가 있으므로 정지 상태에서 선택 대기 -> 고르자마자 자동 흐름 시작!
    setSpeed(0, true);
    window.sceneAnimator.updateFromState(state);

    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ========================================================
  // 3. 시간 및 배속 컨트롤러 로직 (선택 시 즉시 자동 재생)
  // ========================================================
  speedButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const speed = parseInt(btn.getAttribute("data-speed"), 10);
      window.soundEngine.playClick();

      // 선택지 대기 중일 때는 재생 불가 (선택을 완료해야 흐르기 시작)
      if (window.gameEngine.hasPendingChoice && speed > 0) {
        activeEventCard.scrollIntoView({ behavior: "smooth", block: "center" });
        activeEventCard.style.transform = "scale(1.015)";
        setTimeout(() => activeEventCard.style.transform = "scale(1)", 180);
        return;
      }

      setSpeed(speed);
    });
  });

  function setSpeed(speed, isWaitingChoice = false) {
    currentSpeed = speed;
    if (speed > 0) {
      lastActiveSpeed = speed;
    }

    window.sceneAnimator.setSpeed(speed);

    speedButtons.forEach(btn => {
      const btnSpeed = parseInt(btn.getAttribute("data-speed"), 10);
      btn.classList.toggle("active", btnSpeed === speed);
    });

    if (speed === 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      if (isWaitingChoice || window.gameEngine.hasPendingChoice) {
        timeStatusNotice.className = "time-pause-notice";
        timeStatusNotice.innerHTML = '<i class="fa-solid fa-pause"></i> 선택 대기 (선택 시 자동 재개)';
      } else {
        timeStatusNotice.className = "time-pause-notice";
        timeStatusNotice.innerHTML = '<i class="fa-solid fa-pause"></i> 일시정지됨';
      }
    } else {
      timeStatusNotice.className = "time-running-notice";
      timeStatusNotice.innerHTML = `<i class="fa-solid fa-play"></i> ${speed}배속 자동 진행 중`;

      clearInterval(timerInterval);
      const intervalMs = speedIntervalMap[speed] || 300;
      timerInterval = setInterval(handleTimeTick, intervalMs);
    }
  }

  function handleTimeTick() {
    if (window.gameEngine.hasPendingChoice) {
      setSpeed(0, true);
      return;
    }

    const result = window.gameEngine.tickTime();

    if (result.status === "WAITING_CHOICE") {
      setSpeed(0, true);
      return;
    }

    if (result.status === "GAME_OVER") {
      setSpeed(0);
      showHallOfFame();
      return;
    }

    const state = window.gameEngine.getState();
    updateDateDisplay();
    renderStats();

    // 선택지가 나온 순간 -> 즉시 멈춤!
    if (result.status === "CHOICE_EVENT") {
      setSpeed(0, true);
      decisionResultBox.style.display = "none";
      renderCurrentEvent();
      window.sceneAnimator.updateFromState(state);

      if (result.event.isCrisis) {
        window.soundEngine.startHeartbeat();
      } else {
        window.soundEngine.playWhistle();
      }

      activeEventCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    // 일상 루틴
    if (result.status === "ROUTINE") {
      prependRoutineLogToFeed(result.routine);
      if (!window.sceneAnimator.transientMoodTimeout) {
        window.sceneAnimator.updateFromState(state);
      }
    }
  }

  function updateDateDisplay() {
    const state = window.gameEngine.getState();
    dateDisplay.textContent = state.dateStr;
    const months = state.month % 12;
    ageDetailDisplay.textContent = `(${state.age}세 ${months}개월)`;

    ageDisplay.textContent = `${state.age}세`;
    yearDisplay.textContent = `${state.year}년`;
    currentClubDisplay.innerHTML = `<i class="fa-solid fa-shield-halved"></i> ${state.currentClub}`;
  }

  // ========================================================
  // 4. 인게임 렌더링 (출생증, 몸값, 능력치, 이벤트)
  // ========================================================
  function renderPassport() {
    const state = window.gameEngine.getState();
    const legend = state.legend;

    passportName.textContent = state.playerName;
    passportBirthDate.textContent = legend.birthDate;
    passportBirthPlace.textContent = legend.birthPlace;
    passportClass.textContent = legend.socialClass;
    passportParents.textContent = legend.parents;
    passportEnvDesc.textContent = legend.environmentDesc;

    if (state.traits.length > 0) {
      passportTrait.innerHTML = `<i class="${state.traits[0].icon}"></i> ${state.traits[0].name}`;
    }
  }

  function renderStats() {
    const state = window.gameEngine.getState();
    const stats = state.stats;

    for (const [key, val] of Object.entries(stats)) {
      if (statBars[key]) {
        statBars[key].val.textContent = val;
        statBars[key].fill.style.width = `${Math.min(100, Math.max(5, val))}%`;
      }
    }

    // 몸값(Market Value) 카드 업데이트
    if (state.age < 15 || state.marketValue <= 0) {
      mvAmount.textContent = "유망주 (미산정)";
      mvAmount.style.fontSize = "1.25rem";
      mvTrendBadge.className = "mv-trend neutral";
      mvTrendBadge.textContent = "15세 개방";
    } else {
      mvAmount.textContent = `€${state.marketValue.toFixed(1)}M`;
      mvAmount.style.fontSize = "1.75rem";

      if (state.marketValueDelta > 0) {
        mvTrendBadge.className = "mv-trend up";
        mvTrendBadge.innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> +€${state.marketValueDelta.toFixed(1)}M`;
      } else if (state.marketValueDelta < 0) {
        mvTrendBadge.className = "mv-trend down";
        mvTrendBadge.innerHTML = `<i class="fa-solid fa-arrow-trend-down"></i> €${state.marketValueDelta.toFixed(1)}M`;
      } else {
        mvTrendBadge.className = "mv-trend neutral";
        mvTrendBadge.textContent = "보합";
      }
    }

    mvPeak.textContent = `최고: €${state.peakMarketValue.toFixed(1)}M`;
    miniMatches.textContent = state.career.matches;
    miniGoals.textContent = state.career.goals;
    miniAssists.textContent = state.career.assists;
    miniBallon.textContent = state.career.ballonDor;

    // 구단 이력 칩
    clubHistoryList.innerHTML = "";
    state.clubHistory.forEach(h => {
      const chip = document.createElement("span");
      chip.className = "club-history-chip";
      chip.textContent = `${h.year} ${h.club}`;
      clubHistoryList.appendChild(chip);
    });

    // 트로피 진열대
    trophyCabinet.innerHTML = "";
    if (state.career.trophies.length === 0) {
      trophyCabinet.innerHTML = '<span style="font-size: 0.75rem; color: #64748b;">아직 획득한 트로피가 없습니다.</span>';
    } else {
      state.career.trophies.forEach(t => {
        const badge = document.createElement("div");
        badge.className = "trophy-badge";
        badge.innerHTML = `<i class="fa-solid fa-trophy"></i> ${t}`;
        trophyCabinet.appendChild(badge);
      });
    }
  }

  function renderCurrentEvent() {
    const event = window.gameEngine.currentEvent;

    if (!event) {
      activeEventCard.style.display = "none";
      return;
    }

    activeEventCard.style.display = "block";
    activeEventCard.classList.remove("crisis-card", "transfer-card");

    if (event.isTransfer) {
      activeEventCard.classList.add("transfer-card");
      eventTypeBadge.className = "event-type-badge badge-transfer";
      eventTypeBadge.textContent = "이적 시장 (TRANSFER MARKET)";
    } else if (event.isCrisis) {
      activeEventCard.classList.add("crisis-card");
      eventTypeBadge.className = "event-type-badge badge-crisis";
      eventTypeBadge.textContent = "운명의 위기 (CRISIS)";
    } else if (event.isMilestone) {
      eventTypeBadge.className = "event-type-badge badge-milestone";
      eventTypeBadge.textContent = "역사적 분기점 (MILESTONE)";
    } else {
      eventTypeBadge.className = "event-type-badge badge-normal";
      eventTypeBadge.textContent = "성장 기록 (PROGRESS)";
    }

    eventTitle.textContent = event.title;
    eventContext.innerHTML = event.context.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--gold-accent)">$1</strong>');

    if (event.historicalFact) {
      eventHistoryFact.style.display = "block";
      eventHistoryFact.innerHTML = `<strong><i class="fa-solid fa-book-bookmark"></i> 실제 역사적 사실:</strong> ${event.historicalFact}`;
    } else {
      eventHistoryFact.style.display = "none";
    }

    // 선택지 버튼 + 실시간 보정 확률 표시
    choicesContainer.innerHTML = "";
    const statLabels = { physical: "피지컬", vision: "시야", technique: "테크닉", mentality: "멘탈", durability: "내구성", reputation: "명성" };

    event.choices.forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";

      let metaHtml = "";
      if (choice.reqStat) {
        const reqStrings = Object.entries(choice.reqStat)
          .map(([k, v]) => `${statLabels[k] || k} ${v}+`)
          .join(", ");
        metaHtml += `<span class="req-badge">[요구: ${reqStrings}]</span>`;
      }

      const realRate = window.gameEngine.getChoiceEffectiveRate(choice);
      const rateColor = realRate >= 70 ? "#86efac" : (realRate >= 50 ? "#fde047" : "#fca5a5");
      metaHtml += `<span class="rate-badge" style="color:${rateColor};">성공 확률 ${realRate}%</span>`;

      btn.innerHTML = `
        <div class="choice-text">${choice.text}</div>
        <div class="choice-meta-row">${metaHtml}</div>
      `;

      btn.addEventListener("click", () => handleChoiceSelection(idx));
      choicesContainer.appendChild(btn);
    });
  }

  // ★ 선택지 클릭 시 판정 후 즉시 시간 자동 재개!
  function handleChoiceSelection(choiceIndex) {
    if (isProcessingChoice) return;
    isProcessingChoice = true;

    window.soundEngine.stopHeartbeat();
    window.soundEngine.playRoll();

    const allChoiceBtns = choicesContainer.querySelectorAll(".choice-btn");
    allChoiceBtns.forEach(b => b.style.pointerEvents = "none");

    const result = window.gameEngine.makeChoice(choiceIndex);
    const state = window.gameEngine.getState();

    if (result.isSuccess) {
      window.soundEngine.playSuccess();
      if (result.critical) {
        triggerConfetti();
      }
    } else {
      window.soundEngine.playFail();
    }

    // 그래픽 씬 일시 반응 연출
    if (result.transferredTo) {
      window.sceneAnimator.flashMood("transfer", `✈️ ${result.transferredTo} 이적 완료! (몸값 €${result.marketValue.toFixed(1)}M)`, state, 1800);
    } else if (result.isSuccess) {
      window.sceneAnimator.flashMood("celebrate", `✨ 선택 성공! 능력치 및 위상이 상승했습니다`, state, 1400);
    } else {
      window.sceneAnimator.flashMood("slump", `🌧️ 시련 발생 · 아쉬운 결과를 맞았습니다`, state, 1400);
    }

    // 직전 선택 결과 배너 표시 (시간은 계속 흐름!)
    decisionResultBox.style.display = "block";
    decisionResultBox.className = `decision-result-box ${result.isSuccess ? "success" : "fail"}`;

    const resHeader = decisionResultBox.querySelector(".result-header");
    const resBody = decisionResultBox.querySelector(".result-body");
    const resPills = decisionResultBox.querySelector(".stat-pills-row");

    resHeader.className = `result-header ${result.isSuccess ? "success" : "fail"}`;
    resHeader.innerHTML = result.critical
      ? `<i class="fa-solid fa-crown"></i> 대성공! (성공확률 ${result.effectiveRate}% 돌파)`
      : (result.isSuccess
        ? `<i class="fa-solid fa-circle-check"></i> 선택 성공 (${result.effectiveRate}%)`
        : `<i class="fa-solid fa-circle-xmark"></i> 시련과 역경 (${result.effectiveRate}% 실패)`);

    resBody.textContent = result.outcomeText;

    resPills.innerHTML = "";
    const statLabels = { physical: "피지컬", vision: "시야", technique: "테크닉", mentality: "멘탈", durability: "내구성", reputation: "명성" };
    for (const [key, delta] of Object.entries(result.statChanges)) {
      const pill = document.createElement("span");
      pill.className = delta > 0 ? "stat-gain-pill" : "stat-loss-pill";
      pill.textContent = `${delta > 0 ? "+" : ""}${delta} ${statLabels[key] || key}`;
      resPills.appendChild(pill);
    }

    if (state.age >= 15 && result.marketValueDelta !== 0) {
      const mvPill = document.createElement("span");
      mvPill.className = result.marketValueDelta > 0 ? "stat-gain-pill" : "stat-loss-pill";
      mvPill.textContent = `몸값 ${result.marketValueDelta > 0 ? "+" : ""}€${result.marketValueDelta.toFixed(1)}M`;
      resPills.appendChild(mvPill);
    }

    // UI 갱신 & 중요 로그 추가
    renderStats();
    updateDateDisplay();
    prependImportantLogToFeed(result.logEntry);

    // 선택지 카드 숨기고 ★ 즉시 시간 자동 흐름 재개!
    activeEventCard.style.display = "none";
    isProcessingChoice = false;
    setSpeed(lastActiveSpeed > 0 ? lastActiveSpeed : 2);
  }

  // ========================================================
  // 5. 타임라인 로그 렌더링
  // ========================================================
  function renderInitialTimeline() {
    timelineFeed.innerHTML = "";
  }

  function prependRoutineLogToFeed(routine) {
    const el = document.createElement("div");
    el.className = "timeline-item routine-log";
    el.innerHTML = `
      <span class="routine-date">[${routine.dateStr}]</span>
      <span class="routine-text">${routine.text}</span>
    `;
    timelineFeed.insertBefore(el, timelineFeed.firstChild);

    if (timelineFeed.children.length > 80) {
      timelineFeed.removeChild(timelineFeed.lastChild);
    }
  }

  function prependImportantLogToFeed(log) {
    const el = document.createElement("div");
    const kind = log.isTransfer ? "transfer" : (log.isCrisis ? "crisis" : "milestone");
    el.className = `timeline-item important-log ${kind}`;

    const statLabels = { physical: "피지컬", vision: "시야", technique: "테크닉", mentality: "멘탈", durability: "내구성", reputation: "명성" };
    let pillsHtml = "";
    for (const [key, delta] of Object.entries(log.statChanges || {})) {
      const cls = delta > 0 ? "stat-gain-pill" : "stat-loss-pill";
      pillsHtml += `<span class="${cls}">${delta > 0 ? "+" : ""}${delta} ${statLabels[key] || key}</span>`;
    }
    if (log.age >= 15 && log.marketValue > 0) {
      pillsHtml += `<span class="stat-gain-pill" style="background:rgba(59,130,246,0.2); color:#93c5fd;">몸값 €${log.marketValue.toFixed(1)}M</span>`;
    }

    const badgeLabel = log.isTransfer
      ? '<i class="fa-solid fa-plane-departure"></i> [구단 이적/시장]'
      : (log.isCrisis ? '<i class="fa-solid fa-triangle-exclamation"></i> [치명적 위기]' : '<i class="fa-solid fa-crown"></i> [운명의 기로]');

    el.innerHTML = `
      <div class="important-header-row">
        <span class="important-badge ${kind}">${badgeLabel} (${log.age}세)</span>
        <span class="important-date">${log.dateStr}</span>
      </div>
      <div class="important-title">${log.title}</div>
      <div class="important-choice"><i class="fa-solid fa-check"></i> 선택: ${log.choiceText} (성공률 ${log.effectiveRate}%)</div>
      <div class="important-outcome ${log.isSuccess ? "success" : "fail"}">${log.outcomeText}</div>
      ${pillsHtml ? `<div class="stat-pills-row" style="margin-top:4px;">${pillsHtml}</div>` : ""}
    `;

    timelineFeed.insertBefore(el, timelineFeed.firstChild);
  }

  // ========================================================
  // 6. 명예의 전당 & 역사 초월 최종 결산
  // ========================================================
  function showHallOfFame() {
    window.soundEngine.stopHeartbeat();
    window.soundEngine.playCrowdCheer();
    triggerConfetti();

    gameView.style.display = "none";
    hofView.style.display = "block";

    const verdict = window.gameEngine.calculateFinalVerdict();
    const legend = window.gameEngine.legend;
    const player = verdict.comparison.player;
    const real = verdict.comparison.real;

    hofRank.textContent = verdict.rank;
    hofTitle.textContent = verdict.title;
    hofDesc.textContent = `${verdict.desc} (전성기 최고 몸값: €${verdict.peakMarketValue.toFixed(1)}M)`;

    // 커리어 구단 여정 표시
    hofCareerJourney.innerHTML = "";
    if (verdict.clubHistory.length > 0) {
      verdict.clubHistory.forEach((c, idx) => {
        const pill = document.createElement("span");
        pill.className = "journey-pill";
        pill.textContent = `${c.year} ${c.club}`;
        hofCareerJourney.appendChild(pill);
        if (idx < verdict.clubHistory.length - 1) {
          const arrow = document.createElement("span");
          arrow.className = "journey-arrow";
          arrow.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
          hofCareerJourney.appendChild(arrow);
        }
      });
    }

    const metrics = [
      { key: "matches", label: "총 출전 경기 수", unit: "경기" },
      { key: "goals", label: "통산 득점", unit: "골" },
      { key: "assists", label: "통산 도움", unit: "도움" },
      { key: "ballonDor", label: "발롱도르 수상", unit: "회" },
      { key: "championsLeague", label: "챔피언스리그 우승", unit: "회" },
      { key: "worldCup", label: "월드컵 우승", unit: "회" },
      { key: "leagueTitles", label: "정규 리그 우승", unit: "회" }
    ];

    comparisonTable.innerHTML = `
      <div class="comparison-header">
        <div class="player-col">${window.gameEngine.playerName}</div>
        <div class="metric-col">기록 항목</div>
        <div class="legend-col">${legend.name} (실제 역사)</div>
      </div>
    `;

    metrics.forEach(m => {
      const pVal = player[m.key] || 0;
      const rVal = real[m.key] || 0;
      const isWin = pVal > rVal;

      const row = document.createElement("div");
      row.className = "comparison-row";
      row.innerHTML = `
        <div class="val-player ${isWin ? "win" : ""}">${pVal} ${m.unit} ${isWin ? '<i class="fa-solid fa-crown" style="font-size:0.8rem; color:var(--gold-accent);"></i>' : ''}</div>
        <div class="metric-label">${m.label}</div>
        <div class="val-legend">${rVal} ${m.unit}</div>
      `;
      comparisonTable.appendChild(row);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  btnRestart.addEventListener("click", () => {
    window.soundEngine.playClick();
    clearInterval(timerInterval);
    timerInterval = null;
    hofView.style.display = "none";
    gameView.style.display = "none";
    introView.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  btnShare.addEventListener("click", () => {
    window.soundEngine.playSuccess();
    const verdict = window.gameEngine.calculateFinalVerdict();
    const clubs = verdict.clubHistory.map(c => c.club).join(" ➔ ");
    const shareText = `[80억 분의 1: 축구 황제 전생기]
선수: ${window.gameEngine.playerName} (${window.gameEngine.legend.name}의 운명에서 환생)
구단 커리어: ${clubs || window.gameEngine.currentClub}
최고 몸값: €${verdict.peakMarketValue.toFixed(1)}M
최종 랭크: ${verdict.rank} [${verdict.title}]
통산 기록: ${verdict.comparison.player.matches}경기 ${verdict.comparison.player.goals}골 ${verdict.comparison.player.assists}도움
트로피: 발롱도르 ${verdict.comparison.player.ballonDor}회 / 챔스 ${verdict.comparison.player.championsLeague}회 / 월드컵 ${verdict.comparison.player.worldCup}회
#80억분의1 #축구인생게임`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).then(() => {
        alert("커리어 최종 기록이 클립보드에 복사되었습니다!");
      });
    } else {
      alert("공유 텍스트:\n\n" + shareText);
    }
  });

  // ========================================================
  // 7. 축포 컨페티 이펙트
  // ========================================================
  function triggerConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ["#f59e0b", "#10b981", "#3b82f6", "#ec4899", "#ffffff", "#ffd700"];

    for (let i = 0; i < 100; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -10 - Math.random() * 50,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 4 + 3,
        speedX: (Math.random() - 0.5) * 3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }

    let frame = 0;
    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      pieces.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        if (p.y < canvas.height + 20) alive = true;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      frame++;
      if (alive && frame < 200) {
        requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    render();
  }
});
