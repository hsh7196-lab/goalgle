/**
 * 80억 분의 1: 축구 황제 전생기 - 게임 핵심 엔진
 * 자동 시간 흐름(최대 16배속), 밸런스 조정된 확률 판정, 실시간 몸값(€M) 산정,
 * 몸값 등락 및 선택에 따른 구단 이적 분기 시스템
 */

class FootballGameEngine {
  constructor() {
    this.legend = null;
    this.playerName = "";

    // 시간 및 날짜 상태
    this.age = 0;
    this.month = 0;
    this.year = 1987;
    this.calendarMonth = 6;
    this.calendarDay = 24;

    this.stats = {
      physical: 20,
      vision: 20,
      technique: 20,
      mentality: 20,
      durability: 20,
      reputation: 1
    };

    this.career = {
      matches: 0,
      goals: 0,
      assists: 0,
      ballonDor: 0,
      championsLeague: 0,
      worldCup: 0,
      leagueTitles: 0,
      goldenBoots: 0,
      trophies: []
    };

    // 몸값 & 이적 상태
    this.marketValue = 0; // €M (백만 유로)
    this.prevMarketValue = 0;
    this.marketValueDelta = 0;
    this.peakMarketValue = 0;
    this.lastTransferAge = -10;
    this.crossedValueTiers = new Set();

    this.currentClub = "고향 마을";
    this.currentClubObj = null;
    this.clubHistory = [];
    this.traits = [];
    this.historyLogs = [];
    this.currentEvent = null;
    this.hasPendingChoice = false;
    this.isGameOver = false;
    this.maxAge = 38;

    // 일상 루틴 로그 풀
    this.routineLogs = {
      baby: [
        "어머니의 품에 안겨 따뜻한 우유를 먹으며 하루를 보냈다.",
        "마당에서 흙장난을 치며 평온하게 하루를 보냈다.",
        "감기 기운이 살짝 있었으나 어머니의 간호로 금세 회복했다.",
        "창밖으로 비치는 따스한 햇살을 받으며 낮잠을 잤다.",
        "형들이 굴려준 낡은 고무공을 잡으려 아장아장 기어다녔다.",
        "옹알이를 하며 가족들의 귀여움을 듬뿍 받고 하루를 보냈다.",
        "그저 평온하고 무탈하게 하루를 보냈다."
      ],
      kid: [
        "동네 골목길에서 해가 질 때까지 공을 차며 하루를 보냈다.",
        "낡은 운동화에 묻은 흙먼지를 털어내며 하루를 보냈다.",
        "골목길 벽을 향해 공을 수백 번 차며 튕겨 나오는 감각을 익혔다.",
        "어머니가 끓여주신 따뜻한 수프를 먹고 일찍 잠자리에 들었다.",
        "형들과 깡통 차기 놀이를 하며 지칠 때까지 달렸다.",
        "축구공을 베개 삼아 누워 스타디움의 함성을 상상하며 잠들었다.",
        "비가 쏟아져 처마 밑에서 형들과 축구 이야기를 나누며 하루를 보냈다.",
        "그저 땀방울을 흘리며 건강하게 하루를 보냈다."
      ],
      youth: [
        "새벽같이 일어나 운동장 20바퀴를 뛰며 하루를 시작했다.",
        "코치의 지시에 따라 패스 앤드 무브 전술 훈련을 성실히 소화했다.",
        "유스 기숙사에서 룸메이트와 축구 전술 노트를 복습했다.",
        "찢어진 축구 양말을 꿰매며 축구화 끈을 단단히 묶었다.",
        "체력 단련실에서 코어 운동과 스트레칭을 1시간 동안 했다.",
        "성장통으로 무릎이 조금 욱신거렸으나 얼음찜질을 하고 쉬었다.",
        "주말 유스 리그를 준비하며 가벼운 볼 트래핑 훈련을 했다.",
        "그저 묵묵히 훈련 루틴을 지키며 하루를 보냈다."
      ],
      prime: [
        "오전 팀 훈련 후 홀로 남아 슈팅과 프리킥 100개를 추가로 찼다.",
        "냉각 치료(크라이오테라피)와 마사지를 받으며 근육 피로를 풀었다.",
        "철저한 저염 단백질 식단을 섭취하고 9시간 수면을 취했다.",
        "비디오 분석관과 다음 경기 상대 수비수의 습관을 분석했다.",
        "훈련장 밖에서 기다려준 팬들에게 정성껏 사인을 해주었다.",
        "주말 리그 경기를 앞두고 가벼운 론도(볼 돌리기)로 땀을 냈다.",
        "라커룸에서 동료들과 승리를 다짐하며 단합의 시간을 가졌다.",
        "그저 완벽한 컨디션을 유지하며 프로다운 하루를 보냈다."
      ],
      veteran: [
        "후배 선수들에게 자신의 경험과 움직임 노하우를 전수했다.",
        "체력 소모를 최소화하는 맞춤형 재활 트레이닝을 마쳤다.",
        "은퇴 후의 삶을 잠시 생각하며 축구화를 정성스레 닦았다.",
        "감독과 전술에 대한 심도 있는 대화를 나누며 하루를 보냈다.",
        "그저 베테랑의 품격을 지키며 차분하게 하루를 보냈다."
      ]
    };
  }

