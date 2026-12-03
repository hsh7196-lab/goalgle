/**
 * 역대 발롱도르 수상자 전체 데이터베이스 (1956 ~ 2024, 총 46명 완비) & 글로벌 이적 구단 DB
 * legends-data.js의 5인(메시, 호날두, 손흥민, 음바페, 네이마르)과 병합되어 총 49명의 레전드 제공
 */

const CLUBS_DB = [
  // MEGA TIER (발롱도르 & 챔스 최강 부스트)
  { id: "real_madrid", name: "레알 마드리드", league: "라리가", country: "스페인", tier: "MEGA", prestige: 98, ballonBoost: 18, uclBoost: 22, minYear: 1950, maxYear: 2035, color: "#f8fafc" },
  { id: "barcelona", name: "FC 바르셀로나", league: "라리가", country: "스페인", tier: "MEGA", prestige: 96, ballonBoost: 16, uclBoost: 18, minYear: 1950, maxYear: 2035, color: "#2563eb" },
  { id: "bayern", name: "바이에른 뮌헨", league: "분데스리가", country: "독일", tier: "MEGA", prestige: 95, ballonBoost: 14, uclBoost: 18, minYear: 1965, maxYear: 2035, color: "#dc2626" },
  { id: "man_utd", name: "맨체스터 유나이티드", league: "프리미어리그", country: "잉글랜드", tier: "MEGA", prestige: 93, ballonBoost: 13, uclBoost: 15, minYear: 1955, maxYear: 2035, color: "#ef4444" },
  { id: "man_city", name: "맨체스터 시티", league: "프리미어리그", country: "잉글랜드", tier: "MEGA", prestige: 95, ballonBoost: 15, uclBoost: 17, minYear: 2010, maxYear: 2035, color: "#38bdf8" },
  { id: "liverpool", name: "리버풀 FC", league: "프리미어리그", country: "잉글랜드", tier: "MEGA", prestige: 93, ballonBoost: 13, uclBoost: 17, minYear: 1965, maxYear: 2035, color: "#dc2626" },
  { id: "ac_milan", name: "AC 밀란", league: "세리에 A", country: "이탈리아", tier: "MEGA", prestige: 94, ballonBoost: 15, uclBoost: 18, minYear: 1955, maxYear: 2035, color: "#b91c1c" },
  { id: "juventus", name: "유벤투스 FC", league: "세리에 A", country: "이탈리아", tier: "MEGA", prestige: 92, ballonBoost: 13, uclBoost: 14, minYear: 1955, maxYear: 2035, color: "#e2e8f0" },
  { id: "inter", name: "인테르 밀란", league: "세리에 A", country: "이탈리아", tier: "MEGA", prestige: 91, ballonBoost: 12, uclBoost: 14, minYear: 1955, maxYear: 2035, color: "#1d4ed8" },
  { id: "psg", name: "파리 생제르맹", league: "리그 1", country: "프랑스", tier: "MEGA", prestige: 90, ballonBoost: 11, uclBoost: 12, minYear: 2011, maxYear: 2035, color: "#1e3a8a" },
  { id: "ajax", name: "AFC 아약스", league: "에레디비시", country: "네덜란드", tier: "MEGA", prestige: 88, ballonBoost: 12, uclBoost: 15, minYear: 1965, maxYear: 1998, color: "#ef4444" },
  { id: "benfica", name: "SL 벤피카", league: "프리메이라리가", country: "포르투갈", tier: "MEGA", prestige: 86, ballonBoost: 10, uclBoost: 12, minYear: 1955, maxYear: 1985, color: "#dc2626" },

  // BIG TIER (상위권 명문 도약 & 반등)
  { id: "arsenal", name: "아스날 FC", league: "프리미어리그", country: "잉글랜드", tier: "BIG", prestige: 87, ballonBoost: 9, uclBoost: 10, minYear: 1955, maxYear: 2035, color: "#ef4444" },
  { id: "chelsea", name: "첼시 FC", league: "프리미어리그", country: "잉글랜드", tier: "BIG", prestige: 88, ballonBoost: 10, uclBoost: 13, minYear: 2003, maxYear: 2035, color: "#2563eb" },
  { id: "tottenham", name: "토트넘 홋스퍼", league: "프리미어리그", country: "잉글랜드", tier: "BIG", prestige: 82, ballonBoost: 6, uclBoost: 7, minYear: 1960, maxYear: 2035, color: "#f1f5f9" },
  { id: "atletico", name: "아틀레티코 마드리드", league: "라리가", country: "스페인", tier: "BIG", prestige: 86, ballonBoost: 8, uclBoost: 10, minYear: 1965, maxYear: 2035, color: "#dc2626" },
  { id: "dortmund", name: "보루시아 도르트문트", league: "분데스리가", country: "독일", tier: "BIG", prestige: 84, ballonBoost: 7, uclBoost: 9, minYear: 1990, maxYear: 2035, color: "#eab308" },
  { id: "napoli", name: "SSC 나폴리", league: "세리에 A", country: "이탈리아", tier: "BIG", prestige: 83, ballonBoost: 8, uclBoost: 8, minYear: 1980, maxYear: 2035, color: "#38bdf8" },
  { id: "monaco", name: "AS 모나코", league: "리그 1", country: "프랑스", tier: "BIG", prestige: 79, ballonBoost: 5, uclBoost: 6, minYear: 1975, maxYear: 2035, color: "#ef4444" },
  { id: "lyon", name: "올랭피크 리옹", league: "리그 1", country: "프랑스", tier: "BIG", prestige: 81, ballonBoost: 6, uclBoost: 7, minYear: 1998, maxYear: 2035, color: "#3b82f6" },
  { id: "dynamo_kyiv", name: "디나모 키이우", league: "구소련/우크라이나", country: "우크라이나", tier: "BIG", prestige: 83, ballonBoost: 9, uclBoost: 9, minYear: 1970, maxYear: 2005, color: "#38bdf8" },
  { id: "porto", name: "FC 포르투", league: "프리메이라리가", country: "포르투갈", tier: "BIG", prestige: 82, ballonBoost: 6, uclBoost: 9, minYear: 1980, maxYear: 2035, color: "#2563eb" },

  // MID TIER (중위권 / 성장 발판 / 부진 시 재도약 클럽)
  { id: "leverkusen", name: "바이어 레버쿠젠", league: "분데스리가", country: "독일", tier: "MID", prestige: 78, ballonBoost: 4, uclBoost: 5, minYear: 1985, maxYear: 2035, color: "#ef4444" },
  { id: "sevilla", name: "세비야 FC", league: "라리가", country: "스페인", tier: "MID", prestige: 76, ballonBoost: 3, uclBoost: 4, minYear: 1980, maxYear: 2035, color: "#f8fafc" },
  { id: "newcastle", name: "뉴캐슬 유나이티드", league: "프리미어리그", country: "잉글랜드", tier: "MID", prestige: 77, ballonBoost: 4, uclBoost: 4, minYear: 1990, maxYear: 2035, color: "#94a3b8" },
  { id: "atalanta", name: "아탈란타 BC", league: "세리에 A", country: "이탈리아", tier: "MID", prestige: 75, ballonBoost: 3, uclBoost: 4, minYear: 2010, maxYear: 2035, color: "#1d4ed8" },
  { id: "hamburg", name: "함부르크 SV", league: "분데스리가", country: "독일", tier: "MID", prestige: 76, ballonBoost: 4, uclBoost: 5, minYear: 1970, maxYear: 2035, color: "#2563eb" },
  { id: "west_ham", name: "웨스트햄 유나이티드", league: "프리미어리그", country: "잉글랜드", tier: "MID", prestige: 72, ballonBoost: 2, uclBoost: 2, minYear: 1955, maxYear: 2035, color: "#7f1d1d" },
  { id: "marseille", name: "올랭피크 드 마르세유", league: "리그 1", country: "프랑스", tier: "MID", prestige: 77, ballonBoost: 5, uclBoost: 6, minYear: 1970, maxYear: 2035, color: "#38bdf8" },

  // EXOTIC / LATE CAREER (황혼기 고액 연봉 또는 슬럼프 이적)
  { id: "saudi_pro", name: "알 나스르 / 알 힐랄", league: "사우디 프로리그", country: "사우디아라비아", tier: "EXOTIC", prestige: 68, ballonBoost: -10, uclBoost: -20, minYear: 2015, maxYear: 2035, color: "#facc15" },
  { id: "mls_miami", name: "인터 마이애미 / LA", league: "MLS", country: "미국", tier: "EXOTIC", prestige: 66, ballonBoost: -8, uclBoost: -20, minYear: 1996, maxYear: 2035, color: "#f472b6" },
  { id: "south_america", name: "산투스 / 보카 주니어스", league: "남미 리그", country: "남미", tier: "MID", prestige: 74, ballonBoost: 2, uclBoost: -15, minYear: 1950, maxYear: 2035, color: "#cbd5e1" }
];

window.CLUBS_DB = CLUBS_DB;

/**
 * 발롱도르 수상자 생성 헬퍼
 */
function buildBallonLegend(cfg) {
  const era = cfg.birthYear >= 1985 ? "modern"
    : cfg.birthYear >= 1970 ? "1990s_2000s"
    : cfg.birthYear >= 1955 ? "1970s_1980s"
    : "classic_1956";

  const baseEvents = [
    {
      age: 0,
      isMilestone: true,
      title: `${cfg.birthPlace}에서의 탄생`,
      context: `${cfg.birthDate}, ${cfg.birthPlace}. ${cfg.environmentDesc}`,
      historicalFact: cfg.birthFact || `${cfg.name}(은)는 훗날 발롱도르 ${cfg.ballonDor}회 수상이라는 위업을 달성할 운명을 안고 태어났습니다.`,
      choices: [
        {
          text: "타고난 강인한 생명력으로 힘차게 첫 울음을 터뜨린다.",
          successRate: 85,
          statChanges: { physical: +3, durability: +2 },
          outcomeSuccess: "어려운 환경 속에서도 건강하게 세상에 첫발을 내디뎠습니다!",
          outcomeFail: "초기 잔병치레를 앓았지만 부모님의 보살핌으로 이겨냈습니다. (멘탈 +2)"
        },
        {
          text: "또래보다 유난히 빛나는 눈동자로 세상의 움직임을 관찰한다.",
          successRate: 82,
          statChanges: { vision: +3, mentality: +2 },
          outcomeSuccess: "남다른 집중력과 관찰력의 싹이 보이기 시작합니다!",
          outcomeFail: "밤마다 울어 온 가족을 깨웠지만 건강히 자랐습니다."
        }
      ]
    },
    ...(cfg.customEvents || [])
  ];

  if (!baseEvents.some(e => e.age >= 17 && e.age <= 19)) {
    baseEvents.push({
      age: 18,
      isMilestone: true,
      title: `${cfg.debutClub} 1군 프로 데뷔와 유망주 주목`,
      context: `18세의 나이로 ${cfg.debutClub} 1군 스쿼드에 합류했습니다. 어린 나이에도 대담한 플레이를 펼치며 빅클럽 스카우트들의 표적이 되고 몸값이 형성되기 시작합니다.`,
      choices: [
        {
          text: "주전 자리를 쟁취하기 위해 훈련장에서 선배들보다 두 배 더 뛴다.",
          reqStat: { mentality: 42 },
          successRate: 64,
          statChanges: { physical: +6, mentality: +7, reputation: +10 },
          outcomeSuccess: "감독의 눈도장을 완벽히 찍으며 1군 주전으로 도약했습니다!",
          outcomeFail: "초반 압박감에 실수를 범해 교체 멤버로 시즌을 보냈습니다. (멘탈 +2)"
        },
        {
          text: "천부적인 축구 센스와 기술로 관중들의 눈을 사로잡는 쇼맨십을 선보인다.",
          reqStat: { technique: 45 },
          successRate: 58,
          statChanges: { technique: +7, vision: +5, reputation: +12 },
          outcomeSuccess: "단숨에 팬들의 우상으로 떠오르며 시장 가치가 급등합니다!",
          outcomeFail: "화려하지만 실속이 부족하다는 비판을 받았습니다."
        }
      ]
    });
  }

  if (!baseEvents.some(e => e.age >= 24 && e.age <= 28)) {
    baseEvents.push({
      age: 26,
      isMilestone: true,
      title: "커리어 정점: 유럽 챔피언과 발롱도르 레이스",
      context: `26세, 전성기에 도달한 ${cfg.name}. 유럽 최고 무대와 국제 대회에서 세계 최고의 선수 자리를 두고 치열한 경쟁을 벌입니다.`,
      choices: [
        {
          text: "[야심찬 도전] 빅매치마다 직접 해결사로 나서며 발롱도르 트로피를 노린다.",
          reqStat: { technique: 72, mentality: 68 },
          successRate: 52,
          trophyWon: "발롱도르",
          statChanges: { reputation: +24, mentality: +10, technique: +6 },
          outcomeSuccess: "압도적인 클러치 능력으로 세계 축구의 정점, 발롱도르를 거머쥐었습니다!!",
          outcomeFail: "아쉽게 2위에 머물렀지만 월드클래스 입지를 굳혔습니다. (명성 +8)"
        },
        {
          text: "[팀 중심] 동료들과 호흡을 맞춰 빅이어(유럽 챔피언) 우승에 집중한다.",
          reqStat: { vision: 68 },
          successRate: 58,
          trophyWon: "챔피언스리그 우승",
          statChanges: { vision: +8, reputation: +18 },
          outcomeSuccess: "유럽 최강 클럽의 핵심으로서 대망의 빅이어를 들어올렸습니다!",
          outcomeFail: "결승 문턱에서 좌절하며 다음 시즌을 기약했습니다."
        }
      ]
    });
  }

  return {
    id: cfg.id,
    name: cfg.name,
    englishName: cfg.englishName,
    birthYear: cfg.birthYear,
    birthDate: cfg.birthDate,
    birthPlace: cfg.birthPlace,
    nationality: cfg.nationality,
    era,
    position: cfg.position || "공격수 / 미드필더",
    socialClass: cfg.socialClass,
    parents: cfg.parents,
    environmentDesc: cfg.environmentDesc,
    rarity: "8,000,000,000분의 1의 기적",
    debutClub: cfg.debutClub,
    peakClub: cfg.peakClub,
    initialTrait: cfg.initialTrait,
    initialStats: cfg.initialStats,
    realStats: {
      matches: cfg.matches || 620,
      goals: cfg.goals || 250,
      assists: cfg.assists || 140,
      ballonDor: cfg.ballonDor,
      championsLeague: cfg.championsLeague ?? 1,
      worldCup: cfg.worldCup ?? 0,
      leagueTitles: cfg.leagueTitles ?? 5,
      title: cfg.realTitle || `발롱도르 ${cfg.ballonDor}회 수상의 위대한 전설`
    },
    events: baseEvents.sort((a, b) => a.age - b.age)
  };
}