  startNewGame(legendId, customName = "") {
    const data = window.LEGENDS_DATA[legendId];
    if (!data) throw new Error("존재하지 않는 레전드 ID입니다: " + legendId);

    this.legend = data;
    this.playerName = customName.trim() || data.name;
    this.age = 0;
    this.month = 0;
    this.year = data.birthYear;

    const match = data.birthDate.match(/(\d+)년\s*(\d+)월\s*(\d+)일/);
    if (match) {
      this.calendarMonth = parseInt(match[2], 10);
      this.calendarDay = parseInt(match[3], 10);
    } else {
      this.calendarMonth = 1;
      this.calendarDay = 1;
    }

    this.isGameOver = false;
    this.hasPendingChoice = false;
    this.stats = { ...data.initialStats };

    this.career = {
      matches: 0,
      goals: 0,
      assists: 0,
      ballonDor: 0,
      championsLeague: 0,
      worldCup: 0,
      leagueTitles: 0,
      goldenBoots: 0,
      trophies: []
    };

    this.marketValue = 0;
    this.prevMarketValue = 0;
    this.marketValueDelta = 0;
    this.peakMarketValue = 0;
    this.lastTransferAge = -10;
    this.crossedValueTiers = new Set();

    this.currentClub = `${data.birthPlace} 유년기`;
    this.currentClubObj = null;
    this.clubHistory = [];
    this.traits = [{ ...data.initialTrait }];
    this.historyLogs = [];

    this.loadEventForCurrentAge();
    this.hasPendingChoice = !!(this.currentEvent && this.currentEvent.choices?.length);

    return this.getState();
  }

  // 시간 1개월 전진
  tickTime() {
    if (this.isGameOver || this.hasPendingChoice) {
      return { status: "WAITING_CHOICE", hasChoice: this.hasPendingChoice };
    }

    this.month += 1;
    this.calendarMonth += 1;
    if (this.calendarMonth > 12) {
      this.calendarMonth = 1;
      this.year += 1;
    }
    this.calendarDay = Math.min(28, Math.max(1, this.calendarDay + Math.floor(Math.random() * 5) - 2));

    // 12개월 경과 시 생일 / 나이 +1
    if (this.month % 12 === 0) {
      this.age += 1;

      if (this.age > this.maxAge) {
        this.isGameOver = true;
        this.currentEvent = null;
        return { status: "GAME_OVER" };
      }

      // 유스 -> 1군/유망주 진입 체크 & 몸값 재계산
      this.updateClubForYouthPhase();
      this.recalculateMarketValue();

      // 이번 나이 이벤트 로드
      const event = this.loadEventForCurrentAge();
      if (event && event.choices && event.choices.length > 0) {
        this.hasPendingChoice = true;
        return {
          status: "CHOICE_EVENT",
          event: this.currentEvent,
          dateStr: this.getFormattedDate(),
          age: this.age
        };
      }
    }

    // 평범한 일상 루틴
    const routineText = this.getRandomRoutineLog();
    const routineEntry = {
      isImportant: false,
      dateStr: this.getFormattedDate(),
      age: this.age,
      year: this.year,
      text: routineText
    };

    this.historyLogs.unshift(routineEntry);
    if (this.historyLogs.length > 100) {
      this.historyLogs.pop();
    }

    return {
      status: "ROUTINE",
      routine: routineEntry,
      dateStr: this.getFormattedDate(),
      age: this.age,
      year: this.year
    };
  }

  getRandomRoutineLog() {
    let pool = this.routineLogs.baby;
    if (this.age >= 35) pool = this.routineLogs.veteran;
    else if (this.age >= 17) pool = this.routineLogs.prime;
    else if (this.age >= 11) pool = this.routineLogs.youth;
    else if (this.age >= 4) pool = this.routineLogs.kid;

    return pool[Math.floor(Math.random() * pool.length)];
  }

  getFormattedDate() {
    const mm = String(this.calendarMonth).padStart(2, "0");
    const dd = String(this.calendarDay).padStart(2, "0");
    return `${this.year}.${mm}.${dd}`;
  }

  // 유소년기 및 첫 프로 클럽 배정
  updateClubForYouthPhase() {
    if (this.age === 8 && !this.currentClubObj) {
      this.currentClub = `${this.legend.debutClub || "지역"} 유소년 아카데미`;
    } else if (this.age === 16 && !this.currentClubObj) {
      const debutName = this.legend.debutClub || "프로 유스 1군";
      this.assignClubByName(debutName, 0, true);
    }
  }

  // 구단 DB 매칭 및 이적 반영
  assignClubByName(clubName, transferFee = 0, isDebut = false) {
    const clubs = window.CLUBS_DB || [];
    const found = clubs.find(c =>
      c.name === clubName ||
      clubName.includes(c.name) ||
      c.name.includes(clubName)
    );

    const resolvedName = found ? found.name : clubName;
    if (this.currentClub === resolvedName && !isDebut) return;

    this.currentClub = resolvedName;
    this.currentClubObj = found || {
      id: "custom",
      name: resolvedName,
      league: "자국 리그",
      tier: "MID",
      prestige: 76,
      ballonBoost: 3,
      uclBoost: 3
    };

    this.clubHistory.push({
      age: this.age,
      year: this.year,
      club: resolvedName,
      league: this.currentClubObj.league,
      fee: transferFee
    });
    this.lastTransferAge = this.age;
  }

  // 몸값(€M) 동적 계산
  recalculateMarketValue(bonusMultiplier = 1.0) {
    if (this.age < 15) {
      this.marketValue = 0;
      this.marketValueDelta = 0;
      return;
    }

    this.prevMarketValue = this.marketValue;

    const avgCore = (
      this.stats.technique * 1.3 +
      this.stats.vision * 1.1 +
      this.stats.physical * 1.1 +
      this.stats.mentality * 0.9 +
      this.stats.durability * 0.7
    ) / 5.1;

    // 나이 곡선 (15~17 유망주, 18~27 급등/전성기, 28~31 유지, 32+ 하락)
    let ageFactor = 1.0;
    if (this.age <= 17) ageFactor = 0.25 + (this.age - 15) * 0.12;
    else if (this.age <= 21) ageFactor = 0.65 + (this.age - 18) * 0.14;
    else if (this.age <= 27) ageFactor = 1.15;
    else if (this.age <= 31) ageFactor = 0.95 - (this.age - 28) * 0.08;
    else ageFactor = Math.max(0.18, 0.62 - (this.age - 32) * 0.09);

    const clubPrestige = this.currentClubObj ? (this.currentClubObj.prestige / 85) : 0.85;
    const repFactor = 0.55 + (this.stats.reputation / 75);
    const trophyBonus = (this.career.ballonDor * 16) + (this.career.championsLeague * 6) + (this.career.worldCup * 10);

    // 기본 계산 (0.5M ~ 220M 스케일)
    let rawVal = (Math.pow(Math.max(15, avgCore) / 42, 2.75) * 28 * ageFactor * clubPrestige * repFactor) + trophyBonus;

    // 부상 내구성 저하 패널티
    if (this.stats.durability < 25) {
      rawVal *= 0.65;
    }

    rawVal *= bonusMultiplier;
    rawVal = Math.max(0.5, Math.min(250, Math.round(rawVal * 10) / 10));

    if (this.prevMarketValue === 0) {
      this.marketValue = rawVal;
      this.marketValueDelta = rawVal;
    } else {
      // 급격한 튐 방지 + 변동 반영
      this.marketValue = Math.round(((this.prevMarketValue * 0.35) + (rawVal * 0.65)) * 10) / 10;
      this.marketValueDelta = Math.round((this.marketValue - this.prevMarketValue) * 10) / 10;
    }

    if (this.marketValue > this.peakMarketValue) {
      this.peakMarketValue = this.marketValue;
    }
  }

  // 이적 이벤트 발생 조건 체크 (몸값 급등/급락 또는 커리어 전환기)
  shouldTriggerTransferEvent() {
    if (this.age < 17 || this.age > 35) return null;
    if (this.age - this.lastTransferAge < 2) return null;

    // 1. 몸값 급등 티어 돌파 체크 (€15M, €45M, €85M, €135M)
    const riseTiers = [15, 45, 85, 135];
    for (const tier of riseTiers) {
      if (this.marketValue >= tier && !this.crossedValueTiers.has(tier)) {
        this.crossedValueTiers.add(tier);
        const currentTier = this.currentClubObj?.tier || "MID";
        if (currentTier !== "MEGA" || tier >= 85) {
          return "RISE";
        }
      }
    }

    // 2. 몸값 급락 체크 (이전 대비 18% 이상 하락 or 정점 대비 30% 하락 & 프로 22세 이상)
    if (
      this.age >= 21 &&
      this.prevMarketValue >= 15 &&
      (this.marketValueDelta <= -this.prevMarketValue * 0.16 || this.marketValue <= this.peakMarketValue * 0.65)
    ) {
      return "DROP";
    }

    // 3. 정기 이적 시장 윈도우 (20, 24, 29, 33세)
    if ([20, 25, 29, 33].includes(this.age)) {
      return this.marketValue >= 40 ? "RISE" : "DROP";
    }

    return null;
  }