const EXTRA_BALLON_LEGENDS = {
  // === 2010s ~ 2020s ===
  rodri: buildBallonLegend({
    id: "rodri", name: "로드리", englishName: "Rodri", birthYear: 1996,
    birthDate: "1996년 6월 22일", birthPlace: "스페인 마드리드", nationality: "스페인",
    position: "수비형 미드필더", socialClass: "중산층 학구파 가정", parents: "엔지니어 아버지, 어머니",
    environmentDesc: "유소년 시절 아틀레티코 마드리드에서 '체격이 작고 약하다'는 이유로 방출된 뒤, 대학에서 경영학을 공부하며 기숙사 생활을 병행한 지적인 미드필더.",
    debutClub: "비야레알 CF", peakClub: "맨체스터 시티",
    ballonDor: 1, matches: 480, goals: 45, assists: 55, championsLeague: 1, worldCup: 0, leagueTitles: 5,
    realTitle: "2024 발롱도르 수상자 & 무패의 필드 사령관",
    initialTrait: { name: "완벽한 조율자 & 대포알 중거리", desc: "경기 전체의 템포를 지배하며 절대 볼을 뺏기지 않는 철벽 두뇌.", icon: "fa-solid fa-compass" },
    initialStats: { physical: 28, vision: 40, technique: 32, mentality: 36, durability: 34, reputation: 1 },
    customEvents: [
      {
        age: 17, isMilestone: true, isCrisis: true,
        title: "[시련] 아틀레티코 마드리드 유스 방출 통보",
        context: "17세, 유스 시절 키와 체격이 부족하다는 이유로 방출당했습니다. 축구를 포기하고 경영학 공부를 계속할지 기로에 섭니다.",
        historicalFact: "로드리는 비야레알로 옮긴 후에도 대학 경영학과를 졸업하며 기숙사에서 자취했습니다.",
        choices: [
          { text: "비야레알로 이적해 대학 공부와 야간 피지컬 훈련을 병행한다.", reqStat: { mentality: 38 }, successRate: 68, statChanges: { vision: +8, physical: +8, mentality: +8 }, outcomeSuccess: "지성과 체력을 모두 갖춘 차세대 6번 미드필더로 폭발 성장합니다!", outcomeFail: "체력 안배 실패로 잠시 슬럼프를 겪었습니다." },
          { text: "축구에 올인하기 위해 대학을 휴학하고 하부리그 임대를 자청한다.", successRate: 58, statChanges: { physical: +10, durability: +5 }, outcomeSuccess: "거친 실전 몸싸움을 조기에 체득합니다.", outcomeFail: "거친 태클에 발목을 다쳐 회복에 시간을 썼습니다." }
        ]
      },
      {
        age: 26, isMilestone: true,
        title: "트레블 결승전 결승골 & 74경기 무패 행진",
        context: "이스탄불 챔스 결승전 후반, 페널티 박스 밖에서 결정적인 오른발 슈팅 찬스가 왔습니다!",
        choices: [
          { text: "낮고 정확한 인사이드 킥으로 수비수 사이를 뚫고 결승골을 꽂는다!", reqStat: { vision: 75, technique: 65 }, successRate: 56, trophyWon: "챔피언스리그 우승", statChanges: { reputation: +30, mentality: +12 }, outcomeSuccess: "트레블 완성 결승골! 유로 2024 MVP와 함께 2024 발롱도르를 거머쥐는 발판을 마련합니다!", outcomeFail: "슈팅이 수비수 발에 맞고 굴절되어 아쉽게 골문을 외면했습니다." },
          { text: "안정적으로 측면으로 볼을 돌려 점유율을 지킨다.", successRate: 76, statChanges: { vision: +8 }, outcomeSuccess: "완벽한 경기 조율로 팀의 안정감을 더합니다.", outcomeFail: "패스 미스로 역습을 허용하며 진땀을 뺐습니다." }
        ]
      }
    ]
  }),

  benzema: buildBallonLegend({
    id: "benzema", name: "카림 벤제마", englishName: "Karim Benzema", birthYear: 1987,
    birthDate: "1987년 12월 19일", birthPlace: "프랑스 리옹 브롱 테라이용", nationality: "프랑스",
    position: "스트라이커", socialClass: "알제리 이민자 노동자 계급", parents: "알제리 출신 아버지(하피드), 어머니(와히다)",
    environmentDesc: "범죄율이 높던 리옹 외곽 테라이용 빈민가에서 9남매 중 한 명으로 자랐습니다. 어린 시절 덩치가 커 놀림받던 소년은 리옹 유스에서 독기를 품었습니다.",
    debutClub: "올랭피크 리옹", peakClub: "레알 마드리드",
    ballonDor: 1, matches: 890, goals: 475, assists: 210, championsLeague: 5, worldCup: 0, leagueTitles: 8,
    realTitle: "2022 발롱도르 수상자 & 베르나베우의 9번 예술가",
    initialTrait: { name: "완성형 연계 & 클러치 킬러", desc: "9번 스트라이커의 득점력과 10번 플레이메이커의 연계 능력을 동시에 갖춘 천재.", icon: "fa-solid fa-crown" },
    initialStats: { physical: 28, vision: 36, technique: 38, mentality: 30, durability: 28, reputation: 1 },
    customEvents: [
      {
        age: 17, isMilestone: true,
        title: "리옹 라커룸 연설과 1군 데뷔",
        context: "리옹 1군 선배들이 신인 신고식에서 웃고 있을 때, 17세 벤제마는 '웃지 마세요. 전 여러분의 자리를 빼앗으러 왔습니다'라고 선언합니다.",
        choices: [
          { text: "[당돌한 패기] 그대로 선배들에게 정면 도전장을 내밀고 득점으로 증명한다.", reqStat: { mentality: 38 }, successRate: 62, statChanges: { mentality: +10, reputation: +10, technique: +5 }, outcomeSuccess: "리옹을 4년 연속 우승으로 이끄는 괴물 공격수로 각성합니다!", outcomeFail: "선배들의 견제 속에 출전 기회를 얻는 데 시간이 걸렸습니다." },
          { text: "묵묵히 선배들의 장점을 흡수하며 연계 플레이를 갈고닦는다.", successRate: 78, statChanges: { vision: +8, technique: +5 }, outcomeSuccess: "완벽한 연계형 포워드의 기초를 다집니다." }
        ]
      },
      {
        age: 34, isMilestone: true,
        title: "챔피언스리그 기적의 연쇄 역전극 (PSG·첼시·맨시티 격파)",
        context: "34세의 나이에 오른손 붕대를 감고 챔스 토너먼트에서 연속 해트트릭을 작성할 절호의 기운이 감돕니다.",
        choices: [
          { text: "압도적인 결정력으로 15골을 폭격하며 2022 발롱도르를 확정짓는다!", reqStat: { technique: 78, mentality: 75 }, successRate: 54, trophyWon: "발롱도르", statChanges: { reputation: +35, mentality: +12 }, outcomeSuccess: "역대급 챔스 캐리! 34세의 나이에 당당히 발롱도르를 들어올립니다!", outcomeFail: "체력적 한계에 부딪혀 준결승에서 멈춰섰습니다." }
        ]
      }
    ]
  }),

  modric: buildBallonLegend({
    id: "modric", name: "루카 모드리치", englishName: "Luka Modrić", birthYear: 1985,
    birthDate: "1985년 9월 9일", birthPlace: "크로아티아 자다르 모드리치 마을", nationality: "크로아티아",
    position: "중앙 미드필더", socialClass: "전쟁 난민 출신 (극빈)", parents: "항공기 정비공 아버지(스티페), 방직공 어머니(라도이카)",
    environmentDesc: "6세 때 크로아티아 독립 전쟁이 발발해 친할아버지가 총살당하고, 자다르 난민 호텔 주차장에서 포탄 소리를 들으며 축구공을 찼던 전쟁 난민 소년.",
    debutClub: "디나모 자그레브", peakClub: "레알 마드리드",
    ballonDor: 1, matches: 930, goals: 105, assists: 170, championsLeague: 6, worldCup: 0, leagueTitles: 7,
    realTitle: "2018 발롱도르 수상자 (메날두 10년 양강 구도 종식)",
    initialTrait: { name: "아웃프런트 마법 & 전쟁을 이긴 심장", desc: "포탄 속에서도 꺾이지 않은 강철 멘탈과 360도 시야, 아웃사이드 킥의 달인.", icon: "fa-solid fa-chess-king" },
    initialStats: { physical: 20, vision: 42, technique: 38, mentality: 40, durability: 34, reputation: 1 },
    customEvents: [
      {
        age: 6, isMilestone: true, isCrisis: true,
        title: "[전쟁의 참화] 유고슬라비아 내전과 난민 호텔 생활",
        context: "산에서 염소를 치던 할아버지가 전쟁으로 희생되고 가족 모두 난민 호텔로 피신했습니다. 호텔 주차장에서 공을 차다 공습 경보가 울립니다.",
        historicalFact: "모드리치는 난민 호텔의 깨진 유리창을 피해가며 매일 벽에 공을 차 아웃프런트 감각을 익혔습니다.",
        choices: [
          { text: "공습이 잠잠해질 때마다 다시 주차장으로 나와 아웃사이드 패스를 연습한다.", successRate: 76, statChanges: { technique: +9, mentality: +10 }, outcomeSuccess: "전쟁의 공포를 축구에 대한 집념으로 이겨내며 불멸의 정신력을 얻습니다!", outcomeFail: "공습 경보로 훈련을 자주 중단해야 했습니다." },
          { text: "가족을 지키기 위해 동생들을 돌보며 차분히 상황을 살핀다.", successRate: 84, statChanges: { vision: +7, mentality: +7 }, outcomeSuccess: "주변 전체를 살피는 냉철한 시야가 일찍 트였습니다." }
        ]
      },
      {
        age: 15, isMilestone: true, isCrisis: true,
        title: "하이두크 스플리트 입단 탈락 ('너무 작고 마른 아이')",
        context: "고향 명문 구단이 '체격이 너무 왜소해 프로에서 못 뛴다'며 거절했습니다. 보스니아 1부 리그 거친 임대를 떠날지 고민합니다.",
        choices: [
          { text: "거칠기로 악명 높은 보스니아 리그로 임대를 떠나 성인들과 부딪힌다!", reqStat: { mentality: 45 }, successRate: 60, statChanges: { physical: +10, durability: +10, mentality: +10 }, outcomeSuccess: "보스니아 리그 최우수 선수상 수상! 왜소함을 완벽한 바디 밸런스로 승화합니다!", outcomeFail: "거친 태클에 시달리며 고전했으나 생존력을 길렀습니다." },
          { text: "체중 증량을 위해 개인 피지컬 트레이닝에 매진한다.", successRate: 72, statChanges: { physical: +8, durability: +6 }, outcomeSuccess: "탄탄한 하체 근육을 구축했습니다." }
        ]
      },
      {
        age: 32, isMilestone: true,
        title: "2018 러시아 월드컵 크로아티아 기적의 결승 진출",
        context: "인구 400만의 소국 크로아티아를 이끌고 3경기 연속 연장전 혈투 끝에 월드컵 결승에 올랐습니다. 메시와 호날두의 10년 양강을 깰 유일한 기회!",
        choices: [
          { text: "투혼의 120분 질주로 골든볼을 수상하고 2018 발롱도르를 거머쥔다!", reqStat: { vision: 80, mentality: 82 }, successRate: 54, trophyWon: "발롱도르", statChanges: { reputation: +38, mentality: +12 }, outcomeSuccess: "메날두 시대를 끊어낸 위대한 2018 발롱도르 수상!! (명성 +38)", outcomeFail: "대회 최고의 활약을 펼쳤으나 투표에서 근소한 차이로 밀렸습니다." },
          { text: "[운명 초월] 결승전 프랑스를 상대로 기적의 역전 우승컵까지 도전한다!", reqStat: { mentality: 88, technique: 85 }, successRate: 34, trophyWon: "월드컵 우승", statChanges: { reputation: +50 }, outcomeSuccess: "크로아티아 사상 첫 월드컵 우승!! 발롱도르와 월드컵을 동시에 석권한 신화가 탄생합니다!", outcomeFail: "아쉽게 준우승에 머물렀지만 대회 골든볼은 당신의 차지입니다." }
        ]
      }
    ]
  }),

  // === 2000s ===
  kaka: buildBallonLegend({
    id: "kaka", name: "카카", englishName: "Kaká", birthYear: 1982,
    birthDate: "1982년 4월 22일", birthPlace: "브라질 가마 (상파울루 성장)", nationality: "브라질",
    position: "공격형 미드필더", socialClass: "중상류층 전문직 가정", parents: "토목기사 아버지(보스쿠), 교사 어머니(시모니)",
    environmentDesc: "유복하고 독실한 가정에서 자랐으나, 18세 때 수영장 다이빙 사고로 척추가 골절되어 평생 하반신 마비 위기를 겪고 기적처럼 살아났습니다.",
    debutClub: "상파울루 FC", peakClub: "AC 밀란",
    ballonDor: 1, matches: 650, goals: 210, assists: 170, championsLeague: 1, worldCup: 1, leagueTitles: 4,
    realTitle: "2007 발롱도르 수상자 & 신을 품은 치달의 귀공자",
    initialTrait: { name: "우아한 폭풍 드리블", desc: "공을 치고 달릴 때 상대보다 오히려 빨라지는 경이로운 보폭과 슈팅력.", icon: "fa-solid fa-feather-pointed" },
    initialStats: { physical: 28, vision: 36, technique: 38, mentality: 34, durability: 20, reputation: 1 },
    customEvents: [
      {
        age: 18, isMilestone: true, isCrisis: true,
        title: "[치명적 위기] 수영장 다이빙 사고와 척추 골절",
        context: "휴가 중 수영장 바닥에 머리를 부딪혀 제6경추가 골절되었습니다! 의사는 '다시 걸을 수 있는 것만으로도 기적'이라 말합니다.",
        historicalFact: "카카는 기적처럼 마비 없이 완치되었고, 그 이후로 골을 넣을 때마다 하늘을 가리키며 신에게 감사하는 세레머니를 했습니다.",
        choices: [
          { text: "기적을 믿고 피눈물 나는 척추·코어 재활 훈련에 돌입한다.", reqStat: { mentality: 40 }, successRate: 62, statChanges: { durability: +12, mentality: +14 }, outcomeSuccess: "의학계도 놀란 완벽 회복! 더욱 강한 신념과 탄력을 얻었습니다!", outcomeFail: "회복이 더뎌 1년간 그라운드를 떠나 있어야 했습니다. (내구성 -6)" }
        ]
      },
      {
        age: 25, isMilestone: true,
        title: "2007 맨유전 두 수비수를 부딪히게 한 원더골 & 발롱도르",
        context: "올드 트래포드 원정 빅매치. 수비 두 명 사이를 치고 나가 챔스 우승과 2007 발롱도르를 조준합니다.",
        choices: [
          { text: "10골 득점왕과 함께 빅이어·발롱도르를 동시에 제패한다!", reqStat: { technique: 75, physical: 70 }, successRate: 56, trophyWon: "발롱도르", statChanges: { reputation: +30, technique: +8 }, outcomeSuccess: "메날두 시대 직전 최후의 발롱도르 황제 등극!!", outcomeFail: "접전 끝에 아쉽게 우승을 놓치며 다음 기회를 노립니다." }
        ]
      }
    ]
  }),

  cannavaro: buildBallonLegend({
    id: "cannavaro", name: "파비오 칸나바로", englishName: "Fabio Cannavaro", birthYear: 1973,
    birthDate: "1973년 9월 13일", birthPlace: "이탈리아 나폴리 푸오리그로타", nationality: "이탈리아",
    position: "센터백", socialClass: "서민 노동자 가정", parents: "은행원 아버지(파스콸레), 가정주부 어머니",
    environmentDesc: "나폴리 빈민가 골목에서 마라도나의 경기를 볼보이로 지켜보며 꿈을 키웠습니다. 176cm의 단신이라는 편견을 압도적 점프력으로 깼습니다.",
    debutClub: "SSC 나폴리", peakClub: "유벤투스 / 레알 마드리드",
    ballonDor: 1, matches: 790, goals: 20, assists: 15, championsLeague: 0, worldCup: 1, leagueTitles: 4,
    realTitle: "2006 발롱도르 수상자 & 축구 역사상 가장 위대한 수비수",
    initialTrait: { name: "베를린의 장벽 & 초인적 점프", desc: "176cm의 키로 195cm 공격수를 제압하는 완벽한 예측 수비와 서전트 점프.", icon: "fa-solid fa-shield-halved" },
    initialStats: { physical: 36, vision: 36, technique: 24, mentality: 40, durability: 34, reputation: 1 },
    customEvents: [
      {
        age: 16, isMilestone: true,
        title: "나폴리 볼보이 시절: 영웅 마라도나에게 가한 태클",
        context: "연습 경기 중 대선배 디에고 마라도나에게 거친 태클을 걸었다가 구단 관계자들의 불호령을 듣습니다. 하지만 마라도나가 웃으며 다가옵니다.",
        choices: [
          { text: "기죽지 않고 '공만 보고 찼습니다'라며 눈을 피하지 않는다.", successRate: 76, statChanges: { mentality: +10, reputation: +8 }, outcomeSuccess: "마라도나가 직접 자신의 축구화를 벗어 선물해주며 극찬합니다!", outcomeFail: "코치진의 주의를 받았지만 패기는 인정받았습니다." }
        ]
      },
      {
        age: 32, isMilestone: true,
        title: "2006 독일 월드컵: 7경기 필드골 0실점의 기적",
        context: "칼초폴리 스캔들로 이탈리아가 흔들리는 가운데 주장 완장을 차고 월드컵 4강·결승전을 치릅니다.",
        choices: [
          { text: "완벽한 대인 마크와 공중볼 장악으로 조국을 우승시키고 수비수 발롱도르를 쟁취한다!", reqStat: { physical: 78, mentality: 82 }, successRate: 52, trophyWon: "발롱도르", statChanges: { reputation: +38, physical: +8 }, outcomeSuccess: "역사상 극소수만 이룬 수비수 발롱도르 수상 및 월드컵 우승 달성!", outcomeFail: "승부차기 혈투 끝에 아쉽게 고개를 숙였습니다." }
        ]
      }
    ]
  }),

  ronaldinho: buildBallonLegend({
    id: "ronaldinho", name: "호나우지뉴", englishName: "Ronaldinho", birthYear: 1980,
    birthDate: "1980년 3월 21일", birthPlace: "브라질 포르투알레그리 빌라 노바", nationality: "브라질",
    position: "공격형 미드필더 / 윙어", socialClass: "극빈층 목조 판자촌", parents: "조선소 노동자 아버지(주앙), 간호조무사 어머니(미겔리나)",
    environmentDesc: "8살 때 아버지가 수영장에서 심장마비로 익사하는 비극을 겪었습니다. 집안에서 애완견 '봄봄'을 상대로 드리블하며 세상에 없는 마법을 연마했습니다.",
    debutClub: "그레미우", peakClub: "FC 바르셀로나",
    ballonDor: 1, matches: 720, goals: 265, assists: 215, championsLeague: 1, worldCup: 1, leagueTitles: 4,
    realTitle: "2005 발롱도르 수상자 & 축구를 예술로 만든 외계인",
    initialTrait: { name: "외계인의 플립플랩 & 축구의 환희", desc: "수비수조차 미소 짓게 만드는 예측 불가능한 노룩 패스와 발재간.", icon: "fa-solid fa-masks-theater" },
    initialStats: { physical: 26, vision: 40, technique: 48, mentality: 26, durability: 24, reputation: 2 },
    customEvents: [
      {
        age: 8, isMilestone: true, isCrisis: true,
        title: "[비극] 아버지의 갑작스런 별세와 홀로 남은 집안",
        context: "가장 든든했던 아버지가 사고로 세상을 떠나며 가족의 생계가 막막해졌습니다.",
        choices: [
          { text: "미소를 잃지 않고 집 안 거실에서 가구와 강아지를 제치며 세계 최고를 꿈꾼다.", successRate: 76, statChanges: { technique: +12, mentality: +8 }, outcomeSuccess: "훗날 유소년 경기에서 혼자 23골을 넣어 23-0 승리를 거두는 전설이 시작됩니다!", outcomeFail: "한동안 깊은 슬픔에 잠겨 축구를 쉬었습니다." }
        ]
      },
      {
        age: 25, isMilestone: true,
        title: "베르나베우 기립박수 & 2005 발롱도르",
        context: "적지 원정에서 원맨쇼 2골을 터뜨려 상대 관중들로부터 기립박수를 이끌어냈습니다. 동시에 전성기 유지 vs 파티 라이프 유혹이 다가옵니다.",
        choices: [
          { text: "환상적인 퍼포먼스로 발롱도르를 거머쥐고 자기관리까지 완벽히 챙긴다!", reqStat: { mentality: 68, technique: 82 }, successRate: 46, trophyWon: "발롱도르", statChanges: { reputation: +35, durability: +10 }, outcomeSuccess: "외계인의 마법에 10년간의 꾸준함까지 더해진 무결점 GOAT 후보로 진화합니다!!", outcomeFail: "발롱도르 수상 후 밤문화로 인해 전성기가 급격히 짧아지기 시작했습니다. (내구성 -10)" }
        ]
      }
    ]
  }),

  shevchenko: buildBallonLegend({
    id: "shevchenko", name: "안드리 셰우첸코", englishName: "Andriy Shevchenko", birthYear: 1976,
    birthDate: "1976년 9월 29일", birthPlace: "우크라이나 드비르키우슈치나", nationality: "우크라이나",
    position: "스트라이커", socialClass: "군인 가정 (방사능 피난민)", parents: "소련군 장교 아버지(미콜라), 어머니(류보우)",
    environmentDesc: "9살이던 1986년 체르노빌 원자력 발전소 폭발 사고가 발생해 방사능 낙진을 피해 고향을 떠나 버스로 피난해야 했습니다.",
    debutClub: "디나모 키이우", peakClub: "AC 밀란",
    ballonDor: 1, matches: 690, goals: 340, assists: 90, championsLeague: 1, worldCup: 0, leagueTitles: 7,
    realTitle: "2004 발롱도르 수상자 & 동유럽의 무결점 득점 기계",
    initialTrait: { name: "무결점 양발 피니셔", desc: "박스 안팎 어디서든 골망을 뚫는 차가운 킬러 본능.", icon: "fa-solid fa-crosshairs" },
    initialStats: { physical: 32, vision: 28, technique: 34, mentality: 34, durability: 28, reputation: 1 },
    customEvents: [
      {
        age: 9, isMilestone: true, isCrisis: true,
        title: "[재난] 체르노빌 원전 폭발과 긴급 대피",
        context: "1986년 4월, 체르노빌 원전이 폭발하며 온 마을에 대피령이 내려졌습니다.",
        choices: [
          { text: "피난지 아조프해 해변에서 폐활량을 기르며 축구로 공포를 잊는다.", successRate: 76, statChanges: { physical: +8, mentality: +9 }, outcomeSuccess: "방사능의 위기 속에서도 강철 같은 심폐 기능을 유지하며 키이우 유스로 복귀합니다!", outcomeFail: "환경 변화로 몸무게가 줄어 한동안 고생했습니다." }
        ]
      }
    ]
  }),

  nedved: buildBallonLegend({
    id: "nedved", name: "파벨 네드베드", englishName: "Pavel Nedvěd", birthYear: 1972,
    birthDate: "1972년 8월 30일", birthPlace: "체코슬로바키아 헤프", nationality: "체코",
    position: "미드필더", socialClass: "공산주의 체제 하 소도시 노동자 가정", parents: "석유화학 노동자 아버지, 어머니",
    environmentDesc: "냉전 시대 체코슬로바키아 시골 마을에서 5살 때부터 하루 10km를 달리며 두 개의 심장을 단련했습니다.",
    debutClub: "스파르타 프라하", peakClub: "유벤투스 FC",
    ballonDor: 1, matches: 680, goals: 155, assists: 130, championsLeague: 0, worldCup: 0, leagueTitles: 6,
    realTitle: "2003 발롱도르 수상자 & 지치지 않는 두 개의 심장",
    initialTrait: { name: "두 개의 심장 & 양발 캐논슈터", desc: "90분 내내 전력 질주하는 무한 체력과 양발 대포알 중거리 슛.", icon: "fa-solid fa-heart-pulse" },
    initialStats: { physical: 38, vision: 30, technique: 30, mentality: 42, durability: 38, reputation: 1 },
    customEvents: [
      {
        age: 17, isMilestone: true,
        title: "벨벳 혁명과 동구권 장벽 개방",
        context: "1989년 체코의 민주화 혁명과 함께 서유럽 빅리그로 진출할 문이 열렸습니다.",
        choices: [
          { text: "하루도 훈련을 쉬지 않는 성실함으로 빅클럽 스카우트의 레이더에 걸린다.", reqStat: { mentality: 45 }, successRate: 68, statChanges: { physical: +10, durability: +10, reputation: +12 }, outcomeSuccess: "체코의 철인으로 유럽 최정상 무대를 평정할 준비를 마쳤습니다!" }
        ]
      }
    ]
  }),

  ronaldo_r9: buildBallonLegend({
    id: "ronaldo_r9", name: "호나우두 (R9)", englishName: "Ronaldo Nazário", birthYear: 1976,
    birthDate: "1976년 9월 18일", birthPlace: "브라질 리우데자네이루 벤투 히베이루", nationality: "브라질",
    position: "스트라이커", socialClass: "극빈층 (하위 5%)", parents: "전화회사 직원 아버지(넬리우), 피자가게 점원 어머니(소니아)",
    environmentDesc: "돈이 없어 축구 테스트에 갈 버스비조차 못 낼 정도로 가난했고, 어머니는 가출한 아버지를 대신해 밤낮없이 피자 가게에서 일했습니다.",
    debutClub: "크루제이루", peakClub: "인테르 / 레알 마드리드",
    ballonDor: 2, matches: 615, goals: 414, assists: 105, championsLeague: 0, worldCup: 2, leagueTitles: 3,
    realTitle: "발롱도르 2회 수상자 & 인류 역사상 가장 파괴적인 페노메노",
    initialTrait: { name: "페노메노 (외계인 피지컬+스킬)", desc: "폭발적 가속력과 라스파도라, 팬텀 드리블을 동시에 쓰는 전무후무한 괴물.", icon: "fa-solid fa-bolt-lightning" },
    initialStats: { physical: 38, vision: 30, technique: 44, mentality: 30, durability: 16, reputation: 2 },
    customEvents: [
      {
        age: 14, isMilestone: true, isCrisis: true,
        title: "플라멩구 테스트 탈락: '왕복 버스비가 없다'",
        context: "어린 시절 동경하던 플라멩구 테스트에서 버스비가 없어 2차 테스트에 참석하지 못하고 쫓겨났습니다.",
        choices: [
          { text: "몇 시간을 걸어서라도 작은 풋살 클럽 상 크리스토방에 입단한다!", successRate: 74, statChanges: { mentality: +10, technique: +8, reputation: +8 }, outcomeSuccess: "자이르지뉴의 눈에 띄어 크루제이루로 직행! 17세에 58경기 59골을 터뜨립니다!", outcomeFail: "테스트 기회를 놓쳐 1년을 더 길거리에서 기다려야 했습니다." }
        ]
      },
      {
        age: 23, isMilestone: true, isCrisis: true,
        title: "[치명적 위기] 무릎 슬개건 완전 파열",
        context: "시속 35km의 속도를 무릎 인대가 버티지 못하고 두 차례나 끊어졌습니다. 의사는 '다시는 프로 축구를 못 할 수도 있다'고 진단합니다.",
        choices: [
          { text: "[운명 초월: 근력 밸런스 & 체중 조절] 무릎 부담을 줄이는 철저한 하체 밸런스 훈련으로 재활한다.", reqStat: { durability: 35, mentality: 65 }, successRate: 46, statChanges: { durability: +18, physical: +6 }, outcomeSuccess: "기적의 부활!! 부상 전 폭발력을 유지한 채 2002 월드컵 8골 득점왕과 발롱도르를 휩씁니다!", outcomeFail: "고질적인 무릎 통증과 갑상선 저하증을 안고 플레이스타일을 바꿔야 했습니다. (내구성 -12)" }
        ]
      }
    ]
  }),

  owen: buildBallonLegend({
    id: "owen", name: "마이클 오언", englishName: "Michael Owen", birthYear: 1979,
    birthDate: "1979년 12월 14일", birthPlace: "잉글랜드 체스터", nationality: "잉글랜드",
    position: "스트라이커", socialClass: "축구인 가정 (하위리그 선수 부친)", parents: "프로 축구선수 아버지(테리 오언), 어머니",
    environmentDesc: "웨일스 국경 인근의 작은 마을 하워던에서 자라며 10대 시절 이미 잉글랜드 전국구 학교 골 기록을 갈아치운 천재 스프린터.",
    debutClub: "리버풀 FC", peakClub: "리버풀 / 레알 마드리드",
    ballonDor: 1, matches: 480, goals: 222, assists: 50, championsLeague: 0, worldCup: 0, leagueTitles: 1,
    realTitle: "2001 발롱도르 수상자 & 18세 잉글랜드의 원더보이",
    initialTrait: { name: "순간 가속 & 원더보이", desc: "라인 브레이킹 후 2초 만에 골키퍼와 1:1을 만드는 번개 같은 스피드.", icon: "fa-solid fa-gauge-high" },
    initialStats: { physical: 36, vision: 28, technique: 32, mentality: 32, durability: 16, reputation: 2 },
    customEvents: [
      {
        age: 18, isMilestone: true,
        title: "1998 프랑스 월드컵 아르헨티나전 전설의 솔로 골",
        context: "18세 소년이 16강전 아르헨티나 수비를 혼자 제치고 구석에 꽂아넣었습니다. 전 세계가 뒤집어집니다.",
        choices: [
          { text: "과도한 연속 출전을 자제하고 햄스트링 근력을 보강하며 커리어를 관리한다.", reqStat: { durability: 30 }, successRate: 50, statChanges: { durability: +16, reputation: +22 }, outcomeSuccess: "고질적 햄스트링 부상을 피해 30대까지 전성기를 이어가는 완전체 공격수가 됩니다!", outcomeFail: "잦은 혹사로 19세에 햄스트링이 파열되며 스피드가 조금씩 줄어듭니다. (내구성 -10)" }
        ]
      }
    ]
  }),

  figo: buildBallonLegend({
    id: "figo", name: "루이스 피구", englishName: "Luís Figo", birthYear: 1972,
    birthDate: "1972년 11월 4일", birthPlace: "포르투갈 리스본 알마다", nationality: "포르투갈",
    position: "윙어", socialClass: "서민 노동자 가정", parents: "식료품점 노동자 아버지, 재봉사 어머니",
    environmentDesc: "리스본 남부 노동자 지구에서 자라며 스포르팅 유스 황금 세대(루이 코스타 등)를 이끌고 세계 최고 윙어로 성장했습니다.",
    debutClub: "스포르팅 CP", peakClub: "FC 바르셀로나 / 레알 마드리드",
    ballonDor: 1, matches: 790, goals: 138, assists: 220, championsLeague: 1, worldCup: 0, leagueTitles: 8,
    realTitle: "2000 발롱도르 수상자 & 금단의 이적을 감행한 포르투갈 황금세대 리더",
    initialTrait: { name: "크로스의 지배자 & 1:1 드리블", desc: "우측 측면을 완전히 지배하는 정교한 컷백과 날카로운 크로스.", icon: "fa-solid fa-arrows-left-right" },
    initialStats: { physical: 28, vision: 36, technique: 38, mentality: 34, durability: 32, reputation: 1 },
    customEvents: [
      {
        age: 27, isMilestone: true, isCrisis: true,
        title: "[금단의 이적] 라이벌 구단 레알 마드리드의 파격 영입 제안",
        context: "플로렌티노 페레스 레알 회장 후보가 역대 최고 이적료 바이아웃을 제시했습니다. 배신자가 될 것인가, 의리를 지킬 것인가?",
        choices: [
          { text: "[역사적 선택] 거액의 제안과 갈락티코의 중심을 택해 레알 마드리드로 이적한다.", successRate: 64, forceTransferClub: "레알 마드리드", trophyWon: "발롱도르", statChanges: { reputation: +25, mentality: +10 }, outcomeSuccess: "엄청난 야유와 압박감 속에서도 2000 발롱도르와 챔스 우승을 거머쥐었습니다!", outcomeFail: "초반 거센 비난과 부진으로 적응에 고전했습니다." },
          { text: "[운명 개척] 현재 클럽에 종신 충성을 선언하며 레전드로 남는다.", successRate: 72, statChanges: { mentality: +14, reputation: +18 }, outcomeSuccess: "구단의 영원한 캡틴으로 추앙받으며 새로운 역사를 씁니다!" }
        ]
      }
    ]
  }),

  rivaldo: buildBallonLegend({
    id: "rivaldo", name: "히바우두", englishName: "Rivaldo", birthYear: 1972,
    birthDate: "1972년 4월 19일", birthPlace: "브라질 헤시피 파울리스타", nationality: "브라질",
    position: "공격형 미드필더", socialClass: "극빈층 빈민가 (하위 2%)", parents: "노동자 아버지(호밀두), 어머니(마를루시)",
    environmentDesc: "극심한 영양실조로 인해 어린 시절 치아가 여러 개 빠지고 다리가 구부러지는 구루병을 앓았으며, 16세 때 아버지가 버스에 치여 사망했습니다.",
    debutClub: "산타 크루즈", peakClub: "FC 바르셀로나",
    ballonDor: 1, matches: 740, goals: 350, assists: 130, championsLeague: 1, worldCup: 1, leagueTitles: 6,
    realTitle: "1999 발롱도르 수상자 & 굶주림을 이긴 악마의 왼발",
    initialTrait: { name: "악마의 왼발 오버헤드킥", desc: "어떤 자세에서도 골문 구석을 찌르는 기괴하고도 완벽한 왼발 탄력.", icon: "fa-solid fa-fire-flame-curved" },
    initialStats: { physical: 22, vision: 36, technique: 42, mentality: 40, durability: 28, reputation: 1 },
    customEvents: [
      {
        age: 16, isMilestone: true, isCrisis: true,
        title: "[비극] 영양실조의 소년과 아버지의 교통사고 사망",
        context: "구단까지 걸어 다니며 배고픔을 견디던 중 아버지가 세상을 떠났습니다. 축구를 그만두고 일터로 나가야 할 위기!",
        choices: [
          { text: "아버지의 영정 앞에서 세계 최고의 왼발이 되겠다고 맹세하며 계속 뛴다.", reqStat: { mentality: 42 }, successRate: 68, statChanges: { mentality: +14, technique: +8 }, outcomeSuccess: "굶주림의 한을 왼발에 담아 유럽 최고 무대로 날아오릅니다!", outcomeFail: "생계 때문에 한동안 공장에서 일하며 축구를 병행해야 했습니다." }
        ]
      }
    ]
  }),

  zidane: buildBallonLegend({
    id: "zidane", name: "지네딘 지단", englishName: "Zinedine Zidane", birthYear: 1972,
    birthDate: "1972년 6월 23일", birthPlace: "프랑스 마르세유 라 카스텔란", nationality: "프랑스",
    position: "공격형 미드필더", socialClass: "알제리 이민자 게토 빈민가", parents: "창고 관리인 아버지(스마일), 주부 어머니(말리카)",
    environmentDesc: "높은 실업률과 범죄로 악명 높던 마르세유 이민자 공공주택 단지 라 카스텔란. 콘크리트 광장 타르타네에서 발재간을 갈고닦았습니다.",
    debutClub: "AS 칸", peakClub: "유벤투스 / 레알 마드리드",
    ballonDor: 1, matches: 790, goals: 156, assists: 185, championsLeague: 1, worldCup: 1, leagueTitles: 3,
    realTitle: "1998 발롱도르 수상자 & 중원의 마에스트로 아트 사커의 상징",
    initialTrait: { name: "마르세유 턴 & 아트 사커 지배자", desc: "우아한 볼 터치와 360도 회전 탈압박, 결승전에 가장 강한 남자.", icon: "fa-solid fa-wand-sparkles" },
    initialStats: { physical: 28, vision: 42, technique: 44, mentality: 34, durability: 30, reputation: 1 },
    customEvents: [
      {
        age: 26, isMilestone: true,
        title: "1998 프랑스 월드컵 결승전 브라질전 헤더 멀티골",
        context: "파리 생드니 스타드 드 프랑스. 결승전 코너킥 상황에서 호나우두의 브라질을 무너뜨릴 절호의 기회가 옵니다.",
        choices: [
          { text: "정확한 헤더 두 방으로 프랑스의 사상 첫 월드컵 우승과 발롱도르를 동시 쟁취한다!", reqStat: { vision: 70, technique: 72 }, successRate: 56, trophyWon: "월드컵 우승", statChanges: { reputation: +35, mentality: +10 }, outcomeSuccess: "전설의 탄생! 프랑스 영웅으로 등극하며 1998 발롱도르까지 석권합니다!", outcomeFail: "아쉽게 골대를 빗나가며 접전 끝에 우승을 놓쳤습니다." }
        ]
      },
      {
        age: 34, isMilestone: true, isCrisis: true,
        title: "[운명의 분기] 2006 독일 월드컵 결승전 마테라치의 도발",
        context: "연장 후반, 이탈리아 수비수 마테라치가 가족을 모욕하는 발언을 내뱉습니다. 피가 거꾸로 솟습니다!",
        choices: [
          { text: "[운명 초월: 냉정함 유지] 분노를 삼키고 연장 막판 결승골 또는 승부차기로 응징한다!", reqStat: { mentality: 82 }, successRate: 46, trophyWon: "월드컵 우승", statChanges: { reputation: +40, mentality: +15 }, outcomeSuccess: "박치기 퇴장 대신 승부차기 성공으로 월드컵 2회 우승의 신화를 완성합니다!!", outcomeFail: "마테라치의 도발에 넘어가 가슴을 박치기하고 레드카드 퇴장... 황혼의 비극을 남겼습니다." },
          { text: "[역사적 선택] 분노의 박치기로 존엄성을 지키고 그라운드를 떠난다.", successRate: 78, statChanges: { reputation: +5, mentality: -5 }, outcomeSuccess: "월드컵 트로피를 눈앞에 두고 퇴장당하며 축구 역사상 가장 강렬한 장면을 남깁니다." }
        ]
      }
    ]
  }),

  // === 1990s ===
  sammer: buildBallonLegend({
    id: "sammer", name: "마티아스 잠머", englishName: "Matthias Sammer", birthYear: 1967,
    birthDate: "1967년 9월 5일", birthPlace: "동독 드레스덴", nationality: "독일",
    position: "리베로 / 수비수", socialClass: "동독 체제 하 축구인 가정", parents: "축구 감독 아버지(클라우스 잠머)",
    environmentDesc: "베를린 장벽 붕괴 전 동독 드레스덴에서 자라며 국가대표로 활약하다가, 통일 독일의 초대 리베로 에이스가 되었습니다.",
    debutClub: "디나모 드레스덴", peakClub: "보루시아 도르트문트",
    ballonDor: 1, matches: 450, goals: 85, assists: 60, championsLeague: 1, worldCup: 0, leagueTitles: 5,
    realTitle: "1996 발롱도르 수상자 & 통일 독일 최후의 리베로",
    initialTrait: { name: "공격적 리베로", desc: "최후방에서부터 경기 전체를 조율하고 직접 골까지 넣는 스위퍼.", icon: "fa-solid fa-shield" },
    initialStats: { physical: 34, vision: 38, technique: 30, mentality: 42, durability: 26, reputation: 1 },
    customEvents: []
  }),

  weah: buildBallonLegend({
    id: "weah", name: "조지 웨아", englishName: "George Weah", birthYear: 1966,
    birthDate: "1966년 10월 1일", birthPlace: "라이베리아 몬로비아 클라라 타운", nationality: "라이베리아",
    position: "스트라이커", socialClass: "아프리카 최빈국 슬럼가 (하위 1%)", parents: "정비공 아버지(윌리엄), 노점상 어머니(안나)",
    environmentDesc: "전기조차 들어오지 않는 라이베리아 클라라 타운 판자촌에서 할머니 손에 자라며, 내전을 피해 축구 하나만으로 유럽 무대로 날아올랐습니다.",
    debutClub: "AS 모나코", peakClub: "AC 밀란",
    ballonDor: 1, matches: 600, goals: 265, assists: 80, championsLeague: 0, worldCup: 0, leagueTitles: 4,
    realTitle: "1995 발롱도르 수상자 (아프리카 역사상 유일무이한 수상자 & 훗날 대통령)",
    initialTrait: { name: "검은 표범의 단독 질주", desc: "자기 진영에서 상대 페널티 박스까지 80m를 혼자 밀고 들어가는 파괴력.", icon: "fa-solid fa-paw" },
    initialStats: { physical: 40, vision: 28, technique: 36, mentality: 38, durability: 34, reputation: 1 },
    customEvents: [
      {
        age: 21, isMilestone: true,
        title: "아르센 벵거 감독의 부름과 프랑스 AS 모나코 입성",
        context: "아프리카 변방 카메룬 리그에서 뛰던 무명 청년에게 유럽의 명장 아르센 벵거가 편지를 보냈습니다.",
        choices: [
          { text: "유럽의 차가운 편견에 맞서 벵거의 지도를 받으며 폭발적으로 성장한다.", reqStat: { physical: 45 }, successRate: 66, forceTransferClub: "AS 모나코", statChanges: { physical: +10, technique: +10, reputation: +15 }, outcomeSuccess: "1995년 비유럽 최초·아프리카 유일의 발롱도르 수상자로 역사를 새로 씁니다!", outcomeFail: "유럽 적응에 다소 시간이 걸려 임대를 다녀와야 했습니다." }
        ]
      }
    ]
  }),

  stoichkov: buildBallonLegend({
    id: "stoichkov", name: "흐리스토 스토이치코프", englishName: "Hristo Stoichkov", birthYear: 1966,
    birthDate: "1966년 2월 8일", birthPlace: "불가리아 플로브디프", nationality: "불가리아",
    position: "포워드", socialClass: "동구권 공산정권 노동자 가정", parents: "공장 노동자 부모님",
    environmentDesc: "불가리아에서 다혈질 성격으로 심판과 싸워 영구 제명 징계까지 받았던 문제아가, 크루이프의 바르샤 드림팀을 만나 폭발했습니다.",
    debutClub: "CSKA 소피아", peakClub: "FC 바르셀로나",
    ballonDor: 1, matches: 580, goals: 280, assists: 110, championsLeague: 1, worldCup: 0, leagueTitles: 8,
    realTitle: "1994 발롱도르 수상자 & 94 월드컵 불가리아 4강 신화의 주역",
    initialTrait: { name: "불타는 투견 & 면도날 왼발", desc: "누구 앞에서도 물러서지 않는 야생의 투지와 강력한 왼발 슈팅.", icon: "fa-solid fa-fire" },
    initialStats: { physical: 34, vision: 30, technique: 36, mentality: 36, durability: 32, reputation: 1 },
    customEvents: []
  }),

  baggio: buildBallonLegend({
    id: "baggio", name: "로베르토 바조", englishName: "Roberto Baggio", birthYear: 1967,
    birthDate: "1967년 2월 18일", birthPlace: "이탈리아 칼도뇨", nationality: "이탈리아",
    position: "세컨드 스트라이커", socialClass: "소도시 다자녀 노동자 가정 (8남매 중 여섯째)", parents: "아버지(피오린도), 어머니(마틸데)",
    environmentDesc: "18세에 무릎 십자인대와 반월판이 모두 파열되어 220바늘을 꿰매며 진통제 없이는 걷지 못했던 '판타지스타'.",
    debutClub: "피오렌티나", peakClub: "유벤투스 / AC 밀란",
    ballonDor: 1, matches: 643, goals: 291, assists: 120, championsLeague: 0, worldCup: 0, leagueTitles: 2,
    realTitle: "1993 발롱도르 수상자 & 비운의 말총머리 천재 판타지스타",
    initialTrait: { name: "판타지스타의 마법", desc: "무릎의 고통을 잊게 만드는 천상의 프리킥과 드리블 예술.", icon: "fa-solid fa-star" },
    initialStats: { physical: 22, vision: 42, technique: 44, mentality: 38, durability: 14, reputation: 1 },
    customEvents: [
      {
        age: 18, isMilestone: true, isCrisis: true,
        title: "[치명적 위기] 220바늘 무릎 대수술과 선수 생명 위기",
        context: "피오렌티나 이적 직전 무릎이 산산조각 나 14kg이 빠졌습니다. 의사는 은퇴를 권합니다.",
        choices: [
          { text: "불교 명상과 지옥의 재활을 통해 한쪽 다리로라도 다시 뛴다!", reqStat: { mentality: 42 }, successRate: 58, statChanges: { mentality: +15, durability: +10 }, outcomeSuccess: "기적의 복귀 후 1993 발롱도르 수상자로 우뚝 섭니다!", outcomeFail: "재활이 길어지며 2년간 그라운드에 서지 못했습니다. (내구성 -6)" }
        ]
      },
      {
        age: 27, isMilestone: true, isCrisis: true,
        title: "[운명의 결전] 1994 미국 월드컵 결승 브라질전 승부차기",
        context: "혼자 힘으로 이탈리아를 결승에 올린 바조. 마지막 5번 키커로 섰습니다. 다리에 쥐가 납니다.",
        choices: [
          { text: "[운명 초월] 공 밑을 깎아 차지 않고 침착하게 골대 중앙 낮게 밀어넣는다!", reqStat: { mentality: 82, durability: 45 }, successRate: 45, trophyWon: "월드컵 우승", statChanges: { reputation: +45 }, outcomeSuccess: "골망을 흔들며 우승 희망을 되살리고 이탈리아를 정상으로 이끕니다!!", outcomeFail: "슈팅이 허공으로 높이 솟구칩니다... 고개를 떨군 뒷모습이 역사의 비극이 됩니다." }
        ]
      }
    ]
  }),

  papin: buildBallonLegend({
    id: "papin", name: "장피에르 파팽", englishName: "Jean-Pierre Papin", birthYear: 1963,
    birthDate: "1963년 11월 5일", birthPlace: "프랑스 불로뉴쉬르메르", nationality: "프랑스",
    position: "스트라이커", socialClass: "중하위권 가정", parents: "아마추어 축구선수 아버지",
    environmentDesc: "타고난 발리슛('파피나드') 하나로 마르세유와 프랑스 리그를 5년 연속 득점왕으로 폭격한 골잡이.",
    debutClub: "올랭피크 드 마르세유", peakClub: "올랭피크 마르세유 / AC 밀란",
    ballonDor: 1, matches: 570, goals: 340, assists: 65, championsLeague: 1, worldCup: 0, leagueTitles: 6,
    realTitle: "1991 발롱도르 수상자 & 환상 발리슛의 대명사",
    initialTrait: { name: "파피나드 논스톱 발리", desc: "공중에 뜬 공을 원터치로 골문 구석에 꽂는 발리슛 스페셜리스트.", icon: "fa-solid fa-meteor" },
    initialStats: { physical: 32, vision: 28, technique: 36, mentality: 34, durability: 30, reputation: 1 },
    customEvents: []
  }),

  matthaus: buildBallonLegend({
    id: "matthaus", name: "로타어 마테우스", englishName: "Lothar Matthäus", birthYear: 1961,
    birthDate: "1961년 3월 21일", birthPlace: "서독 에를랑겐", nationality: "독일",
    position: "중앙 미드필더 / 리베로", socialClass: "서민 직장인 가정", parents: "가정관리인 아버지, 어머니",
    environmentDesc: "마라도나가 '내 생애 가장 위대한 라이벌'이라 칭송했던 독일 전차군단의 엔진.",
    debutClub: "묀헨글라트바흐", peakClub: "바이에른 뮌헨 / 인테르",
    ballonDor: 1, matches: 780, goals: 205, assists: 120, championsLeague: 0, worldCup: 1, leagueTitles: 8,
    realTitle: "1990 발롱도르 수상자 & 전차군단 독일의 불멸의 주장",
    initialTrait: { name: "전차의 엔진 & 대포알 슈팅", desc: "공수 양면을 지배하는 박스 투 박스 활동량과 카리스마.", icon: "fa-solid fa-gears" },
    initialStats: { physical: 38, vision: 34, technique: 32, mentality: 42, durability: 38, reputation: 1 },
    customEvents: []
  }),

  // === 1970s ~ 1980s ===
  van_basten: buildBallonLegend({
    id: "van_basten", name: "마르코 반 바스텐", englishName: "Marco van Basten", birthYear: 1964,
    birthDate: "1964년 10월 31일", birthPlace: "네덜란드 위트레흐트", nationality: "네덜란드",
    position: "스트라이커", socialClass: "중산층 가정", parents: "축구선수 아버지(요프), 어머니",
    environmentDesc: "18세에 이미 의사로부터 '연골이 다 닳아 축구를 그만둬야 한다'는 선고를 받았으나, 기적처럼 버티며 28세까지 발롱도르 3회를 휩쓴 백조.",
    debutClub: "AFC 아약스", peakClub: "AC 밀란",
    ballonDor: 3, matches: 373, goals: 277, assists: 80, championsLeague: 2, worldCup: 0, leagueTitles: 6,
    realTitle: "발롱도르 3회 수상자 & 불꽃처럼 타오른 우트레흐트의 백조",
    initialTrait: { name: "완벽한 스트라이커의 교과서", desc: "발리·헤더·드리블 어떤 흠도 없는 9번의 완성형.", icon: "fa-solid fa-dove" },
    initialStats: { physical: 34, vision: 32, technique: 44, mentality: 34, durability: 14, reputation: 2 },
    customEvents: [
      {
        age: 24, isMilestone: true,
        title: "유로 88 결승전 소련전 0도 각도 환상 발리골",
        context: "오른쪽 사각지대에서 날아온 크로스. 누구도 슈팅을 예상하지 못한 각도에서 반 바스텐이 날아오릅니다.",
        choices: [
          { text: "역사에 영원히 박제될 논스톱 대각선 발리슛을 꽂아넣는다!", reqStat: { technique: 72 }, successRate: 58, statChanges: { reputation: +32, technique: +10 }, outcomeSuccess: "네덜란드 사상 첫 메이저 우승 & 발롱도르 3연패 신화의 서막!", outcomeFail: "아쉽게 발에 빗맞아 골대를 벗어났습니다." }
        ]
      },
      {
        age: 28, isMilestone: true, isCrisis: true,
        title: "[치명적 위기] 발목 연골 완전 마모: 28세 조기 은퇴 위기",
        context: "수많은 백태클과 누적된 발목 수술로 더 이상 걸을 수조차 없는 지경입니다.",
        choices: [
          { text: "[운명 초월: 조기 휴식 및 최신 치료] 1년간 안식년을 갖고 발목 연골 이식에 도전한다!", reqStat: { durability: 42, mentality: 70 }, successRate: 38, statChanges: { durability: +22, reputation: +15 }, outcomeSuccess: "기적의 부활!! 28세 은퇴 비극을 피하고 35세까지 뛰며 발롱도르 4~5회까지 노립니다!!", outcomeFail: "끝내 발목이 회복되지 않아 심각한 부상 후유증에 시달렸습니다. (내구성 -18)" }
        ]
      }
    ]
  }),

  gullit: buildBallonLegend({
    id: "gullit", name: "루드 굴리트", englishName: "Ruud Gullit", birthYear: 1962,
    birthDate: "1962년 9월 1일", birthPlace: "네덜란드 암스테르담", nationality: "네덜란드",
    position: "미드필더 / 포워드", socialClass: "서민 이민자 가정", parents: "수리남 출신 아버지, 네덜란드인 어머니",
    environmentDesc: "암스테르담 요르단 지구 길거리에서 레이카르트와 함께 공을 차며 자란 레게머리 만능 전사.",
    debutClub: "하를럼 / 페예노르트", peakClub: "AC 밀란",
    ballonDor: 1, matches: 620, goals: 215, assists: 135, championsLeague: 2, worldCup: 0, leagueTitles: 7,
    realTitle: "1987 발롱도르 수상자 & 밀란 제너레이션 검은 튤립",
    initialTrait: { name: "검은 튤립 올라운더", desc: "전 포지션을 최고 수준으로 소화하는 압도적 신체 능력.", icon: "fa-solid fa-crown" },
    initialStats: { physical: 40, vision: 34, technique: 34, mentality: 34, durability: 34, reputation: 1 },
    customEvents: []
  }),

  belanov: buildBallonLegend({
    id: "belanov", name: "이고르 벨라노프", englishName: "Igor Belanov", birthYear: 1960,
    birthDate: "1960년 9월 25일", birthPlace: "우크라이나 오데사", nationality: "소련/우크라이나",
    position: "포워드", socialClass: "노동자 가정 (16세 부친 사망)", parents: "자동차 정비공 아버지, 어머니",
    environmentDesc: "16세에 아버지를 여의고 오데사 항구 건설 현장에서 벽돌공으로 일하며 축구 꿈을 이어갔습니다.",
    debutClub: "체르노모레츠 오데사", peakClub: "디나모 키이우",
    ballonDor: 1, matches: 450, goals: 145, assists: 70, championsLeague: 0, worldCup: 0, leagueTitles: 2,
    realTitle: "1986 발롱도르 수상자 & 로바노프스키의 화살",
    initialTrait: { name: "오데사의 폭발적 로켓", desc: "폭풍 같은 역습 스피드와 강력한 중거리 슛.", icon: "fa-solid fa-rocket" },
    initialStats: { physical: 38, vision: 26, technique: 30, mentality: 34, durability: 30, reputation: 1 },
    customEvents: []
  }),

  platini: buildBallonLegend({
    id: "platini", name: "미셸 플라티니", englishName: "Michel Platini", birthYear: 1955,
    birthDate: "1955년 6월 21일", birthPlace: "프랑스 뵈프", nationality: "프랑스",
    position: "공격형 미드필더", socialClass: "이탈리아계 이민자 가정", parents: "수학 교사 겸 축구 감독 아버지(알도)",
    environmentDesc: "17세 메츠 유스 입단 테스트에서 '폐활량 부족 및 심장 약화' 판정으로 탈락한 뒤 아버지가 코치로 있던 낭시에서 반전을 썼습니다.",
    debutClub: "AS 낭시", peakClub: "유벤투스 FC",
    ballonDor: 3, matches: 580, goals: 312, assists: 170, championsLeague: 1, worldCup: 0, leagueTitles: 3,
    realTitle: "역사상 최초 발롱도르 3연패 (1983~1985) & 프랑스 축구의 제왕",
    initialTrait: { name: "프리킥의 신 & 넘버 10", desc: "미드필더임에도 매 시즌 득점왕을 차지하는 창조성과 프리킥 마법.", icon: "fa-solid fa-hat-wizard" },
    initialStats: { physical: 20, vision: 44, technique: 42, mentality: 36, durability: 24, reputation: 1 },
    customEvents: [
      {
        age: 17, isMilestone: true, isCrisis: true,
        title: "[시련] FC 메츠 테스트 탈락 (폐활량 부족 판정)",
        context: "스피로미터 폐활량 검사에서 실신해 프로 구단 테스트에서 탈락 통보를 받았습니다.",
        choices: [
          { text: "낭시 리저브팀에서부터 킥 정밀도와 시야를 극한으로 갈고닦아 복수한다.", reqStat: { vision: 42 }, successRate: 66, statChanges: { vision: +12, technique: +10, durability: +6 }, outcomeSuccess: "메츠전 데뷔와 함께 프랑스 1부 리그를 폭격하며 빅클럽으로 날아오릅니다!", outcomeFail: "체력적 약점으로 인해 1군 정착이 1년 늦어졌습니다." }
        ]
      }
    ]
  }),

  rossi: buildBallonLegend({
    id: "rossi", name: "파올로 로시", englishName: "Paolo Rossi", birthYear: 1956,
    birthDate: "1956년 9월 23일", birthPlace: "이탈리아 프라토", nationality: "이탈리아",
    position: "스트라이커", socialClass: "중산층 가정", parents: "아버지(비토리오), 어머니",
    environmentDesc: "23세 때 승부조작(토토네로) 스캔들에 휘말려 2년간 출전 정지를 당했다가, 출소 직후 1982 월드컵에 출전해 브라질을 무너뜨렸습니다.",
    debutClub: "비첸차", peakClub: "유벤투스 FC",
    ballonDor: 1, matches: 390, goals: 160, assists: 45, championsLeague: 1, worldCup: 1, leagueTitles: 2,
    realTitle: "1982 발롱도르 수상자 & 82 월드컵 기적의 해트트릭 영웅",
    initialTrait: { name: "골 냄새를 맡는 여우", desc: "수비수 뒤에서 0.1초 빠르게 나타나는 위치 선정의 천재.", icon: "fa-solid fa-eye" },
    initialStats: { physical: 24, vision: 38, technique: 32, mentality: 34, durability: 26, reputation: 1 },
    customEvents: []
  }),

  rummenigge: buildBallonLegend({
    id: "rummenigge", name: "카를하인츠 루메니게", englishName: "Karl-Heinz Rummenigge", birthYear: 1955,
    birthDate: "1955년 9월 25일", birthPlace: "서독 리프슈타트", nationality: "독일",
    position: "포워드", socialClass: "중산층", parents: "아버지(하인리히)",
    environmentDesc: "19세에 바이에른 뮌헨에 입단해 베켄바워, 뮐러와 함께 유럽을 지배하고 두 번의 발롱도르를 연속 수상했습니다.",
    debutClub: "바이에른 뮌헨", peakClub: "바이에른 뮌헨 / 인테르",
    ballonDor: 2, matches: 560, goals: 270, assists: 95, championsLeague: 2, worldCup: 0, leagueTitles: 2,
    realTitle: "발롱도르 2연패 (1980~1981) & 바이에른의 황제",
    initialTrait: { name: "파워 드리블러", desc: "거친 몸싸움도 뚫고 들어가는 독일식 돌파력.", icon: "fa-solid fa-hammer" },
    initialStats: { physical: 36, vision: 30, technique: 36, mentality: 36, durability: 32, reputation: 1 },
    customEvents: []
  }),

  keegan: buildBallonLegend({
    id: "keegan", name: "케빈 키건", englishName: "Kevin Keegan", birthYear: 1951,
    birthDate: "1951년 2월 14일", birthPlace: "잉글랜드 암소프", nationality: "잉글랜드",
    position: "포워드", socialClass: "탄광촌 노동자 가정", parents: "광부 아버지(조셉)",
    environmentDesc: "요크셔 탄광촌에서 173cm의 작은 키 때문에 숱하게 거절당했으나, 빌 샹클리의 리버풀에 입단해 잉글랜드 최고의 슈퍼스타가 되었습니다.",
    debutClub: "리버풀 FC", peakClub: "리버풀 / 함부르크 SV",
    ballonDor: 2, matches: 670, goals: 245, assists: 130, championsLeague: 1, worldCup: 0, leagueTitles: 4,
    realTitle: "발롱도르 2연패 (1978~1979) & 마이티 마우스",
    initialTrait: { name: "마이티 마우스", desc: "작은 체구에도 지칠 줄 모르는 투지와 리더십.", icon: "fa-solid fa-bolt" },
    initialStats: { physical: 30, vision: 32, technique: 36, mentality: 42, durability: 36, reputation: 1 },
    customEvents: []
  }),

  simonsen: buildBallonLegend({
    id: "simonsen", name: "알란 시몬센", englishName: "Allan Simonsen", birthYear: 1952,
    birthDate: "1952년 12월 15일", birthPlace: "덴마크 바일레", nationality: "덴마크",
    position: "포워드", socialClass: "소도시 서민 가정", parents: "아버지(에곤)",
    environmentDesc: "덴마크 작은 도시 바일레에서 나와 165cm의 단신으로 독일 분데스리가와 바르셀로나를 정복한 북유럽 유일의 발롱도르 수상자.",
    debutClub: "바일레 BK", peakClub: "묀헨글라트바흐 / 바르셀로나",
    ballonDor: 1, matches: 520, goals: 215, assists: 100, championsLeague: 0, worldCup: 0, leagueTitles: 5,
    realTitle: "1977 발롱도르 수상자 & 북유럽 유일의 수상자",
    initialTrait: { name: "덴마크의 작은 거인", desc: "민첩한 드리블과 침착한 결정력.", icon: "fa-solid fa-feather" },
    initialStats: { physical: 22, vision: 34, technique: 38, mentality: 34, durability: 32, reputation: 1 },
    customEvents: []
  }),

  blokhin: buildBallonLegend({
    id: "blokhin", name: "올레흐 블로힌", englishName: "Oleh Blokhin", birthYear: 1952,
    birthDate: "1952년 11월 5일", birthPlace: "우크라이나 키이우", nationality: "소련/우크라이나",
    position: "포워드", socialClass: "육상선수 가정", parents: "내무부 장교 아버지, 육상선수 어머니(예카테리나)",
    environmentDesc: "소련 5종 경기 국가대표 어머니에게서 100m 11초대의 폭발적인 육상 스프린트 유전자를 물려받았습니다.",
    debutClub: "디나모 키이우", peakClub: "디나모 키이우",
    ballonDor: 1, matches: 580, goals: 266, assists: 90, championsLeague: 0, worldCup: 0, leagueTitles: 8,
    realTitle: "1975 발롱도르 수상자 & 소련 축구의 영원한 상징",
    initialTrait: { name: "100m 스프린터의 혈통", desc: "수비라인을 단숨에 붕괴시키는 왼발 드리블 폭주.", icon: "fa-solid fa-person-running" },
    initialStats: { physical: 40, vision: 28, technique: 34, mentality: 32, durability: 36, reputation: 1 },
    customEvents: []
  }),

  beckenbauer: buildBallonLegend({
    id: "beckenbauer", name: "프란츠 베켄바워", englishName: "Franz Beckenbauer", birthYear: 1945,
    birthDate: "1945년 9월 11일", birthPlace: "독일 뮌헨 기징", nationality: "독일",
    position: "리베로 / 수비수", socialClass: "2차 대전 직후 폐허 속 노동자 가정", parents: "우체국 직원 아버지(프란츠 시니어), 어머니",
    environmentDesc: "2차 세계대전 종전 직후 폭격으로 무너진 뮌헨 폐허 속에서 태어났습니다. 13세 유스 결승에서 상대 선수에게 뺨을 맞고 뮌헨 1860 대신 바이에른 행을 택했습니다.",
    debutClub: "바이에른 뮌헨", peakClub: "바이에른 뮌헨",
    ballonDor: 2, matches: 750, goals: 109, assists: 130, championsLeague: 3, worldCup: 1, leagueTitles: 5,
    realTitle: "발롱도르 2회 수상자 & 축구의 황제 (Der Kaiser)",
    initialTrait: { name: "황제 리베로의 창시자", desc: "수비와 공격을 완벽히 연결하는 축구의 패러다임 창조자.", icon: "fa-solid fa-chess-queen" },
    initialStats: { physical: 34, vision: 44, technique: 36, mentality: 42, durability: 36, reputation: 2 },
    customEvents: [
      {
        age: 13, isMilestone: true,
        title: "[운명의 뺨 한 대] 1860 뮌헨 vs 바이에른 뮌헨",
        context: "원래 동경하던 명문 1860 뮌헨 입단을 앞두고 연습 경기에서 1860 뮌헨 수비수에게 뺨을 맞았습니다!",
        choices: [
          { text: "자존심이 상해 1860 뮌헨 대신 당시 2부 리그급이던 바이에른 뮌헨으로 간다!", successRate: 78, forceTransferClub: "바이에른 뮌헨", statChanges: { mentality: +12, vision: +8, reputation: +10 }, outcomeSuccess: "바이에른을 유럽 챔피언 3연패 제국으로 만든 '카이저'의 역사가 시작됩니다!" }
        ]
      }
    ]
  }),

  cruyff: buildBallonLegend({
    id: "cruyff", name: "요한 크루이프", englishName: "Johan Cruyff", birthYear: 1947,
    birthDate: "1947년 4월 25일", birthPlace: "네덜란드 암스테르담 베톤도르프", nationality: "네덜란드",
    position: "공격형 미드필더 / 포워드", socialClass: "영세 청과물 가게 (서민)", parents: "청과물 상인 아버지(마뉘스), 아약스 청소부 어머니(넬)",
    environmentDesc: "아약스 경기장 바로 옆 청과물 가게에서 태어났으나, 12세 때 아버지가 심장마비로 사망하고 어머니가 아약스 라커룸 청소부로 일하며 뒷바라지했습니다.",
    debutClub: "AFC 아약스", peakClub: "AFC 아약스 / FC 바르셀로나",
    ballonDor: 3, matches: 650, goals: 369, assists: 220, championsLeague: 3, worldCup: 0, leagueTitles: 10,
    realTitle: "발롱도르 3회 수상자 & 현대 토탈 풋볼의 아버지",
    initialTrait: { name: "크루이프 턴 & 토탈 풋볼 지능", desc: "공을 멈추지 않고 공간 자체를 창조하는 축구 철학자.", icon: "fa-solid fa-brain" },
    initialStats: { physical: 24, vision: 48, technique: 44, mentality: 38, durability: 26, reputation: 2 },
    customEvents: [
      {
        age: 12, isMilestone: true, isCrisis: true,
        title: "[비극] 아버지의 심장마비 별세와 어머니의 라커룸 청소",
        context: "아버지가 45세에 갑작스레 세상을 떠났고 어머니가 구단 화장실과 라커룸을 청소하며 생계를 잇습니다.",
        choices: [
          { text: "학교 공부를 접고 어머니의 피땀에 보답하기 위해 15세 프로 계약을 노린다.", reqStat: { mentality: 38 }, successRate: 68, statChanges: { mentality: +12, vision: +10, technique: +8 }, outcomeSuccess: "17세에 아약스 1군에 데뷔해 토탈 풋볼 시대를 엽니다!", outcomeFail: "초반 생계 걱정으로 집중이 흔들렸으나 이내 재기합니다." }
        ]
      },
      {
        age: 27, isMilestone: true,
        title: "1974 서독 월드컵 결승전 & 크루이프 턴의 마법",
        context: "세계 축구 전술을 30년 앞당긴 네덜란드 토탈 풋볼. 서독 베켄바워와의 결승전이 펼쳐집니다.",
        choices: [
          { text: "[운명 초월] 선제 PK 유도 후 후반 침착하게 추가골을 꽂아 우승컵까지 들어올린다!", reqStat: { vision: 82, technique: 80 }, successRate: 42, trophyWon: "월드컵 우승", statChanges: { reputation: +45 }, outcomeSuccess: "크루이프가 월드컵까지 제패했습니다!! 펠레-마라도나 논쟁을 끝내는 불멸의 신화!", outcomeFail: "화려한 토탈 풋볼을 선보였으나 서독의 역전승에 아쉽게 준우승에 그쳤습니다." }
        ]
      }
    ]
  }),

  muller: buildBallonLegend({
    id: "muller", name: "게르트 뮐러", englishName: "Gerd Müller", birthYear: 1945,
    birthDate: "1945년 11월 3일", birthPlace: "독일 뇌르틀링겐", nationality: "독일",
    position: "스트라이커", socialClass: "노동자 가정 (전후 폐허)", parents: "트럭 운전사 아버지(하인리히), 어머니",
    environmentDesc: "15세에 방직 공장에서 하루 12시간씩 일했고, 18세 바이에른 입단 시 '짧고 뚱뚱한 몸매로 무슨 축구를 하냐'며 감독의 비웃음을 샀습니다.",
    debutClub: "바이에른 뮌헨", peakClub: "바이에른 뮌헨",
    ballonDor: 1, matches: 660, goals: 590, assists: 75, championsLeague: 3, worldCup: 1, leagueTitles: 4,
    realTitle: "1970 발롱도르 수상자 & 인류 역사상 최강의 박스 폭격기",
    initialTrait: { name: "데어 봄버 (폭격기 본능)", desc: "0.2초의 틈만 있어도 돌아서서 골망을 찢는 역사상 최고의 골 감각.", icon: "fa-solid fa-bomb" },
    initialStats: { physical: 30, vision: 36, technique: 34, mentality: 38, durability: 36, reputation: 1 },
    customEvents: [
      {
        age: 18, isMilestone: true, isCrisis: true,
        title: "감독의 조롱: '땅딸보 역도선수를 데려왔군'",
        context: "코칭스태프가 당신의 짧은 다리와 허벅지를 보고 2군에 처박았습니다.",
        choices: [
          { text: "낮은 무게중심을 이용한 순식간 반 박자 슈팅으로 2군 득점을 싹쓸이한다.", reqStat: { mentality: 40 }, successRate: 70, statChanges: { technique: +10, reputation: +15 }, outcomeSuccess: "한 시즌 40골! 분데스리가 365골 불멸의 기록을 향해 출발합니다!" }
        ]
      }
    ]
  }),

  // === 1956 ~ 1969 ===
  rivera: buildBallonLegend({
    id: "rivera", name: "잔니 리베라", englishName: "Gianni Rivera", birthYear: 1943,
    birthDate: "1943년 8월 18일", birthPlace: "이탈리아 알레산드리아", nationality: "이탈리아",
    position: "공격형 미드필더", socialClass: "철도 노동자 가정", parents: "철도 노동자 아버지(테레시오)",
    environmentDesc: "15세의 나이에 세리에A에 데뷔하며 '골든 보이(Il Bambino d'Oro)'로 불린 이탈리아 축구의 원조 천재.",
    debutClub: "AC 밀란", peakClub: "AC 밀란",
    ballonDor: 1, matches: 680, goals: 170, assists: 190, championsLeague: 2, worldCup: 0, leagueTitles: 3,
    realTitle: "1969 발롱도르 수상자 & 이탈리아 축구의 골든 보이",
    initialTrait: { name: "골든 보이의 스루패스", desc: "단 한 번의 패스로 수비 6명을 무력화하는 이탈리아 최고의 두뇌.", icon: "fa-solid fa-chess-knight" },
    initialStats: { physical: 20, vision: 44, technique: 40, mentality: 34, durability: 30, reputation: 1 },
    customEvents: []
  }),

  best: buildBallonLegend({
    id: "best", name: "조지 베스트", englishName: "George Best", birthYear: 1946,
    birthDate: "1946년 5월 22일", birthPlace: "북아일랜드 벨파스트 크레가", nationality: "북아일랜드",
    position: "윙어", socialClass: "조선소 노동자 가정", parents: "조선소 선반공 아버지(디키), 담배공장 노동자 어머니(앤)",
    environmentDesc: "벨파스트 노동자 주택가에서 태어나 15세에 맨유에 입단했으나, 지독한 향수병으로 이틀 만에 도망쳐 집으로 돌아가기도 했습니다.",
    debutClub: "맨체스터 유나이티드", peakClub: "맨체스터 유나이티드",
    ballonDor: 1, matches: 520, goals: 205, assists: 110, championsLeague: 1, worldCup: 0, leagueTitles: 2,
    realTitle: "1968 발롱도르 수상자 & 제5의 비틀즈",
    initialTrait: { name: "벨파스트의 마술사", desc: "마라도나조차 동경했던 전무후무한 드리블 천재성.", icon: "fa-solid fa-music" },
    initialStats: { physical: 26, vision: 36, technique: 48, mentality: 20, durability: 20, reputation: 3 },
    customEvents: [
      {
        age: 22, isMilestone: true, isCrisis: true,
        title: "유러피언컵 우승 & '제5의 비틀즈' 명성의 유혹",
        context: "22세에 발롱도르와 유러피언컵을 휩쓸었습니다. 런던 사교계와 끝없는 파티와 술의 유혹이 찾아옵니다.",
        choices: [
          { text: "[운명 초월: 절제와 프로정신] 유흥과 알코올을 멀리하고 감독의 지도를 따르며 롱런한다!", reqStat: { mentality: 55 }, successRate: 38, statChanges: { durability: +18, mentality: +15, reputation: +20 }, outcomeSuccess: "천재성에 성실함까지 장착! 35세까지 리그를 지배하며 발롱도르 3~4회를 겨냥합니다!", outcomeFail: "화려한 밤문화와 알코올 중독의 늪에 빠져 27세에 일찍 하락세를 겪습니다. (내구성 -15)" }
        ]
      }
    ]
  }),

  albert: buildBallonLegend({
    id: "albert", name: "플로리안 알베르트", englishName: "Flórián Albert", birthYear: 1941,
    birthDate: "1941년 9월 15일", birthPlace: "헝가리 헤르체그산토", nationality: "헝가리",
    position: "스트라이커", socialClass: "대장장이 가정", parents: "대장장이 아버지",
    environmentDesc: "헝가리 시골 대장간의 아들로 태어나 1966년 월드컵에서 브라질을 격파하고 동유럽의 황제로 군림했습니다.",
    debutClub: "페렌츠바로시", peakClub: "페렌츠바로시",
    ballonDor: 1, matches: 530, goals: 350, assists: 110, championsLeague: 0, worldCup: 0, leagueTitles: 4,
    realTitle: "1967 발롱도르 수상자 & 헝가리의 황제",
    initialTrait: { name: "우아한 페렌츠바로시 황제", desc: "침착하고 예술적인 볼 컨트롤.", icon: "fa-solid fa-crown" },
    initialStats: { physical: 28, vision: 36, technique: 38, mentality: 32, durability: 26, reputation: 1 },
    customEvents: []
  }),

  charlton: buildBallonLegend({
    id: "charlton", name: "바비 찰턴", englishName: "Bobby Charlton", birthYear: 1937,
    birthDate: "1937년 10월 11일", birthPlace: "잉글랜드 애싱턴", nationality: "잉글랜드",
    position: "공격형 미드필더", socialClass: "탄광촌 광부 가정", parents: "광부 아버지(밥)",
    environmentDesc: "20세였던 1958년, 맨유 선수단을 태운 비행기가 뮌헨 활주로에서 추락해 동료 8명을 잃은 대참사 속에서 기적처럼 생존했습니다.",
    debutClub: "맨체스터 유나이티드", peakClub: "맨체스터 유나이티드",
    ballonDor: 1, matches: 758, goals: 260, assists: 150, championsLeague: 1, worldCup: 1, leagueTitles: 3,
    realTitle: "1966 발롱도르 수상자 & 뮌헨 참사를 이겨낸 잉글랜드 축구의 기사",
    initialTrait: { name: "불멸의 생존자 & 캐논 슈팅", desc: "동료들의 몫까지 40야드 밖에서 쏘아올리는 천둥 같은 중거리 슛.", icon: "fa-solid fa-medal" },
    initialStats: { physical: 32, vision: 38, technique: 36, mentality: 46, durability: 36, reputation: 1 },
    customEvents: [
      {
        age: 20, isMilestone: true, isCrisis: true,
        title: "[대참사] 1958 뮌헨 비행기 추락 사고 생존",
        context: "동료들이 눈밭에 쓰러진 참혹한 사고에서 간신히 목숨을 건졌습니다. 죄책감에 축구를 포기할지 기로에 섭니다.",
        choices: [
          { text: "떠난 동료들을 기리기 위해 10년 뒤 기어코 팀에 유러피언컵을 안기겠다고 맹세한다.", reqStat: { mentality: 48 }, successRate: 72, statChanges: { mentality: +15, reputation: +15 }, outcomeSuccess: "1966 월드컵 우승과 발롱도르, 1968 유러피언컵 우승까지 모두 쟁취합니다!" }
        ]
      }
    ]
  }),

  eusebio: buildBallonLegend({
    id: "eusebio", name: "에우제비우", englishName: "Eusébio", birthYear: 1942,
    birthDate: "1942년 1월 25일", birthPlace: "모잠비크 마푸투 마팔랄라", nationality: "포르투갈",
    position: "스트라이커", socialClass: "아프리카 식민지 극빈가 (하위 2%)", parents: "철도 노동자 아버지(라우리누), 세탁부 어머니(엘리사)",
    environmentDesc: "8살 때 아버지가 파상풍으로 사망해 양말을 뭉쳐 만든 공을 맨발로 차며 자란 소년이, 벤피카로 건너와 유럽의 검은 표범이 되었습니다.",
    debutClub: "SL 벤피카", peakClub: "SL 벤피카",
    ballonDor: 1, matches: 650, goals: 620, assists: 95, championsLeague: 1, worldCup: 0, leagueTitles: 11,
    realTitle: "1965 발롱도르 수상자 & 유럽을 호령한 검은 표범",
    initialTrait: { name: "검은 표범의 파워 슈팅", desc: "골키퍼의 손까지 뚫을 듯한 폭발적인 슈팅 파워와 스피드.", icon: "fa-solid fa-bolt" },
    initialStats: { physical: 40, vision: 30, technique: 38, mentality: 36, durability: 32, reputation: 1 },
    customEvents: []
  }),

  law: buildBallonLegend({
    id: "law", name: "데니스 로", englishName: "Denis Law", birthYear: 1940,
    birthDate: "1940년 2월 24일", birthPlace: "스코틀랜드 애버딘", nationality: "스코틀랜드",
    position: "스트라이커", socialClass: "극빈 어부 7남매 막내", parents: "어부 아버지(조지), 어머니(로비나)",
    environmentDesc: "10대까지 축구화를 신어보지 못해 이웃에게 얻은 짝짝이 신발로 뛰었고, 지독한 사시(사팔뜨기) 때문에 안경 없이는 공이 두 개로 보였습니다.",
    debutClub: "허더즈필드 타운", peakClub: "맨체스터 유나이티드",
    ballonDor: 1, matches: 590, goals: 325, assists: 70, championsLeague: 1, worldCup: 0, leagueTitles: 2,
    realTitle: "1964 발롱도르 수상자 & 맨유의 왕 (The King)",
    initialTrait: { name: "스트레트퍼드 엔드의 왕", desc: "동물적 순발력과 아크로바틱한 원터치 피니시.", icon: "fa-solid fa-crown" },
    initialStats: { physical: 28, vision: 34, technique: 36, mentality: 38, durability: 26, reputation: 1 },
    customEvents: []
  }),

  yashin: buildBallonLegend({
    id: "yashin", name: "레프 야신", englishName: "Lev Yashin", birthYear: 1929,
    birthDate: "1929년 10월 22일", birthPlace: "러시아 모스크바 보고로츠코예", nationality: "소련/러시아",
    position: "골키퍼 (GK)", socialClass: "군수공장 선반공 가정", parents: "공장 선반공 아버지(이반), 어머니",
    environmentDesc: "2차 대전 중 12세 때부터 군수공장에서 밤새 탄약 부품을 깎던 소년. 축구를 할 곳이 없어 공장 휴식시간에 낡은 공을 막으며 자랐습니다.",
    debutClub: "디나모 모스크바", peakClub: "디나모 모스크바",
    ballonDor: 1, matches: 430, goals: 0, assists: 0, championsLeague: 0, worldCup: 0, leagueTitles: 5,
    realTitle: "1963 발롱도르 수상자 (축구 역사상 유일무이한 골키퍼 발롱도르)",
    initialTrait: { name: "검은 거미의 절대 방어", desc: "페널티킥 150개 선방, 펀칭을 개척한 현대 골키퍼의 시조.", icon: "fa-solid fa-hands" },
    initialStats: { physical: 36, vision: 42, technique: 28, mentality: 44, durability: 38, reputation: 1 },
    customEvents: [
      {
        age: 20, isMilestone: true, isCrisis: true,
        title: "모스크바 1군 데뷔전 대실수 & 아이스하키 골키퍼 전향 기로",
        context: "데뷔전에서 상대 골키퍼의 킥을 그대로 먹히는 대형 실수를 저질러 2년간 벤치로 쫓겨났습니다. 구단 아이스하키팀 골키퍼 제의가 옵니다.",
        choices: [
          { text: "아이스하키로 다진 반사신경을 축구 골대에 접목시켜 주전 GK로 복귀한다!", reqStat: { mentality: 48 }, successRate: 68, statChanges: { vision: +12, physical: +10, reputation: +15 }, outcomeSuccess: "올림픽 금메달, 유로 초대 우승, 그리고 골키퍼 최초 발롱도르의 전설을 씁니다!" }
        ]
      }
    ]
  }),

  masopust: buildBallonLegend({
    id: "masopust", name: "요세프 마소푸스트", englishName: "Josef Masopust", birthYear: 1931,
    birthDate: "1931년 2월 9일", birthPlace: "체코 모스트", nationality: "체코슬로바키아",
    position: "미드필더", socialClass: "광부 6남매 장남", parents: "탄광 노동자 부모님",
    environmentDesc: "1962 칠레 월드컵에서 체코슬로바키아를 결승까지 이끌고 브라질 상대로 선제골을 터뜨린 중원의 기사.",
    debutClub: "두클라 프라하", peakClub: "두클라 프라하",
    ballonDor: 1, matches: 510, goals: 115, assists: 130, championsLeague: 0, worldCup: 0, leagueTitles: 8,
    realTitle: "1962 발롱도르 수상자 & 동유럽 최초의 수상자",
    initialTrait: { name: "슬라럼 드리블러", desc: "우아하게 중원을 누비며 동료들을 살리는 신사.", icon: "fa-solid fa-gem" },
    initialStats: { physical: 28, vision: 38, technique: 38, mentality: 36, durability: 34, reputation: 1 },
    customEvents: []
  }),

  sivori: buildBallonLegend({
    id: "sivori", name: "오마르 시보리", englishName: "Omar Sívori", birthYear: 1935,
    birthDate: "1935년 10월 2일", birthPlace: "아르헨티나 산니콜라스", nationality: "아르헨티나/이탈리아",
    position: "공격형 미드필더", socialClass: "이탈리아계 이민 노동자 가정", parents: "아버지(호메로)",
    environmentDesc: "양말을 내리고 정강이 보호대 없이 거친 수비수들에게 알까기(넛맥)를 시전하던 1950~60년대의 악동 천재.",
    debutClub: "리버 플레이트", peakClub: "유벤투스 FC",
    ballonDor: 1, matches: 480, goals: 260, assists: 120, championsLeague: 0, worldCup: 0, leagueTitles: 6,
    realTitle: "1961 발롱도르 수상자 & 안젤리(더러운 얼굴의 천사)",
    initialTrait: { name: "알까기의 대가", desc: "수비수 가랑이 사이를 노리는 대담무쌍한 천재성.", icon: "fa-solid fa-face-grin-wink" },
    initialStats: { physical: 22, vision: 36, technique: 44, mentality: 34, durability: 26, reputation: 1 },
    customEvents: []
  }),

  suarez_es: buildBallonLegend({
    id: "suarez_es", name: "루이스 수아레스 (스페인)", englishName: "Luis Suárez Miramontes", birthYear: 1935,
    birthDate: "1935년 5월 2일", birthPlace: "스페인 라코루냐", nationality: "스페인",
    position: "미드필더", socialClass: "서민 정육점 가정", parents: "정육점 주인 아버지",
    environmentDesc: "스페인 태생 선수 중 유일하게 남자 발롱도르를 수상했으며(로드리 이전 64년간 유일), 바르샤와 인테르의 전성기를 열었습니다.",
    debutClub: "FC 바르셀로나", peakClub: "FC 바르셀로나 / 인테르",
    ballonDor: 1, matches: 560, goals: 165, assists: 190, championsLeague: 2, worldCup: 0, leagueTitles: 5,
    realTitle: "1960 발롱도르 수상자 & 스페인의 황금 건축가",
    initialTrait: { name: "황금 건축가", desc: "경기장 전체를 내려다보는 롱패스와 전술 지휘.", icon: "fa-solid fa-drafting-compass" },
    initialStats: { physical: 26, vision: 44, technique: 38, mentality: 34, durability: 34, reputation: 1 },
    customEvents: []
  }),

  di_stefano: buildBallonLegend({
    id: "di_stefano", name: "알프레도 디 스테파노", englishName: "Alfredo Di Stéfano", birthYear: 1926,
    birthDate: "1926년 7월 4일", birthPlace: "아르헨티나 부에노스아이레스 바라카스", nationality: "아르헨티나/스페인",
    position: "올라운더 포워드", socialClass: "농산물 상인 이민자 가정", parents: "아르헨티나 농장/감자 도매상 부모님",
    environmentDesc: "리버 플레이트 파업으로 콜롬비아 리그를 떠돌다, 바르샤와 레알 마드리드 간의 역사적 영입 전쟁 끝에 레알의 유러피언컵 5연패 제국을 세웠습니다.",
    debutClub: "리버 플레이트", peakClub: "레알 마드리드",
    ballonDor: 2, matches: 680, goals: 510, assists: 200, championsLeague: 5, worldCup: 0, leagueTitles: 13,
    realTitle: "발롱도르 2회 & 슈퍼 발롱도르 유일 수상자 (금발의 화살)",
    initialTrait: { name: "토탈 플레이어 (금발의 화살)", desc: "수비수, 미드필더, 골잡이 역할을 90분 내내 혼자 수행하는 불멸의 전설.", icon: "fa-solid fa-crown" },
    initialStats: { physical: 36, vision: 42, technique: 40, mentality: 42, durability: 38, reputation: 2 },
    customEvents: []
  }),

  kopa: buildBallonLegend({
    id: "kopa", name: "레몽 코파", englishName: "Raymond Kopa", birthYear: 1931,
    birthDate: "1931년 10월 13일", birthPlace: "프랑스 뇌레민", nationality: "프랑스",
    position: "공격형 미드필더", socialClass: "폴란드계 탄광 광부 가정 (극빈)", parents: "탄광 광부 아버지(프란츠 코파셰프스키)",
    environmentDesc: "14세 때부터 아버지를 따라 지하 탄광에서 일하다 탄차에 손이 끼어 왼손 엄지손가락이 절단되었습니다.",
    debutClub: "스타드 드 랭스", peakClub: "레알 마드리드",
    ballonDor: 1, matches: 590, goals: 140, assists: 175, championsLeague: 3, worldCup: 0, leagueTitles: 6,
    realTitle: "1958 발롱도르 수상자 & 축구의 나폴레옹",
    initialTrait: { name: "탄광을 뚫고 나온 나폴레옹", desc: "손가락을 잃고도 발재간 하나로 레알 마드리드의 3연패를 이끈 거인.", icon: "fa-solid fa-chess" },
    initialStats: { physical: 24, vision: 40, technique: 42, mentality: 42, durability: 32, reputation: 1 },
    customEvents: [
      {
        age: 14, isMilestone: true, isCrisis: true,
        title: "[비극] 탄광 작업 중 탄차 사고로 왼손 엄지 절단",
        context: "어두운 탄광에서 석탄을 나르다 탄차 사이에 왼손이 끼이는 중상을 입었습니다.",
        choices: [
          { text: "손이 다쳤어도 두 발이 멀쩡하니 평생 축구에만 모든 것을 건다!", successRate: 74, statChanges: { mentality: +14, technique: +8 }, outcomeSuccess: "오히려 더 지독한 집념으로 프랑스 대표팀과 빅클럽의 에이스가 됩니다!" }
        ]
      }
    ]
  }),

  matthews: buildBallonLegend({
    id: "matthews", name: "스탠리 매튜스", englishName: "Stanley Matthews", birthYear: 1915,
    birthDate: "1915년 2월 1일", birthPlace: "잉글랜드 핸리 (스토크온트렌트)", nationality: "잉글랜드",
    position: "윙어", socialClass: "이발사 겸 복서 가정", parents: "이발사·권투선수 아버지(잭 매튜스)",
    environmentDesc: "1956년 제1회 초대 발롱도르 수상자. 매일 아침 새벽 6시에 바닷가 모래사장을 뛰며 50세까지 현역으로 뛴 '드리블의 마법사'.",
    debutClub: "스토크 시티", peakClub: "블랙풀 FC / 스토크 시티",
    ballonDor: 1, matches: 710, goals: 75, assists: 260, championsLeague: 0, worldCup: 0, leagueTitles: 0,
    realTitle: "1956 초대 발롱도르 수상자 & 50세 현역 철인 기사",
    initialTrait: { name: "불멸의 50세 윙어 (최초의 마법사)", desc: "41세에 초대 발롱도르를 탄 지독한 자기관리와 바디 페인팅.", icon: "fa-solid fa-hat-cowboy" },
    initialStats: { physical: 28, vision: 36, technique: 42, mentality: 44, durability: 46, reputation: 1 },
    customEvents: []
  })
};

// 기존 LEGENDS_DATA에 병합
if (window.LEGENDS_DATA) {
  Object.assign(window.LEGENDS_DATA, EXTRA_BALLON_LEGENDS);
} else {
  window.LEGENDS_DATA = EXTRA_BALLON_LEGENDS;
}