  // 동적 이적 시장 선택지 이벤트 생성
  generateTransferEvent(direction) {
    const clubs = (window.CLUBS_DB || []).filter(c =>
      c.minYear <= this.year &&
      c.maxYear >= this.year &&
      c.name !== this.currentClub
    );

    const megaClubs = clubs.filter(c => c.tier === "MEGA");
    const bigClubs = clubs.filter(c => c.tier === "BIG");
    const midClubs = clubs.filter(c => c.tier === "MID");
    const exoticClubs = clubs.filter(c => c.tier === "EXOTIC");

    const pickRandom = (arr, n) => [...arr].sort(() => Math.random() - 0.5).slice(0, n);

    if (direction === "RISE") {
      const topPool = megaClubs.length >= 2 ? megaClubs : [...megaClubs, ...bigClubs];
      const suitors = pickRandom(topPool, 2);
      const midSuitor = pickRandom(bigClubs, 1)[0];

      const choices = suitors.map((club, idx) => ({
        text: `[빅클럽 이적] ${club.name}(${club.league})의 ${Math.round(this.marketValue * (1.1 + idx * 0.15))}M 유로 대형 오퍼를 수락한다!`,
        reqStat: { reputation: club.tier === "MEGA" ? 35 : 20, mentality: 45 },
        successRate: club.tier === "MEGA" ? 64 : 74,
        forceTransferClub: club.name,
        transferFee: Math.round(this.marketValue * 1.15),
        statChanges: { reputation: +12, mentality: +5 },
        mvMultiplier: 1.18,
        outcomeSuccess: `${club.name} 입단 확정! 전 세계 언론이 초대형 이적에 열광하며 몸값이 치솟습니다!`,
        outcomeFail: `${club.name}에 합류했으나 치열한 주전 경쟁에 부딪혀 초반 벤치에서 출발했습니다. (멘탈 -3, 몸값 소폭 하락)`
      }));

      if (midSuitor) {
        choices.push({
          text: `[에이스 대우] 주전 보장과 등번호 10번을 약속한 ${midSuitor.name}(${midSuitor.league})으로 이적한다.`,
          successRate: 78,
          forceTransferClub: midSuitor.name,
          transferFee: Math.round(this.marketValue),
          statChanges: { technique: +5, vision: +5, reputation: +6 },
          mvMultiplier: 1.08,
          outcomeSuccess: `${midSuitor.name}의 절대적 에이스로 대우받으며 매 경기 풀타임을 소화합니다!`,
          outcomeFail: "팀 전술과 맞지 않아 기대만큼 공격 포인트를 올리지 못했습니다."
        });
      }

      choices.push({
        text: `[의리의 잔류] 모든 오퍼를 거절하고 현재 구단(${this.currentClub})의 레전드로 남는다.`,
        successRate: 84,
        statChanges: { mentality: +10, reputation: +6 },
        mvMultiplier: 1.03,
        outcomeSuccess: `${this.currentClub} 팬들이 당신의 충성심에 눈물을 흘리며 팀의 상징으로 떠받듭니다!`,
        outcomeFail: "구단 보드진이 재계약 협상에서 미온적인 태도를 보여 아쉬움을 남겼습니다."
      });

      return {
        age: this.age,
        isMilestone: true,
        isTransfer: true,
        title: `[이적 시장 대폭발] 몸값 €${this.marketValue.toFixed(1)}M! 메가 클럽들의 러브콜`,
        context: `${this.year}년(${this.age}세), 눈부신 활약으로 시장 가치가 **€${this.marketValue.toFixed(1)}M**까지 치솟았습니다! 유럽 거함들이 영입 경쟁에 뛰어들었습니다. 다음 행선지를 선택하세요.`,
        choices
      };
    } else {
      // DROP 또는 반등/황혼기 이적
      const reboundPool = [...midClubs, ...bigClubs].filter(c => c.tier !== "MEGA");
      const reboundTargets = pickRandom(reboundPool, 2);
      const exoticTarget = pickRandom(exoticClubs, 1)[0];

      const choices = reboundTargets.map(club => ({
        text: `[반등 이적] 출전기회가 보장되는 ${club.name}(${club.league})으로 이적해 부활을 노린다.`,
        successRate: 74,
        forceTransferClub: club.name,
        transferFee: Math.max(2, Math.round(this.marketValue * 0.8)),
        statChanges: { durability: +6, mentality: +6, technique: +4 },
        mvMultiplier: 1.12,
        outcomeSuccess: `${club.name}에서 주전으로 복귀해 보란 듯이 폼과 몸값을 회복하기 시작했습니다!`,
        outcomeFail: "새로운 리그 적응에 애를 먹으며 폼이 좀처럼 올라오지 않았습니다."
      }));

      if (exoticTarget && this.age >= 27) {
        choices.push({
          text: `[황금빛 연봉] 천문학적 연봉을 제시한 ${exoticTarget.name}(${exoticTarget.league})으로 이적한다.`,
          successRate: 88,
          forceTransferClub: exoticTarget.name,
          transferFee: Math.max(5, Math.round(this.marketValue * 0.9)),
          statChanges: { reputation: -6, durability: +5 },
          mvMultiplier: 0.72,
          outcomeSuccess: `세계 최고 수준의 연봉을 챙기며 ${exoticTarget.league}의 슈퍼스타가 되었습니다! (발롱도르 수상 확률 감소)`,
          outcomeFail: "낯선 환경과 기후로 컨디션 조절에 실패했습니다."
        });
      }

      choices.push({
        text: `[정면 돌파] 현재 구단(${this.currentClub})에 남아 피나는 경쟁으로 주전 자리를 되찾는다.`,
        reqStat: { mentality: 62 },
        successRate: 48,
        statChanges: { mentality: +12, physical: +6, reputation: +10 },
        mvMultiplier: 1.15,
        outcomeSuccess: "치열한 내부 경쟁을 뚫고 감독의 신임을 완벽히 되찾으며 몸값을 반등시켰습니다!",
        outcomeFail: "결국 벤치 멤버로 밀려나며 시장 가치가 더욱 하락했습니다. (명성 -5)"
      });

      return {
        age: this.age,
        isMilestone: true,
        isTransfer: true,
        isCrisis: this.marketValueDelta < 0,
        title: `[이적 시장 기로] 몸값 €${this.marketValue.toFixed(1)}M · 구단 변화의 선택`,
        context: `${this.year}년(${this.age}세), 현재 몸값은 **€${this.marketValue.toFixed(1)}M**입니다. ${this.marketValueDelta < 0 ? "최근 폼 저하와 부상 여파로 구단 내 입지가 흔들리고 있습니다." : "새로운 도전을 모색할 시점이 찾아왔습니다."} 커리어의 방향을 결정하세요.`,
        choices
      };
    }
  }

  // 현재 나이에 맞는 선택지 이벤트 탐색
  loadEventForCurrentAge() {
    // 1. 레전드 고유 역사 이벤트 확인
    const historicalEvent = this.legend.events.find(e => e.age === this.age);
    if (historicalEvent) {
      // 클럽이 이미 원조 전설과 다른 구단으로 바뀐 경우, 클럽 명칭 문맥 유연하게 적응
      const adaptedEvent = this.adaptHistoricalEventToCurrentClub(historicalEvent);
      this.currentEvent = {
        ...adaptedEvent,
        type: adaptedEvent.isCrisis ? "CRISIS" : (adaptedEvent.isMilestone ? "MILESTONE" : "HISTORICAL")
      };
      return this.currentEvent;
    }

    // 2. 몸값 급등락 또는 이적 시장 분기 체크
    const transferDir = this.shouldTriggerTransferEvent();
    if (transferDir) {
      this.currentEvent = this.generateTransferEvent(transferDir);
      return this.currentEvent;
    }

    // 3. 성인기 시즌 또는 성장기 절차적 이벤트 (17세 이후 매년 시즌 결산 또는 짝수 나이)
    if (this.age >= 17 || (this.age > 0 && this.age % 3 === 0)) {
      this.currentEvent = this.generateProceduralEvent(this.age);
      return this.currentEvent;
    }

    this.currentEvent = null;
    return null;
  }

  // 원조 역사 이벤트가 현재 소속 구단과 충돌하지 않도록 문맥 보정
  adaptHistoricalEventToCurrentClub(ev) {
    if (this.age < 17 || !this.currentClubObj) return ev;

    // 국가대표(월드컵/유로/아시안게임) 이벤트는 국적이 같으므로 그대로 유지
    const isIntl = /월드컵|유로|아시안게임|국가대표/.test(ev.title);
    if (isIntl) return ev;

    const realPeak = this.legend.peakClub || "";
    const diverged = this.currentClub && !realPeak.includes(this.currentClub) && !this.currentClub.includes(realPeak);
    if (!diverged) return ev;

    // 다른 클럽에서 새 역사를 쓰고 있는 경우 타이틀/배경에 현재 클럽 반영
    return {
      ...ev,
      title: `[새로운 역사] ${this.currentClub}에서의 도전: ${ev.title}`,
      context: `(원래 역사 대신 **${this.currentClub}** 소속으로 써내려가는 당신만의 운명!) ` + ev.context
    };
  }

  // 나이대별 절차적 이벤트 생성
  generateProceduralEvent(age) {
    const pName = this.playerName;
    const year = this.year;

    if (age <= 5) {
      return {
        title: `[${age}세] 골목길의 꼬마 축구 천재`,
        context: `${year}년, ${age}세가 된 ${pName}(은)는 낡은 운동화를 신고 동네 골목길에서 하루 종일 공을 찼습니다.`,
        choices: [
          {
            text: "지칠 때까지 벽을 향해 슛을 때리며 발목 힘을 기른다.",
            successRate: 82,
            statChanges: { physical: +3, technique: +3 },
            outcomeSuccess: "벽에 튕겨 나오는 공을 다루며 발목 힘과 볼 제어력이 훌쩍 자랐습니다!",
            outcomeFail: "무릎이 까져 며칠 쉬었지만 투지가 단단해졌습니다. (멘탈 +2)"
          },
          {
            text: "형들의 거친 몸싸움을 피해 날렵하게 요리조리 빠져나간다.",
            successRate: 80,
            statChanges: { technique: +3, vision: +3 },
            outcomeSuccess: "몸이 부딪히기 전에 공을 빼내는 기민한 스텝을 체득했습니다!",
            outcomeFail: "형들에게 공을 뺏겨 분한 마음에 더 연습했습니다. (멘탈 +2)"
          }
        ]
      };
    } else if (age <= 12) {
      return {
        title: `[${age}세] 유소년 리그 폭격과 스카우트의 주목`,
        context: `${year}년, ${this.currentClub} 소속으로 주말 유소년 토너먼트에 출전했습니다. 빅클럽 스카우트들이 모여들었습니다.`,
        choices: [
          {
            text: "혼자서 3명을 제치는 화려한 개인기로 스카우트들의 시선을 사로잡는다.",
            reqStat: { technique: 38 },
            successRate: 68,
            statChanges: { technique: +5, reputation: +4 },
            outcomeSuccess: "스카우트들이 '저 나이에 저런 볼 터치가 가능한가?'라며 감탄합니다!",
            outcomeFail: "무리한 드리블 돌파가 막혀 팀 동료들에게 원성을 들었습니다."
          },
          {
            text: "팀의 승리를 위해 중원에서 완벽한 템포 조율과 패스를 선보인다.",
            successRate: 76,
            statChanges: { vision: +5, mentality: +4 },
            outcomeSuccess: "축구 지능이 성인 선수 못지않다는 극찬을 받습니다!",
            outcomeFail: "패스 타이밍이 살짝 어긋나며 아쉽게 패배했습니다."
          },
          {
            text: "신체 밸런스와 폭발적인 코어 근육 강화를 위해 단거리 러닝에 매진한다.",
            successRate: 80,
            statChanges: { physical: +4, durability: +4 },
            outcomeSuccess: "성장기 급성장 속에서도 부상 없이 단단한 골격을 완성합니다.",
            outcomeFail: "성장통으로 인해 훈련 강도를 낮춰야 했습니다."
          }
        ]
      };
    } else if (age <= 16) {
      return {
        title: `[${age}세] 프로 1군 콜업 직전의 혹독한 성장통`,
        context: `${year}년, 10대 후반에 접어들며 프로 1군 스쿼드 합류 테스트 및 첫 몸값 산정을 앞두고 있습니다.`,
        choices: [
          {
            text: "성인 수비수들의 거친 몸싸움을 두려워하지 않고 정면으로 맞선다.",
            reqStat: { physical: 32 },
            successRate: 64,
            statChanges: { physical: +6, mentality: +6, reputation: +4 },
            outcomeSuccess: "선배들의 묵직한 어깨 싸움에서도 밀리지 않는 단단함을 입증했습니다!",
            outcomeFail: "큰 부상은 피했으나 거친 압박에 당황해 평가가 깎였습니다."
          },
          {
            text: "반 박자 빠른 패스와 원터치 플레이로 몸싸움 자체를 무력화한다.",
            reqStat: { vision: 38 },
            successRate: 70,
            statChanges: { vision: +6, technique: +5, reputation: +4 },
            outcomeSuccess: "선배 수비수들의 타이밍을 빼앗으며 완벽한 탈압박을 보여줍니다!",
            outcomeFail: "성인 경기 템포에 적응하느라 잦은 턴오버를 기록했습니다."
          }
        ]
      };
    } else {
      // 프로 성인기 시즌 (현재 구단과 능력치, 나이에 따라 성적 변동)
      const clubObj = this.currentClubObj || { prestige: 76, ballonBoost: 3, uclBoost: 3, league: "1부 리그", tier: "MID" };
      const agePrimeBonus = (this.age >= 21 && this.age <= 29) ? 1.12 : (this.age >= 33 ? 0.8 : 1.0);
      const luck = 0.72 + Math.random() * 0.55;

      const isGK = (this.legend.position || "").includes("GK");
      const seasonGoals = isGK ? 0 : Math.max(2, Math.round((this.stats.technique * 0.28 + this.stats.physical * 0.18 + this.stats.mentality * 0.1) * agePrimeBonus * luck * (clubObj.prestige / 85)));
      const seasonAssists = isGK ? 1 : Math.max(1, Math.round((this.stats.vision * 0.24 + this.stats.technique * 0.14) * agePrimeBonus * luck));

      const isSlump = (seasonGoals + seasonAssists < 20 && !isGK) || this.stats.durability < 25;

      return {
        title: `[${age}세] ${year} 시즌 ${this.currentClub} 결산 (${clubObj.league})`,
        context: `${year}년 시즌, **${this.currentClub}** 소속으로 ${clubObj.league} 무대를 누볐습니다. 시즌 성적 **${seasonGoals}골 ${seasonAssists}도움**, 현재 몸값 **€${this.marketValue.toFixed(1)}M**! ${isSlump ? "기대치에 다소 못 미치는 시즌이었습니다." : "눈부신 퍼포먼스로 팬들을 열광시켰습니다."}`,
        seasonSummary: { goals: seasonGoals, assists: seasonAssists },
        choices: [
          {
            text: "시즌 막판 유럽 챔피언스리그 토너먼트에서 팀을 결승·우승으로 이끄는 승부수를 던진다!",
            reqStat: { mentality: 64, technique: 64 },
            successRate: Math.min(72, 32 + (clubObj.uclBoost || 5)),
            trophyWon: clubObj.tier === "EXOTIC" ? null : "챔피언스리그 우승",
            statChanges: { reputation: +14, mentality: +6 },
            mvMultiplier: 1.2,
            outcomeSuccess: clubObj.tier === "EXOTIC"
              ? "비유럽 대륙 챔피언에 등극하며 건재함을 과시했습니다!"
              : `후반 추가시간 기적의 결승골!! ${this.currentClub}과 함께 대망의 빅이어를 들어올립니다!`,
            outcomeFail: "치열한 혈투 끝에 토너먼트에서 아쉽게 탈락했습니다. (몸값 소폭 하락)",
            failMvMultiplier: 0.86
          },
          {
            text: "식단과 수면, 냉각 치료를 철저히 지키며 롱런과 몸값 유지에 집중한다.",
            successRate: 80,
            statChanges: { durability: +8, physical: +4 },
            mvMultiplier: 1.05,
            outcomeSuccess: "부상 없는 강철 몸을 유지하며 구단 내 신뢰도를 높였습니다!",
            outcomeFail: "시즌 막판 잔부상이 찾아와 몇 주 결장했습니다.",
            failMvMultiplier: 0.9
          },
          {
            text: "모험적인 전술 변화(드리블/슈팅 비중 극대화)로 개인 스탯과 발롱도르 포인트를 끌어올린다.",
            reqStat: { vision: 60, physical: 58 },
            successRate: 56,
            statChanges: { technique: +6, vision: +6, reputation: +10 },
            mvMultiplier: 1.15,
            outcomeSuccess: "개인 기량이 폭발하며 리그 베스트 11과 세계적 찬사를 독식했습니다!",
            outcomeFail: "이기적인 플레이로 전술 부조화를 겪으며 감독과 마찰을 빚었습니다. (명성 -4)",
            failMvMultiplier: 0.82
          }
        ]
      };
    }
  }

  /**
   * 실제 적용 확률 계산 (스탯 반영 + 밸런스 조정)
   */
  getChoiceEffectiveRate(choice) {
    if (!choice) return 75;
    let base = choice.successRate ?? 75;

    if (choice.reqStat) {
      const entries = Object.entries(choice.reqStat);
      let totalGap = 0;
      for (const [key, reqVal] of entries) {
        totalGap += ((this.stats[key] || 0) - reqVal);
      }
      const avgGap = totalGap / entries.length;
      // 스탯 1당 ±1.1% 보정, 기본 확률은 최대 84% ~ 최소 15% 제한 (완전 거저먹기 방지)
      const calc = Math.round((base * 0.9) + (avgGap * 1.1));
      return Math.min(84, Math.max(15, calc));
    }

    return Math.min(88, Math.max(20, base));
  }

  // 선택지 실행 및 판정
  makeChoice(choiceIndex) {
    if (!this.currentEvent || !this.currentEvent.choices[choiceIndex]) {
      throw new Error("유효하지 않은 선택지입니다.");
    }

    const choice = this.currentEvent.choices[choiceIndex];
    const effectiveRate = this.getChoiceEffectiveRate(choice);
    const roll = Math.floor(Math.random() * 100) + 1;

    const isSuccess = (roll <= effectiveRate);
    const critical = isSuccess && (roll <= 8); // 8% 이하 대성공

    const outcomeText = isSuccess
      ? choice.outcomeSuccess
      : (choice.outcomeFail || "치열한 시도 끝에 아쉽게도 기대에 미치지 못하는 결과를 맞았습니다.");

    const statChanges = choice.statChanges || {};
    const appliedStatChanges = {};

    // 스탯 적용 (실패 시 패널티 또는 소폭 감소 반영)
    for (const [key, delta] of Object.entries(statChanges)) {
      if (this.stats[key] !== undefined) {
        let actualDelta = delta;
        if (isSuccess) {
          if (critical && delta > 0) actualDelta += 2;
        } else {
          // 실패 시 긍정 스탯은 0 또는 소폭만 오르고, 명성/내구성은 하락 가능
          if (delta > 0) {
            actualDelta = key === "mentality" ? 1 : 0;
          } else {
            actualDelta = delta - 2;
          }
        }
        if (actualDelta !== 0) {
          appliedStatChanges[key] = actualDelta;
          this.stats[key] = Math.max(1, Math.min(99, this.stats[key] + actualDelta));
        }
      }
    }

    // 실패 시 내구성/명성 자연 리스크
    if (!isSuccess && this.age >= 15 && !appliedStatChanges.reputation) {
      this.stats.reputation = Math.max(1, this.stats.reputation - 2);
      appliedStatChanges.reputation = -2;
    }

    // 구단 이적 처리 (성공 시 또는 이적 이벤트 선택 시)
    let transferredTo = null;
    if (choice.forceTransferClub) {
      // 이적 이벤트이거나 성공했을 때 이적 성사 (또는 실패해도 이적은 했으나 고전하는 설정)
      const shouldMove = this.currentEvent.isTransfer || isSuccess;
      if (shouldMove) {
        this.assignClubByName(choice.forceTransferClub, choice.transferFee || Math.round(this.marketValue));
        transferredTo = this.currentClub;
      }
    }

    // 트로피 처리
    if (isSuccess && choice.trophyWon) {
      this.awardTrophy(choice.trophyWon);
    }

    // 몸값 재계산 (선택지 배율 적용)
    const mvMult = isSuccess ? (choice.mvMultiplier || 1.04) : (choice.failMvMultiplier || 0.91);
    this.recalculateMarketValue(mvMult);

    // 시즌 기록 반영
    if (this.currentEvent.seasonSummary) {
      const perfMult = isSuccess ? 1.08 : 0.82;
      const g = Math.round(this.currentEvent.seasonSummary.goals * perfMult);
      const a = Math.round(this.currentEvent.seasonSummary.assists * perfMult);
      this.career.matches += 42 + Math.floor(Math.random() * 12);
      this.career.goals += g;
      this.career.assists += a;
      this.evaluateAnnualAwards({ goals: g, assists: a });
      this.recalculateMarketValue();
    }

    // 중요 로그 기록
    const importantLogEntry = {
      isImportant: true,
      isCrisis: !!this.currentEvent.isCrisis,
      isTransfer: !!this.currentEvent.isTransfer || !!transferredTo,
      dateStr: this.getFormattedDate(),
      age: this.age,
      year: this.year,
      title: this.currentEvent.title,
      choiceText: choice.text,
      effectiveRate,
      isSuccess,
      critical,
      outcomeText,
      statChanges: appliedStatChanges,
      marketValue: this.marketValue,
      marketValueDelta: this.marketValueDelta,
      transferredTo,
      club: this.currentClub
    };

    this.historyLogs.unshift(importantLogEntry);
    this.hasPendingChoice = false;
    this.currentEvent = null;

    return {
      isSuccess,
      critical,
      effectiveRate,
      outcomeText,
      statChanges: appliedStatChanges,
      marketValue: this.marketValue,
      marketValueDelta: this.marketValueDelta,
      transferredTo,
      currentStats: { ...this.stats },
      logEntry: importantLogEntry
    };
  }

  awardTrophy(trophyName) {
    if (!trophyName) return;
    if (trophyName.includes("월드컵")) {
      this.career.worldCup += 1;
      this.career.trophies.push(`${this.year} 월드컵 우승`);
    } else if (trophyName.includes("챔피언스리그")) {
      this.career.championsLeague += 1;
      this.career.trophies.push(`${this.year} UCL 빅이어`);
    } else if (trophyName.includes("발롱도르")) {
      this.career.ballonDor += 1;
      this.career.trophies.push(`${this.year} 발롱도르`);
    } else if (!this.career.trophies.includes(trophyName)) {
      this.career.trophies.push(trophyName);
    }
  }

  evaluateAnnualAwards(seasonSummary) {
    const clubObj = this.currentClubObj || { ballonBoost: 2, tier: "MID" };
    const attackPoints = seasonSummary.goals + seasonSummary.assists;
    const isGK = (this.legend.position || "").includes("GK");

    // 발롱도르 수상 확률: 공격포인트 + 명성 + 구단 위상 보너스
    const ballonScore = isGK
      ? (this.stats.vision * 0.4 + this.stats.reputation * 0.45 + (clubObj.ballonBoost || 0))
      : (attackPoints * 0.72 + this.stats.reputation * 0.35 + (clubObj.ballonBoost || 0));

    if (clubObj.tier !== "EXOTIC" && ballonScore >= 76 && Math.random() < 0.42) {
      this.awardTrophy("발롱도르");
      if (this.historyLogs[0]) {
        this.historyLogs[0].outcomeText += ` 🏆 [세계 최고 영예] ${this.year}년 FIFA 발롱도르 수상!!`;
      }
    }

    // 리그 우승 확률 (MEGA/BIG 클럽일수록 높음)
    const leagueProb = clubObj.tier === "MEGA" ? 0.52 : (clubObj.tier === "BIG" ? 0.28 : 0.12);
    if (Math.random() < leagueProb) {
      this.career.leagueTitles += 1;
    }

    if (!isGK && seasonSummary.goals >= 28) {
      this.career.goldenBoots += 1;
    }
  }

  calculateFinalVerdict() {
    const real = this.legend.realStats;
    const player = this.career;

    let score = 0;
    score += (player.goals / Math.max(20, real.goals)) * 32;
    score += (player.assists / Math.max(15, real.assists)) * 14;
    score += (player.ballonDor / Math.max(1, real.ballonDor)) * 28;
    score += (player.championsLeague / Math.max(1, real.championsLeague)) * 16;
    score += (player.worldCup * 20);

    let rank = "B";
    let title = "준수한 1부 리그 프로선수";
    let desc = "치열한 프로 무대에서 자신의 족적을 남겼으나, 원조 전설의 거대한 벽을 넘어서지는 못했습니다.";
    let surpassed = false;

    if (score >= 125 || (player.ballonDor > real.ballonDor && player.worldCup >= real.worldCup)) {
      rank = "EX";
      title = "축구의 신을 초월한 불멸의 신화 (Ultimate GOAT)";
      desc = `기적을 썼습니다! ${this.legend.name}의 모든 고난과 역사를 뛰어넘고, 새로운 역사를 창조한 불멸의 전설로 등극했습니다!`;
      surpassed = true;
    } else if (score >= 102) {
      rank = "S+";
      title = "역사의 정점 (Apex Legend)";
      desc = `${this.legend.name}의 전성기를 완전히 재현하거나 일부 영역에서 원조를 능가하는 위대한 업적을 달성했습니다!`;
      surpassed = true;
    } else if (score >= 82) {
      rank = "S";
      title = "동급의 거인 (Legendary Equal)";
      desc = `세계 축구 역사의 황금기를 장식한 위대한 전설과 어깨를 나란히 했습니다.`;
    } else if (score >= 58) {
      rank = "A";
      title = "시대를 풍미한 월드클래스 (World-Class)";
      desc = `전 세계 축구팬들의 사랑을 받은 정상급 스타였으나, 역대 최고(GOAT)의 반열에는 한 끗이 모자랐습니다.`;
    } else {
      rank = "C";
      title = "미완의 대기 (Unfulfilled Prodigy)";
      desc = `유년기의 번뜩이는 천재성을 다 꽃피우지 못하고 아쉽게 커리어를 마감했습니다.`;
    }

    return {
      score: Math.round(score),
      rank,
      title,
      desc,
      surpassed,
      peakMarketValue: this.peakMarketValue,
      clubHistory: [...this.clubHistory],
      comparison: {
        player: {
          matches: player.matches,
          goals: player.goals,
          assists: player.assists,
          ballonDor: player.ballonDor,
          championsLeague: player.championsLeague,
          worldCup: player.worldCup,
          leagueTitles: player.leagueTitles
        },
        real: {
          matches: real.matches,
          goals: real.goals,
          assists: real.assists,
          ballonDor: real.ballonDor,
          championsLeague: real.championsLeague,
          worldCup: real.worldCup,
          leagueTitles: real.leagueTitles
        }
      }
    };
  }

  getState() {
    return {
      legend: this.legend,
      playerName: this.playerName,
      age: this.age,
      month: this.month,
      year: this.year,
      calendarMonth: this.calendarMonth,
      calendarDay: this.calendarDay,
      dateStr: this.getFormattedDate(),
      stats: { ...this.stats },
      career: { ...this.career },
      marketValue: this.marketValue,
      prevMarketValue: this.prevMarketValue,
      marketValueDelta: this.marketValueDelta,
      peakMarketValue: this.peakMarketValue,
      currentClub: this.currentClub,
      currentClubObj: this.currentClubObj,
      clubHistory: [...this.clubHistory],
      traits: [...this.traits],
      historyLogs: [...this.historyLogs],
      currentEvent: this.currentEvent,
      hasPendingChoice: this.hasPendingChoice,
      isGameOver: this.isGameOver
    };
  }
}

window.gameEngine = new FootballGameEngine();
