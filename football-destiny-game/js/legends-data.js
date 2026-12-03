/**
 * 80억 분의 1: 축구 황제 전생기 - 전설들의 실제 역사 데이터베이스
 * 호날두, 메시, 손흥민, 음바페, 네이마르의 0세 출생부터 은퇴까지의 실제 역사와 분기점
 */

const LEGENDS_DATA = {
  messi: {
    id: "messi",
    name: "리오넬 메시",
    englishName: "Lionel Messi",
    birthYear: 1987,
    birthDate: "1987년 6월 24일",
    birthPlace: "아르헨티나 산타페 주 로사리오",
    nationality: "아르헨티나",
    era: "modern",
    position: "공격수 / 플레이메이커",
    debutClub: "FC 바르셀로나",
    peakClub: "FC 바르셀로나",
    socialClass: "빈곤 노동자 계급 (하위 18%)",
    parents: "철강 공장 노동자 아버지(호르헤), 가사 청소부 어머니(셀리아)",
    environmentDesc: "포장되지 않은 흙길과 양철 지붕이 즐비한 로사리오 남부 라스 에라스 빈민가. 3남 1녀 중 셋째로 태어났으며, 온 가족이 축구에 미쳐 있었지만 매달 생활비를 걱정해야 했습니다.",
    rarity: "8,000,000,000분의 1의 기적",
    initialTrait: {
      name: "신의 왼발 & 저중심 드리블러",
      desc: "공이 발에 붙어 다니는 천부적인 볼 컨트롤과 경이로운 신체 밸런스를 타고났습니다.",
      icon: "fa-solid fa-wand-magic-sparkles"
    },
    initialStats: {
      physical: 18,
      vision: 36,
      technique: 42,
      mentality: 26,
      durability: 16,
      reputation: 1
    },
    // 실제 역사적 통산 기록 (비교 기준)
    realStats: {
      matches: 1080,
      goals: 840,
      assists: 375,
      ballonDor: 8,
      championsLeague: 4,
      worldCup: 1,
      leagueTitles: 12,
      title: "축구 역사상 가장 완전한 GOAT"
    },
    events: [
      {
        age: 0,
        isMilestone: true,
        title: "로사리오 빈민가의 갓난아기",
        context: "1987년 6월 24일, 아르헨티나의 혹독한 겨울. 산타페 주 로사리오의 공립 병원에서 3kg이 채 되지 않는 왜소한 아기로 태어났습니다. 인플레이션으로 빵 한 조각 구하기 힘든 시절이었습니다.",
        historicalFact: "메시는 태어날 때부터 체구가 유독 작아 부모님이 늘 영양 상태를 걱정했습니다.",
        choices: [
          {
            text: "갓난아기답게 악착같이 젖을 빨며 생존 본능을 발휘한다.",
            reqStat: null,
            successRate: 95,
            statChanges: { physical: +3, durability: +2 },
            outcomeSuccess: "굶주림 속에서도 질긴 생명력으로 첫 겨울을 무사히 넘겼습니다. (체력 +3, 내구성 +2)",
            outcomeFail: "잦은 감기와 미열을 앓았으나 어머니의 정성으로 회복했습니다. (멘탈 +1)"
          },
          {
            text: "주변의 작은 소리와 형들의 움직임에 유독 눈을 반짝이며 집중한다.",
            reqStat: null,
            successRate: 90,
            statChanges: { vision: +3, mentality: +2 },
            outcomeSuccess: "벌써부터 눈앞에 움직이는 물체를 비범한 시선으로 쫓기 시작합니다. (시야 +3, 멘탈 +2)",
            outcomeFail: "잠투정이 심해 온 가족을 밤새 깨웠습니다."
          }
        ]
      },
      {
        age: 3,
        isMilestone: false,
        title: "형들이 차던 낡은 가죽공",
        context: "아장아장 걸음마를 떼자마자 마당에서 형 로드리고와 마티아스가 차던 낡아빠진 가죽공에 집착하기 시작했습니다.",
        choices: [
          {
            text: "발에 닿는 감각에 집중하며 오직 왼발로만 툭툭 굴린다.",
            statChanges: { technique: +4, vision: +1 },
            outcomeSuccess: "형들이 혀를 내두를 정도로 왼발 발끝 감각이 예민하게 발달합니다! (테크닉 +4)"
          },
          {
            text: "거친 자갈밭을 이리저리 뛰어다니며 지칠 줄 모르고 달린다.",
            statChanges: { physical: +3, durability: +2 },
            outcomeSuccess: "넘어져 무릎이 까지면서도 울지 않고 다시 일어섭니다. (피지컬 +3, 내구성 +2)"
          }
        ]
      },
      {
        age: 5,
        isMilestone: true,
        title: "할머니 셀리아의 손에 이끌린 그란돌리 데뷔전",
        context: "동네 유소년 클럽 '그란돌리'의 경기 날, 형들의 경기에서 한 선수가 부족했습니다. 외할머니 셀리아가 감독에게 '저 아이를 뛰게 하라'고 소리쳤습니다. 감독은 '너무 작아서 다친다'며 난색을 표합니다.",
        historicalFact: "메시의 외할머니는 메시의 잠재력을 가장 먼저 알아본 사람이며, 메시의 두 손을 하늘로 뻗는 세레머니는 세상을 떠난 할머니에게 바치는 것입니다.",
        choices: [
          {
            text: "[역사적 선택] 할머니의 응원을 받으며 그라운드로 달려가 형들을 모조리 제친다.",
            reqStat: { technique: 35 },
            successRate: 85,
            statChanges: { technique: +5, mentality: +4, reputation: +2 },
            outcomeSuccess: "자신보다 머리 하나는 더 큰 아이들 4명을 제치고 골을 터뜨렸습니다! 동네 전체가 발칵 뒤집힙니다! (테크닉 +5, 멘탈 +4, 명성 +2)",
            outcomeFail: "거친 수비에 넘어졌지만 즉시 일어나 투지를 불태웠습니다. (멘탈 +3)"
          },
          {
            text: "[시야 중심] 직접 돌파 대신 수비의 빈틈을 읽고 형들에게 정확한 킬패스를 찔러넣는다.",
            statChanges: { vision: +6, mentality: +2 },
            outcomeSuccess: "5살 아이의 발에서 나왔다고 믿을 수 없는 공간 패스에 감독이 경악을 금치 못합니다. (시야 +6)"
          }
        ]
      },
      {
        age: 8,
        isMilestone: false,
        title: "뉴웰스 올드 보이스 '87년생 기계'",
        context: "로사리오 최고의 명문 유스 뉴웰스 올드 보이스에 입단했습니다. 메시가 속한 팀은 수년간 단 한 번도 패하지 않아 '라 마키나 델 87(87년생 기계)'이라 불립니다.",
        choices: [
          {
            text: "하프타임 쇼에서 15분 동안 공을 떨어뜨리지 않는 리프팅 묘기를 선보인다.",
            statChanges: { technique: +5, reputation: +3 },
            outcomeSuccess: "관중들이 동전을 던져주며 꼬마 마술사에게 환호합니다! (테크닉 +5, 명성 +3)"
          },
          {
            text: "경기 템포를 조율하며 팀원들을 지휘하는 플레이메이커로 진화한다.",
            statChanges: { vision: +4, mentality: +3 },
            outcomeSuccess: "팀의 압도적인 무패 행진을 주도합니다. (시야 +4, 멘탈 +3)"
          }
        ]
      },
      {
        age: 10,
        isMilestone: true,
        title: "가장 든든한 지원군, 할머니 셀리아의 별세",
        context: "언제나 경기장을 찾아와 응원해주던 외할머니가 지병으로 갑작스럽게 세상을 떠났습니다. 10살 소년에게 닥친 인생 최초의 거대한 절망입니다.",
        historicalFact: "할머니의 죽음은 메시에게 엄청난 정신적 충격이었으며, 오랫동안 축구를 쉬었을 정도로 슬퍼했습니다.",
        choices: [
          {
            text: "[역사적 선택] 눈물을 삼키며 하늘을 향해 두 손을 올리는 세레머니를 맹세한다.",
            reqStat: { mentality: 30 },
            successRate: 90,
            statChanges: { mentality: +8, vision: +2 },
            outcomeSuccess: "'할머니를 위해 세계 최고의 선수가 되겠다'는 불멸의 정신력을 각성했습니다! (멘탈 +8)",
            outcomeFail: "한동안 극심한 상실감에 시달렸으나 축구공을 잡으며 마음을 다잡았습니다. (멘탈 +3)"
          },
          {
            text: "슬픔을 분노의 훈련으로 승화하여 하루 6시간씩 벽에 슈팅을 때린다.",
            statChanges: { technique: +4, physical: +3, durability: -2 },
            outcomeSuccess: "슈팅의 파워와 정밀도가 비약적으로 상승했습니다. 다만 몸에 무리가 조금 왔습니다. (테크닉 +4, 피지컬 +3, 내구성 -2)"
          }
        ]
      },
      {
        age: 11,
        isMilestone: true,
        isCrisis: true,
        title: "[치명적 위기] 성장호르몬 결핍증(GHD) 판정",
        context: "동래 병원에서 청천벽력 같은 진단이 내려졌습니다. 키가 127cm에서 멈출 수 있는 희귀 질환 '성장호르몬 결핍증'. 매달 900달러(약 120만 원)의 호르몬 주사 치료비가 필요하지만, 뉴웰스와 명문 리버플레이트 모두 치료비 전액 지원을 거절했습니다!",
        historicalFact: "아르헨티나의 경제 위기까지 겹쳐 아버지의 의료보험 지원마저 끊겼고, 온 가족이 치료비를 감당할 수 없는 절체절명의 파산 위기였습니다.",
        choices: [
          {
            text: "[역사적 결단] 매일 밤 스스로 다리에 고통스러운 주삿바늘을 꽂으며 유럽 입단 테스트를 수소문한다.",
            reqStat: { mentality: 38 },
            successRate: 80,
            statChanges: { mentality: +10, durability: +5, physical: +4 },
            outcomeSuccess: "어린 나이에도 묵묵히 통증을 견뎌내며 신체 성장의 기틀을 마련했습니다! 기적이 준비됩니다. (멘탈 +10, 내구성 +5, 피지컬 +4)",
            outcomeFail: "주사 부작용으로 며칠간 앓아누웠지만 축구에 대한 열망은 꺾이지 않았습니다. (멘탈 +5)"
          },
          {
            text: "[피지컬 한계 극복] 작은 키를 역이용하여 지면을 스치듯 달리는 초저중심 턴 동작을 극한으로 연마한다.",
            statChanges: { technique: +8, vision: +5, physical: -2 },
            outcomeSuccess: "상대 수비수가 손도 댈 수 없는 전설적인 턴 동작을 완성했습니다! (테크닉 +8, 시야 +5)",
            outcomeFail: "키 차이로 인한 몸싸움에서 큰 타격을 입었습니다."
          },
          {
            text: "[모험적 선택] 아르헨티나 성인 아마추어 리그의 덩치 큰 삼촌들과 부딪히며 실전 깡다구를 키운다.",
            reqStat: { physical: 25 },
            successRate: 65,
            statChanges: { physical: +7, mentality: +6, durability: -5 },
            outcomeSuccess: "거친 남미 성인들의 태클을 피하는 초인적인 바디 페인팅 감각을 조기에 체득했습니다! (피지컬 +7, 멘탈 +6)",
            outcomeFail: "심한 타박상을 입어 한 달간 깁스를 해야 했습니다. (내구성 -8)"
          }
        ]
      },
      {
        age: 13,
        isMilestone: true,
        isCrisis: true,
        title: "[운명의 분기] 바르셀로나 냅킨 계약서와 생이별",
        context: "바르셀로나 유스 디렉터 카를레스 렉사흐가 테스트를 지켜본 뒤 감탄하여 레스토랑 종이 냅킨에 즉석 계약서를 썼습니다. 하지만 어머니와 형제들은 스페인 적응에 실패해 아르헨티나로 돌아갔고, 13세 소년은 아버지와 단둘이 낯선 이국땅에 남겨졌습니다.",
        historicalFact: "메시는 밤마다 라커룸과 방에서 베개에 얼굴을 묻고 남몰래 울었으나, 아버지에게는 '아르헨티나로 돌아가지 않겠다'고 고집을 부렸습니다.",
        choices: [
          {
            text: "[역사적 선택] 지독한 향수병을 삼키며 라 마시아(La Masia) 훈련장 기숙사에서 묵묵히 훈련에 매진한다.",
            reqStat: { mentality: 45 },
            successRate: 76,
            forceTransferClub: "FC 바르셀로나",
            statChanges: { technique: +8, vision: +7, mentality: +8, reputation: +5 },
            outcomeSuccess: "사비, 이니에스타의 계보를 잇는 티키타카의 본고장 라 마시아의 최고 유망주로 우뚝 섭니다! (테크닉 +8, 시야 +7, 멘탈 +8)",
            outcomeFail: "외로움에 눈물 흘렸으나 주말 경기에서 해트트릭을 기록하며 버텨냅니다."
          },
          {
            text: "[신체 과학 트레이닝] 바르샤 의료진의 도움을 받아 성장호르몬 치료와 과학적 영양 식단을 철저히 병행한다.",
            successRate: 80,
            forceTransferClub: "FC 바르셀로나",
            statChanges: { physical: +9, durability: +8 },
            outcomeSuccess: "키가 169cm까지 정상적으로 자라나며 미래의 고질적 햄스트링 부상 위험을 획기적으로 낮춥니다! (피지컬 +9, 내구성 +8)",
            outcomeFail: "호르몬 치료 적응으로 몇 달간 피로감을 겪었지만 신장은 정상 성장했습니다."
          },
          {
            text: "[아스날/잉글랜드의 가로채기 제안] 파격적인 주급과 가족 전원 이주 조건을 내건 프리미어리그 명문 아스날로 전격 이적한다.",
            reqStat: { reputation: 5 },
            successRate: 52,
            forceTransferClub: "아스날 FC",
            statChanges: { reputation: +12, physical: +7, mentality: -2 },
            outcomeSuccess: "아르센 벵거의 품에 안겨 잉글랜드 무대로 직행! 축구계의 판도가 송두리째 뒤집힙니다! (아스날 이적, 명성 +12)",
            outcomeFail: "워크퍼밋과 계약 분쟁으로 몇 달간 공식전에 출전하지 못하는 시련을 겪습니다."
          }
        ]
      },
      {
        age: 17,
        isMilestone: true,
        title: "1군 데뷔와 호나우지뉴의 등번호 10번 전수",
        context: "2004-05 시즌, 17세 3개월의 나이로 바르샤 1군 라리가에 공식 데뷔했습니다. 세계 최고의 선수 호나우지뉴가 공을 띄워주었고, 메시는 골키퍼를 넘기는 로빙슛으로 첫 골을 폭발시켰습니다!",
        choices: [
          {
            text: "[역사적 선택] 호나우지뉴의 등에 업혀 환호하며 차세대 에이스로서의 겸손함과 마법을 배운다.",
            statChanges: { technique: +8, reputation: +12, vision: +6 },
            outcomeSuccess: "호나우지뉴는 언론에 '나보다 뛰어난 소년이 이미 라커룸에 있다'고 공언합니다! (테크닉 +8, 명성 +12)"
          },
          {
            text: "[원맨쇼 각성] 1군 선배들의 눈치를 보지 않고 매 경기 3~4명을 홀로 찢어놓는 크랙으로 군림한다.",
            reqStat: { technique: 60 },
            successRate: 80,
            statChanges: { technique: +10, physical: +5, reputation: +15 },
            outcomeSuccess: "언론들은 17세의 나이에 '마라도나의 완전한 재림'이라며 헤드라인을 도배합니다! (테크닉 +10, 명성 +15)",
            outcomeFail: "선배 수비수들의 거친 태클에 걸려 발목 타박상을 입었습니다."
          }
        ]
      },
      {
        age: 21,
        isMilestone: true,
        title: "펩 과르디올라 부임과 '가짜 9번(False 9)'의 탄생",
        context: "펩 과르디올라 감독이 부임하며 정크푸드(피자/탄산음료)를 금지하고, 레알 마드리드와의 엘 클라시코를 앞두고 메시를 윙어에서 중앙 '가짜 9번'으로 깜짝 배치하는 혁명적 전술을 제안합니다.",
        historicalFact: "메시는 펄스 나인으로 이동한 첫 엘 클라시코에서 베르나베우 원정 6-2 대승을 이끌며 축구 역사상 전술의 패러다임을 바꿨습니다.",
        choices: [
          {
            text: "[역사적 선택: 펄스 나인의 지배자] 중앙으로 파고들어 상대 센터백을 붕괴시키는 토탈 사커를 구현한다.",
            reqStat: { vision: 65, technique: 65 },
            successRate: 68,
            trophyWon: "발롱도르",
            statChanges: { vision: +12, technique: +10, reputation: +20 },
            outcomeSuccess: "베르나베우에서 6-2 학살! 전 세계가 펄스 나인 메시의 마법에 숨을 죽입니다. 바르샤 전무후무 6관왕 달성! (첫 발롱도르 달성!)",
            outcomeFail: "새로운 포지션 적응에 시행착오를 겪으며 아쉬운 시즌을 보냈습니다."
          },
          {
            text: "[완전무결 철인 플랜] 피지컬 코치와 전담 트레이너를 고용해 햄스트링 재활과 근지구력 극대화에 올인한다.",
            statChanges: { durability: +15, physical: +10, mentality: +5 },
            outcomeSuccess: "유리몸 오명을 완벽히 벗어던지고 풀시즌을 부상 없이 소화하는 사이보그가 됩니다! (내구성 +15, 피지컬 +10)"
          }
        ]
      },
      {
        age: 25,
        isMilestone: true,
        title: "인류 역사상 최고 기록: 한 해 91골 달성",
        context: "2012년 한 해 동안 공식 경기에서 무려 91골을 몰아치며 게르트 뮐러의 종전 세계 기록(85골)을 무너뜨렸습니다. 발롱도르 4연패라는 신화가 눈앞입니다.",
        choices: [
          {
            text: "골에 대한 광기를 멈추지 않고 매 경기 해트트릭을 정조준한다.",
            reqStat: { technique: 75, physical: 60 },
            successRate: 85,
            statChanges: { reputation: +25, technique: +8 },
            outcomeSuccess: "한 해 91골! 전 세계 축구 통계학자들을 경악시키며 '축구의 신' 칭호를 획득합니다! (명성 +25)"
          },
          {
            text: "득점뿐 아니라 어시스트까지 마스터하며 완벽한 전술 사령관으로 진화한다.",
            statChanges: { vision: +15, mentality: +8 },
            outcomeSuccess: "골과 도움 모두 유럽 1위를 독식하는 궁극의 플레이메이커 완성! (시야 +15)"
          }
        ]
      },
      {
        age: 27,
        isMilestone: true,
        isCrisis: true,
        title: "[운명의 분기] 2014 브라질 월드컵 결승전",
        context: "아르헨티나를 이끌고 숙적 브라질 땅에서 월드컵 결승에 올랐습니다. 상대는 전차군단 독일. 연장 후반 113분 마리오 괴체의 실점 직전, 후반 47분 메시에게 결정적인 왼발 슛 찬스가 찾아왔습니다!",
        historicalFact: "실제 역사에서 메시의 회심의 왼발 슛은 노이어 골키퍼를 뚫었으나 골포스트 오른쪽으로 아슬아슬하게 빗나갔고, 아르헨티나는 준우승에 머물렀습니다.",
        choices: [
          {
            text: "[운명 초월] 감아차기 대신 반대편 구석을 향해 강력한 땅볼 드라이브 슛을 꽂아넣는다!",
            reqStat: { technique: 82, mentality: 70 },
            successRate: 48,
            trophyWon: "월드컵 우승",
            statChanges: { reputation: +40, mentality: +15 },
            outcomeSuccess: "골망이 찢어질 듯 흔들립니다!! 결승골!! 마라도나 이후 28년 만에 아르헨티나의 월드컵 우승을 이끌며 27세에 GOAT 논쟁을 종결짓습니다! (월드컵 우승 트로피 획득! 명성 +40)",
            outcomeFail: "공이 골대를 강타하고 튕겨나옵니다... 연장전 끝에 석패하며 준우승의 피눈물을 흘립니다. (실제 역사 재현, 멘탈 +8)"
          },
          {
            text: "중앙으로 쇄도하는 곤살로 이과인에게 노룩 킬패스를 찔러준다.",
            reqStat: { vision: 85 },
            successRate: 38,
            trophyWon: "월드컵 우승",
            statChanges: { vision: +10, reputation: +20 },
            outcomeSuccess: "이과인이 이번에는 기회를 놓치지 않고 침착하게 밀어넣습니다! 월드컵 정상 등극! (월드컵 우승 트로피 획득!)",
            outcomeFail: "이과인의 슈팅이 허공으로 날아갑니다... 통한의 준우승에 눈시울을 붉힙니다."
          }
        ]
      },
      {
        age: 35,
        isMilestone: true,
        title: "2022 카타르 월드컵: 라스트 댄스 vs 불멸의 신화",
        context: "35세의 노장. 마지막 기회였던 2022 카타르 월드컵 결승전에서 음바페의 프랑스와 3-3 혈투를 벌이고 있습니다. 승부차기 1번 키커로 나섭니다.",
        choices: [
          {
            text: "요리스 골키퍼의 무게중심을 완전히 빼앗고 느린 템포로 굴려넣는다.",
            reqStat: { mentality: 75 },
            successRate: 64,
            trophyWon: "월드컵 우승",
            statChanges: { mentality: +20, reputation: +35 },
            outcomeSuccess: "완벽한 침착함! 승부차기 승리를 이끌며 카타르 하늘 아래 월드컵 트로피를 들어올립니다! (월드컵 우승!)",
            outcomeFail: "요리스의 손끝에 걸렸지만 동료들의 선방에 기대를 걸어야 했습니다."
          },
          {
            text: "강력한 상단 슛으로 골망을 찢어버리며 주장으로서의 패기를 보여준다.",
            reqStat: { physical: 60 },
            successRate: 56,
            trophyWon: "월드컵 우승",
            statChanges: { physical: +5, mentality: +15, reputation: +30 },
            outcomeSuccess: "압도적인 카리스마로 팀원들을 고무시키며 월드컵 우승을 쟁취합니다!",
            outcomeFail: "크로스바를 스치며 아쉬움을 삼켰습니다."
          }
        ]
      }
    ]
  },

  ronaldo: {
    id: "ronaldo",
    name: "크리스티아누 호날두",
    englishName: "Cristiano Ronaldo",
    birthYear: 1985,
    birthDate: "1985년 2월 5일",
    birthPlace: "포르투갈 마데이라 제도 푼샬 산투 안토니우",
    nationality: "포르투갈",
    era: "modern",
    position: "윙어 / 스트라이커",
    debutClub: "스포르팅 CP",
    peakClub: "레알 마드리드",
    socialClass: "극빈층 판자촌 (하위 5%)",
    parents: "시립 정원사이자 알코올 중독 아버지(디니스), 요리사 어머니(돌로레스)",
    environmentDesc: "포르투갈 본토에서 1,000km 떨어진 대서양 화산섬 마데이라의 비탈길 양철 지붕 판잣집. 너무 가난해 어머니가 낙태를 진지하게 고민했을 정도로 절박한 환경에서 4남매의 막내로 태어났습니다.",
    rarity: "8,000,000,000분의 1의 기적",
    initialTrait: {
      name: "불굴의 승부욕 & 신체적 괴물",
      desc: "지면 눈물을 흘릴 정도의 독기와 어떤 고난에도 무너지지 않는 강철의 신체 잠재력을 지녔습니다.",
      icon: "fa-solid fa-fire"
    },
    initialStats: {
      physical: 26,
      vision: 24,
      technique: 30,
      mentality: 42,
      durability: 28,
      reputation: 1
    },
    realStats: {
      matches: 1220,
      goals: 895,
      assists: 255,
      ballonDor: 5,
      championsLeague: 5,
      worldCup: 0,
      leagueTitles: 7,
      title: "축구 역사상 가장 위대한 득점 기계 & 챔피언스리그의 왕"
    },
    events: [
      {
        age: 0,
        isMilestone: true,
        title: "마데이라 섬의 양철 지붕 아래 탄생",
        context: "1985년 2월 5일, 마데이라 푼샬. 가난과 알코올 중독에 시달리던 집안에서 어머니 돌로레스는 네 번째 아이를 키울 자신이 없어 민간요법으로 유산을 시도했으나, 아이는 기적처럼 끈질긴 생명력으로 울음을 터뜨렸습니다.",
        historicalFact: "어머니 돌로레스는 훗날 자서전에서 '의사가 낙태를 거부했고, 흑맥주를 끓여 마시며 뛰었지만 호날두는 살아남았다. 신의 뜻이었다'고 고백했습니다.",
        choices: [
          {
            text: "지붕을 뚫을 듯 우렁찬 목소리로 울며 세상에 존재감을 알린다.",
            statChanges: { physical: +4, mentality: +3 },
            outcomeSuccess: "산부인과 의사가 놀랄 정도로 건강한 폐활량과 심장을 증명했습니다. (피지컬 +4, 멘탈 +3)"
          },
          {
            text: "어머니의 품에 파고들어 온기를 느끼며 독기를 품는다.",
            statChanges: { durability: +4, mentality: +2 },
            outcomeSuccess: "열악한 빈민가의 추위와 습기를 거뜬히 이겨냅니다. (내구성 +4)"
          }
        ]
      },
      {
        age: 6,
        isMilestone: false,
        title: "가파른 언덕길과 빈 깡통 축구",
        context: "마데이라의 거친 아스팔트와 언덕길에서 다른 아이들과 깡통과 양말 뭉치를 차며 놀았습니다. 지는 것을 너무나 싫어해 패배할 때마다 눈물을 펑펑 쏟았습니다.",
        choices: [
          {
            text: "눈물을 닦으며 이길 때까지 지옥의 1:1 대결을 신청한다.",
            statChanges: { mentality: +5, physical: +3 },
            outcomeSuccess: "동네 아이들이 모두 지쳐 떨어질 때까지 혼자 공을 차며 악바리 근성을 기릅니다. (멘탈 +5, 피지컬 +3)"
          },
          {
            text: "가파른 언덕길의 경사를 이용해 불규칙 바운드를 다루는 발재간을 익힌다.",
            statChanges: { technique: +5, vision: +2 },
            outcomeSuccess: "공의 움직임을 예측하는 동물적 감각이 싹틉니다. (테크닉 +5, 시야 +2)"
          }
        ]
      },
      {
        age: 10,
        isMilestone: false,
        title: "CD 나시오날 유스 시절의 '울보(Crybaby)'",
        context: "지역 명문 CD 나시오날 유스에 입단했습니다. 패스를 건넸는데 동료가 골을 놓치거나 팀이 지면 분해서 엉엉 우는 바람에 '아벨리냐(벌)' 혹은 '울보'라는 별명을 얻었습니다.",
        choices: [
          {
            text: "울보라는 별명을 비웃는 상대팀 관중들을 향해 보란 듯 해트트릭을 꽂는다.",
            statChanges: { mentality: +6, technique: +3, reputation: +2 },
            outcomeSuccess: "비난과 야유를 자신의 에너지로 바꾸는 괴물 같은 멘탈리티가 싹틉니다! (멘탈 +6, 테크닉 +3)"
          },
          {
            text: "동료들을 독려하며 팀 전체를 이끄는 리더십을 연습한다.",
            statChanges: { vision: +5, mentality: +4 },
            outcomeSuccess: "팀원들과 함께 역전승을 일궈내며 팀의 구심점이 됩니다. (시야 +5)"
          }
        ]
      },
      {
        age: 12,
        isMilestone: true,
        isCrisis: true,
        title: "[운명의 분기] 리스본 상경과 지독한 따돌림",
        context: "포르투갈 명문 스포르팅 CP의 테스트에 합격해 홀로 비행기를 타고 본토 리스본으로 떠났습니다. 하지만 마데이라 섬 특유의 억센 사투리 때문에 기숙사 동기들과 학교 선생님에게까지 비웃음을 당하며 집단 따돌림을 겪습니다.",
        historicalFact: "호날두는 억양을 놀리는 선생님에게 의자를 집어던져 정학을 당했고, 매일 밤 전화를 붙잡고 울며 마데이라로 돌아가겠다고 호소했습니다.",
        choices: [
          {
            text: "[역사적 선택: 분노의 웨이트 트레이닝] 조롱하는 자들을 실력과 피지컬로 짓밟기 위해 밤마다 몰래 체육관 쇠질을 시작한다.",
            reqStat: { mentality: 45 },
            successRate: 85,
            statChanges: { physical: +10, mentality: +10, technique: +4 },
            outcomeSuccess: "발목에 모래주머니를 차고 달리고 밤마다 턱걸이를 하며 스포르팅 최고의 피지컬 괴물로 거듭납니다! (피지컬 +10, 멘탈 +10)",
            outcomeFail: "과도한 훈련으로 근육통을 겪었으나 독기는 더욱 날카로워졌습니다. (멘탈 +6)"
          },
          {
            text: "[정면돌파] 본토 표준 억양을 빠르게 습득하고 라커룸 친구들을 실력으로 포섭한다.",
            statChanges: { mentality: +6, reputation: +5 },
            outcomeSuccess: "동기들의 존경을 얻으며 기숙사의 골목대장으로 자리잡습니다. (멘탈 +6, 명성 +5)"
          }
        ]
      },
      {
        age: 15,
        isMilestone: true,
        isCrisis: true,
        title: "[치명적 위기] 심박급속증(부정맥) 진단과 심장 수술",
        context: "훈련 도중 심장이 가만히 있어도 분당 100회 이상 요동치며 쓰러졌습니다. 정밀 검사 결과 '심박급속증'. 의사는 '심장 수술을 하지 않으면 축구선수 생활은커녕 일상생활 중 돌연사할 위험이 있다'고 경고했습니다.",
        historicalFact: "호날두의 어머니 돌로레스는 수술 동의서에 떨리는 손으로 사인했고, 호날두는 심장에 레이저 카테터를 삽입하는 고난도 수술을 받았습니다.",
        choices: [
          {
            text: "[역사적 선택: 레이저 심장 수술] 선수 생명을 걸고 레이저로 심장 환부를 지지는 수술을 즉각 감행한다.",
            reqStat: { durability: 25 },
            successRate: 85,
            statChanges: { durability: +12, physical: +8, mentality: +10 },
            outcomeSuccess: "수술 대성공! 며칠 뒤 병원을 걸어나오자마자 축구화를 신었습니다. 심장이 지치지 않는 철인의 엔진으로 재탄생합니다! (내구성 +12, 피지컬 +8, 멘탈 +10)",
            outcomeFail: "회복에 몇 달이 걸렸지만 기적적으로 완치되어 그라운드로 복귀했습니다. (내구성 +5)"
          },
          {
            text: "[신중한 대체 요법] 무리한 수술 대신 약물 치료와 폐활량 강화 호흡 훈련으로 심장을 다스린다.",
            statChanges: { vision: +8, durability: +4 },
            outcomeSuccess: "무리 없이 그라운드로 복귀하며 대신 경기를 읽는 영리한 플레이를 장착합니다. (시야 +8)"
          }
        ]
      },
      {
        age: 18,
        isMilestone: true,
        title: "맨체스터 유나이티드전과 퍼거슨의 러브콜",
        context: "스포르팅 신축 구장 개장 경기에서 잉글랜드 챔피언 맨체스터 유나이티드를 만났습니다. 18세 호날두의 현란한 스텝오버에 맨유의 베테랑 풀백 존 오셔는 현기증을 일으켰습니다.",
        historicalFact: "하프타임 때 맨유 선수들은 퍼거슨 감독에게 '저 녀석을 당장 영입하지 않으면 버스에 안 타겠다'고 졸랐고, 퍼거슨은 경기 직후 라커룸에서 직접 계약을 체결했습니다.",
        choices: [
          {
            text: "[역사적 선택: 맨유 입단 & 등번호 7번 수락] 베컴의 번호였던 전설의 7번을 당당히 요구하고 맨유로 향한다.",
            reqStat: { technique: 45, mentality: 50 },
            successRate: 74,
            forceTransferClub: "맨체스터 유나이티드",
            statChanges: { reputation: +20, technique: +8, mentality: +8 },
            outcomeSuccess: "퍼거슨 경의 양아들이자 올드 트래포드의 새로운 7번 황태자로 등극합니다! (명성 +20, 테크닉 +8)",
            outcomeFail: "프리미어리그의 거친 태클 세례에 처음엔 당황했으나 투지로 버텨냅니다."
          },
          {
            text: "[스포르팅 1년 더 잔류] 포르투갈 리그에서 주전으로 풀시즌을 뛰며 피지컬을 완전히 완성한 뒤 이적한다.",
            successRate: 78,
            statChanges: { physical: +12, durability: +8 },
            outcomeSuccess: "완벽하게 벌크업된 상태로 빅리그에 진출할 준비를 마칩니다. (피지컬 +12, 내구성 +8)"
          }
        ]
      },
      {
        age: 20,
        isMilestone: true,
        isCrisis: true,
        title: "[비극과 맹세] 아버지의 간경화 사망과 금주 선언",
        context: "지독한 알코올 중독에 시달리던 아버지 디니스가 52세의 이른 나이에 간경화로 세상을 떠났습니다. 러시아와의 A매치 출전을 앞두고 비보를 전해 들었습니다.",
        historicalFact: "퍼거슨 감독은 호날두에게 특별 휴가를 주었으나 호날두는 국가대표 경기를 뛴 후 장례식에 참석했고, 평생 술과 담배를 입에 대지 않겠다고 맹세했습니다.",
        choices: [
          {
            text: "[역사적 선택] 평생 절대 술을 마시지 않겠다고 맹세하고, 아버지의 몫까지 세계 최고가 되기로 결의한다.",
            reqStat: { mentality: 55 },
            successRate: 95,
            statChanges: { mentality: +15, durability: +10, physical: +5 },
            outcomeSuccess: "지구상에서 가장 엄격한 자기관리의 화신이 탄생했습니다. 40세까지 전성기를 유지할 철의 육체를 구축합니다! (멘탈 +15, 내구성 +10)",
            outcomeFail: "깊은 슬픔에 빠졌으나 퍼거슨 감독의 따뜻한 위로 속에 슬픔을 극복합니다."
          },
          {
            text: "아버지의 빈자리를 채우기 위해 가족들을 모두 마드리드/영국으로 불러 모아 보살핀다.",
            statChanges: { mentality: +10, reputation: +8 },
            outcomeSuccess: "가족들의 전폭적인 지지를 받으며 심리적 안정을 얻습니다."
          }
        ]
      },
      {
        age: 23,
        isMilestone: true,
        title: "2008 맨유 챔스 우승 & 첫 발롱도르",
        context: "시즌 42골 폭발. 모스크바 빗속에서 열린 첼시와의 챔피언스리그 결승전에서 타점 높은 헤더 선제골을 터뜨렸습니다. 승부차기 실축의 위기를 딛고 맨유가 빅이어를 들어올립니다!",
        choices: [
          {
            text: "하늘 높이 솟구치는 타점 높은 헤더와 무회전 프리킥을 시그니처 무기로 굳힌다.",
            reqStat: { physical: 62, technique: 60 },
            successRate: 68,
            trophyWon: "발롱도르",
            statChanges: { physical: +12, technique: +8, reputation: +25 },
            outcomeSuccess: "유럽 무대를 정복하고 생애 첫 발롱도르를 수상합니다! (첫 발롱도르 달성!)",
            outcomeFail: "결승전 승부차기 실축의 여파로 아쉬운 준우승에 머물렀습니다."
          },
          {
            text: "팀 동료 웨인 루니, 테베스와의 연계 플레이에 집중하며 이타적인 공격수로 변신한다.",
            statChanges: { vision: +12, technique: +6 },
            outcomeSuccess: "완벽한 삼각편대의 리더로 인정받습니다. (시야 +12)"
          }
        ]
      },
      {
        age: 24,
        isMilestone: true,
        title: "레알 마드리드 갈락티코 입성과 산티아고 베르나베우 8만 관중",
        context: "당시 역대 최고 이적료(8,000만 파운드)로 스페인 레알 마드리드에 입단했습니다. 입단식 당일 베르나베우에 8만 5천 명의 관중이 운집해 'SIUUU!'의 서막을 열었습니다.",
        choices: [
          {
            text: "[역사적 선택: 득점 머신으로의 완전한 진화] 레알 마드리드로 전격 이적해 박스 안 최강의 스트라이커로 변신한다.",
            reqStat: { physical: 75, technique: 65 },
            successRate: 74,
            forceTransferClub: "레알 마드리드",
            statChanges: { physical: +12, technique: +8, reputation: +25 },
            outcomeSuccess: "한 시즌 50~60골을 밥 먹듯 넣는 역사상 최강의 골 사냥꾼으로 군림합니다! (레알 마드리드 이적, 피지컬 +12)",
            outcomeFail: "이적 첫 시즌 적응과 부상에 시달리며 아쉬움을 남겼습니다."
          },
          {
            text: "현재 소속팀에 남아 드리블과 찬스 메이킹까지 도맡는 토탈 크랙이 된다.",
            successRate: 78,
            statChanges: { vision: +12, technique: +10 },
            outcomeSuccess: "소속 리그 역사상 가장 치열한 라이벌전의 중심에 섭니다."
          }
        ]
      },
      {
        age: 31,
        isMilestone: true,
        title: "챔피언스리그 3연패 & 유로 2016 조국 포르투갈의 기적",
        context: "레알 마드리드에서 챔피언스리그 3연패라는 전무후무한 신화를 쓰고, 유로 2016 결승전에서 무릎 부상으로 실려나간 뒤 사이드라인에서 감독처럼 목청껏 지휘하며 조국에 첫 메이저 우승컵을 안겼습니다.",
        choices: [
          {
            text: "[역사적 선택: 벤치에서의 열정적 지휘] 다리에 붕대를 감고 벤치로 뛰어나와 동료들에게 끝없는 투지를 주입한다.",
            reqStat: { mentality: 82 },
            successRate: 72,
            trophyWon: "발롱도르",
            statChanges: { mentality: +20, reputation: +35 },
            outcomeSuccess: "포르투갈 역사상 최초 메이저 대회 유로 우승 & 발롱도르 수상! (명성 +35)",
            outcomeFail: "동료들이 연장전 끝에 아쉽게 무너지며 우승 문턱에서 멈췄습니다."
          },
          {
            text: "[초인적 투혼] 부상을 참고 테이핑을 감은 채 직접 결승골을 터뜨리러 들어간다.",
            reqStat: { durability: 65, physical: 80 },
            successRate: 50,
            statChanges: { reputation: +45, durability: -15 },
            outcomeSuccess: "기적의 결승골! 전 세계가 호날두의 투혼에 눈물을 흘렸습니다! (명성 +45)",
            outcomeFail: "무릎 인대가 파열되어 장기 결장하게 되었습니다. (내구성 -25)"
          }
        ]
      },
      {
        age: 37,
        isMilestone: true,
        title: "불멸의 900골 고지 정복과 영원한 승부욕",
        context: "30대 후반, 모두가 은퇴를 이야기할 때 여전히 체지방률 7%를 유지하며 공식전 통산 900골이라는 축구 역사상 유일무이한 금자탑을 쌓아올리고 있습니다.",
        choices: [
          {
            text: "1,000골이라는 인류 최초의 전설을 향해 오늘도 냉탕과 헬스장으로 향한다.",
            statChanges: { mentality: +15, durability: +10, reputation: +20 },
            outcomeSuccess: "축구 역사상 가장 위대한 득점 기계로서 명예의 전당 최상단에 이름을 새깁니다!"
          }
        ]
      }
    ]
  },

  son: {
    id: "son",
    name: "손흥민",
    englishName: "Son Heung-min",
    birthYear: 1992,
    birthDate: "1992년 7월 8일",
    birthPlace: "대한민국 강원도 춘천시 후평동",
    nationality: "대한민국",
    era: "special",
    position: "윙어 / 포워드",
    debutClub: "함부르크 SV",
    peakClub: "토트넘 홋스퍼",
    socialClass: "지방 체육인 가정 (중하위)",
    parents: "전직 프로 축구선수 아버지(손웅정), 어머니(길은자)",
    environmentDesc: "아킬레스건 부상으로 일찍 은퇴한 아버지 손웅정이 춘천의 허름한 운동장에서 두 아들을 지독한 기본기 지옥으로 몰아넣던 환경. 학교 축구부에도 보내지 않고 오직 아버지의 가혹한 채찍 아래 자랐습니다.",
    rarity: "8,000,000,000분의 1의 기적",
    initialTrait: {
      name: "양발 무결점 & 폭풍의 스프린터",
      desc: "왼발과 오른발의 정밀도가 완벽히 동일하며, 탁 트인 공간에서 수비수를 찢는 치명적인 스프린트를 자랑합니다.",
      icon: "fa-solid fa-bolt"
    },
    initialStats: {
      physical: 24,
      vision: 28,
      technique: 32,
      mentality: 38,
      durability: 30,
      reputation: 1
    },
    realStats: {
      matches: 700,
      goals: 260,
      assists: 120,
      ballonDor: 0, // 최고 11위
      championsLeague: 0,
      worldCup: 0,
      leagueTitles: 0,
      goldenBoot: 1, // EPL 득점왕
      title: "아시아 축구 역사상 가장 위대한 슈퍼스타 & EPL 득점왕"
    },
    events: [
      {
        age: 0,
        isMilestone: true,
        title: "춘천의 소박한 방 한 켠에서 탄생",
        context: "1992년 7월 8일 강원도 춘천. 부상으로 선수 생활을 접고 막노동과 유소년 레슨을 전전하던 아버지 손웅정의 둘째 아들로 태어났습니다.",
        choices: [
          {
            text: "튼튼한 하체와 길쭉한 팔다리를 자랑하며 우량아로 자라난다.",
            statChanges: { physical: +4, durability: +3 },
            outcomeSuccess: "아버지가 '축구선수가 될 골격'이라며 흐뭇해합니다. (피지컬 +4, 내구성 +3)"
          },
          {
            text: "호기심 어린 눈으로 주변 세상을 관찰하며 방긋방긋 웃는다.",
            statChanges: { mentality: +4, vision: +3 },
            outcomeSuccess: "모두에게 사랑받는 밝은 성품을 탑재합니다. (멘탈 +4, 시야 +3)"
          }
        ]
      },
      {
        age: 8,
        isMilestone: true,
        title: "아버지 손웅정의 기본기 지옥훈련 시작",
        context: "아버지는 손흥민을 학교 축구부에 넣지 않았습니다. '기본기가 완성되기 전에는 경기 출전 금지!' 하루 4시간 동안 공을 바닥에 떨어뜨리지 않는 리프팅 훈련이 시작되었습니다. 눈이 충혈되고 다리가 후들거립니다.",
        historicalFact: "실제 손흥민은 춘천 공지천 운동장에서 4시간 동안 공을 떨어뜨리지 않고 리프팅을 했으며, 공이 3개로 보일 때까지 훈련했다고 회고했습니다.",
        choices: [
          {
            text: "[역사적 선택: 피눈물 나는 리프팅 4시간 완성] 공이 눈앞에서 3개로 보일 때까지 묵묵히 리프팅을 해낸다.",
            reqStat: { mentality: 40 },
            successRate: 85,
            statChanges: { technique: +10, mentality: +8, physical: +4 },
            outcomeSuccess: "대한민국 그 어떤 유스보다 완벽한 퍼스트 터치와 볼 제어력을 몸에 새깁니다! (테크닉 +10, 멘탈 +8)",
            outcomeFail: "공을 떨어뜨려 아버지의 불호령을 들었지만 악착같이 다시 주워 올립니다."
          },
          {
            text: "[전술 축구 욕심] 아버지 몰래 친구들과 미니 축구 경기를 뛰며 실전 감각을 익힌다.",
            statChanges: { vision: +7, technique: +3 },
            outcomeSuccess: "경기 흐름과 패스 타이밍을 일찍 체득합니다. (시야 +7)"
          }
        ]
      },
      {
        age: 13,
        isMilestone: false,
        title: "하루 1,000번의 양발 슈팅 훈련 (손흥민 존의 기원)",
        context: "페널티 박스 좌우 45도 각도, 일명 '손흥민 존'에서 매일 왼발 500번, 오른발 500번의 슈팅 훈련을 반복합니다. 양말이 피로 물들 정도였습니다.",
        choices: [
          {
            text: "왼발과 오른발의 파워와 궤적이 완전히 같아질 때까지 반복한다.",
            statChanges: { technique: +8, physical: +5 },
            outcomeSuccess: "세계 수비수들이 가장 두려워할 '양발 감아차기 궤적'을 완성합니다! (테크닉 +8, 피지컬 +5)"
          },
          {
            text: "무회전 슈팅과 빠른 타이밍의 반박자 빠른 슛을 함께 연마한다.",
            statChanges: { technique: +6, vision: +4 },
            outcomeSuccess: "골키퍼가 반응조차 못하는 빠른 슈팅 템포를 익힙니다."
          }
        ]
      },
      {
        age: 16,
        isMilestone: true,
        isCrisis: true,
        title: "[운명의 분기] 독일 함부르크 SV 유학 & 외로움과의 싸움",
        context: "대한축구협회 유망주 프로젝트로 독일 함부르크 SV 유스에 혈혈단신 입단했습니다. 독일어는 한마디도 못하고, 기숙사에서 인종차별적 시선과 차가운 빵으로 끼니를 때우며 눈물겨운 나날을 보냅니다.",
        historicalFact: "손흥민은 독일어를 배우기 위해 만화 영화 스폰지밥을 매일 돌려보며 밤마다 피나는 언어 공부를 했습니다.",
        choices: [
          {
            text: "[역사적 선택: 언어 정복 & 실력으로 기선 제압] TV 만화를 보며 독일어를 악착같이 익히고 훈련장에서 몸싸움을 피하지 않는다.",
            reqStat: { mentality: 50 },
            successRate: 85,
            statChanges: { mentality: +12, physical: +6, reputation: +8 },
            outcomeSuccess: "독일 동료들의 마음을 열고 함부르크 유스의 핵심 에이스로 자리잡습니다! (멘탈 +12, 피지컬 +6, 명성 +8)",
            outcomeFail: "적응에 고전했으나 주말 유스 리그에서 골을 터뜨리며 버텨냅니다."
          },
          {
            text: "[압도적 스피드 어필] 독일 수비수들의 느린 발을 노려 오직 직선적인 치달(치고 달리기)로 초토화한다.",
            statChanges: { physical: +9, technique: +5 },
            outcomeSuccess: "독일 코치진이 그의 스프린트 속도에 경악합니다! (피지컬 +9)"
          }
        ]
      },
      {
        age: 18,
        isMilestone: true,
        title: "분데스리가 최연소 데뷔골과 '슈퍼 소니'의 탄생",
        context: "2010년 10월 30일 FC 쾰른전. 18세의 나이로 골키퍼 키를 넘기는 환상적인 칩샷으로 함부르크 구단 역사상 최연소 분데스리가 골을 기록했습니다!",
        choices: [
          {
            text: "골을 넣자마자 코너 플래그로 달려가 태극기를 흔들며 포효한다.",
            statChanges: { reputation: +15, mentality: +8 },
            outcomeSuccess: "독일 언론이 '새로운 아시아의 맹호'라며 1면을 장식합니다! (명성 +15)"
          },
          {
            text: "겸손하게 아버지를 바라보며 초심을 잃지 않겠다고 다짐한다.",
            statChanges: { mentality: +10, durability: +5 },
            outcomeSuccess: "부상 없이 롱런할 수 있는 마인드셋을 다집니다."
          }
        ]
      },
      {
        age: 23,
        isMilestone: true,
        isCrisis: true,
        title: "[위기의 토트넘] EPL 첫 시즌의 부진과 독일 리턴 고민",
        context: "아시아 역대 최고 이적료(3,000만 유로)로 런던의 토트넘 홋스퍼에 입성했습니다. 하지만 거친 EPL 템포에 적응하지 못하고 리그 4골에 그쳤습니다. 볼프스부르크로부터 독일 복귀 제안이 들어왔습니다.",
        historicalFact: "실제 손흥민은 포체티노 감독의 방을 찾아가 독일로 돌아가겠다고 말했으나, 포체티노가 '너를 믿으니 남아달라'고 강력히 만류했습니다.",
        choices: [
          {
            text: "[역사적 선택: 토트넘 잔류 & 정면 돌파] 포체티노 감독의 믿음에 보답하기 위해 웨이트를 증량하고 EPL의 거친 템포에 몸을 던진다.",
            reqStat: { mentality: 60, physical: 60 },
            successRate: 72,
            forceTransferClub: "토트넘 홋스퍼",
            statChanges: { physical: +12, mentality: +12, reputation: +15 },
            outcomeSuccess: "이듬해부터 케인과의 전설적인 '손-케 듀오'를 결성하며 EPL을 폭격하기 시작합니다! (피지컬 +12, 멘탈 +12, 명성 +15)",
            outcomeFail: "로테이션 멤버로 밀렸으나 컵대회에서 골 감각을 유지합니다."
          },
          {
            text: "[운명 개척: 독일 분데스리가 복귀] 도르트문트/레버쿠젠 등 독일 강호로 돌아가 확실한 주전 에이스 대우를 받는다.",
            successRate: 76,
            forceTransferClub: "보루시아 도르트문트",
            statChanges: { technique: +8, reputation: +8 },
            outcomeSuccess: "독일 분데스리가 무대에서 폭발적인 득점포를 가동하며 에이스로 군림합니다!"
          }
        ]
      },
      {
        age: 26,
        isMilestone: true,
        isCrisis: true,
        title: "[운명의 결전] 2018 아시안게임 금메달 (병역 면제 결승전)",
        context: "선수 생명을 좌우할 2018 자카르타-팔렘방 아시안게임 결승전 한일전. 연장전까지 0-0 팽팽한 혈투가 이어집니다. 패배할 경우 21개월간 상무 입대로 유럽 커리어가 단절될 위기!",
        historicalFact: "이 결승전에서 손흥민은 연장전 이승우와 황희찬의 연속골을 모두 어시스트하며 조국에 금메달을 안겼고, 병역 특례를 확정지었습니다.",
        choices: [
          {
            text: "[운명 초월: 직접 결승골 작렬] 연장 전반, 페널티 박스 외곽에서 전매특허 양발 감아차기를 직접 골문 구석에 꽂는다!",
            reqStat: { technique: 78, mentality: 70 },
            successRate: 75,
            statChanges: { reputation: +30, mentality: +15 },
            outcomeSuccess: "완벽한 궤적의 원더골!! 결승골을 직접 터뜨리며 금메달과 병역 면제를 거머쥠과 동시에 아시아의 영웅이 됩니다! (명성 +30, 멘탈 +15)",
            outcomeFail: "골키퍼 선방에 막혔으나 튕겨 나온 공을 동료가 밀어넣어 극적 우승을 달성합니다!"
          },
          {
            text: "[역사적 선택] 후배들에게 공간을 열어주며 날카로운 킬패스로 2개의 어시스트를 배달한다.",
            statChanges: { vision: +10, reputation: +25 },
            outcomeSuccess: "주장으로서의 품격 있는 리더십을 발휘하며 금메달 획득 성공! 유럽 무대 질주의 날개를 답니다."
          }
        ]
      },
      {
        age: 27,
        isMilestone: true,
        title: "70m 질주 번리전 푸스카스 원더골 & 챔스 결승전",
        context: "자기 진영 페널티 박스에서 공을 잡아 번리 수비수 8명을 차례로 제치며 70미터를 폭풍 질주해 골을 터뜨렸습니다. 전 세계가 경악하며 FIFA 푸스카스상 수상이 확정되었습니다.",
        choices: [
          {
            text: "FIFA 푸스카스상 트로피를 들어올리며 월드클래스 반열에 우뚝 선다.",
            statChanges: { reputation: +25, technique: +8 },
            outcomeSuccess: "전 세계 축구팬들의 뇌리에 지워지지 않을 역대급 솔로 골을 남깁니다! (푸스카스상 수상!)"
          }
        ]
      },
      {
        age: 29,
        isMilestone: true,
        title: "2021-22 아시아인 최초 프리미어리그 득점왕 (골든부트)",
        context: "리그 최종전 노리치 시티전. 모하메드 살라와 1골 차 득점왕 경쟁 중, 페널티킥 단 하나 없이 순수 필드골 23골로 아시아인 최초 EPL 득점왕에 오르는 역사적 순간이 눈앞입니다!",
        choices: [
          {
            text: "[역사적 선택] 페널티 박스 밖에서 환상적인 오른발 감아차기로 골든부트를 확정짓는다!",
            reqStat: { technique: 85 },
            successRate: 90,
            statChanges: { reputation: +40, technique: +10, mentality: +10 },
            outcomeSuccess: "골든부트 획득!! 130년 잉글랜드 축구 역사상 아시아인이 최초로 득점왕에 오르는 불멸의 신화를 씁니다! (EPL 득점왕 등극, 발롱도르 11위 기록!)"
          },
          {
            text: "[운명 초월: 트로피까지] 리그 득점왕뿐만 아니라 팀을 챔피언스리그 우승으로 이끄는 결승골까지 겨냥한다.",
            reqStat: { mentality: 85, physical: 80 },
            successRate: 60,
            statChanges: { reputation: +50, mentality: +15 },
            outcomeSuccess: "득점왕과 함께 구단 역사상 첫 챔피언스리그 빅이어까지 선사합니다!! 토트넘의 신으로 등극! (명성 +50, 챔스 우승!)",
            outcomeFail: "득점왕 트로피를 품에 안으며 전설이 되었습니다."
          }
        ]
      }
    ]
  },

  mbappe: {
    id: "mbappe",
    name: "킬리안 음바페",
    englishName: "Kylian Mbappé",
    birthYear: 1998,
    birthDate: "1998년 12월 20일",
    birthPlace: "프랑스 파리 19구 (성장: 센생드니 봉디)",
    nationality: "프랑스",
    era: "special",
    position: "포워드",
    debutClub: "AS 모나코",
    peakClub: "파리 생제르맹",
    socialClass: "이민자 빈민가 (방리에)",
    parents: "카메룬계 축구 지도자 아버지(윌프리드), 알제리계 핸드볼 국가대표 어머니(파이자 라마리)",
    environmentDesc: "소요 사태와 방화, 빈곤으로 악명 높은 파리 북동부 교외 '방리에' 봉디. 축구공만이 빈민가를 탈출할 수 있는 유일한 희망이었던 곳에서 태어났습니다.",
    rarity: "8,000,000,000분의 1의 기적",
    initialTrait: {
      name: "빛의 스프린트 & 차가운 피",
      desc: "시속 38km/h에 달하는 가속력과 골문 앞에서의 잔혹할 정도의 냉정함을 갖추었습니다.",
      icon: "fa-solid fa-gauge-high"
    },
    initialStats: {
      physical: 38,
      vision: 26,
      technique: 32,
      mentality: 30,
      durability: 30,
      reputation: 2
    },
    realStats: {
      matches: 480,
      goals: 345,
      assists: 155,
      ballonDor: 0,
      championsLeague: 0,
      worldCup: 1, // 2018 우승, 2022 준우승(골든부트)
      leagueTitles: 7,
      title: "펠레의 유일한 10대 후계자이자 차세대 황제"
    },
    events: [
      {
        age: 0,
        isMilestone: true,
        title: "프랑스 월드컵 우승의 해, 방리에 봉디에서 탄생",
        context: "1998년 프랑스가 자국 월드컵에서 우승한 그 해 겨울, 파리 외곽 봉디의 작은 아파트에서 태어났습니다. 스포츠인 집안의 우월한 유전자를 물려받았습니다.",
        choices: [
          {
            text: "태어날 때부터 단단한 종아리와 탄력을 뽐낸다.",
            statChanges: { physical: +5, durability: +2 },
            outcomeSuccess: "타고난 육상선수급 유전자를 입증합니다. (피지컬 +5)"
          },
          {
            text: "집안에 굴러다니는 축구 비디오 테이프를 보며 자란다.",
            statChanges: { vision: +3, mentality: +3 },
            outcomeSuccess: "지단과 호나우두의 움직임을 유아기부터 뇌리에 각인합니다."
          }
        ]
      },
      {
        age: 6,
        isMilestone: false,
        title: "봉디 축구장에서 형들을 압도하는 꼬마 스프린터",
        context: "아버지가 코치로 일하던 AS 봉디에서 2살 많은 형들과 경기하며 치고 달리기 하나로 수비진을 초토화했습니다.",
        choices: [
          {
            text: "골을 넣을 때마다 두 팔을 교차해 가슴에 얹는 세레머니를 창시한다.",
            statChanges: { technique: +4, reputation: +3 },
            outcomeSuccess: "음바페 시그니처 세레머니 탄생! (명성 +3, 테크닉 +4)"
          },
          {
            text: "스피드에만 의존하지 않고 골키퍼의 움직임을 끝까지 보는 냉정함을 기른다.",
            statChanges: { vision: +5, mentality: +3 },
            outcomeSuccess: "냉혹한 골 결정력의 기초가 다져집니다."
          }
        ]
      },
      {
        age: 14,
        isMilestone: true,
        title: "지네딘 지단의 롤스로이스 초대와 레알 마드리드 러브콜",
        context: "14세 생일, 레알 마드리드가 음바페를 스페인으로 초청했습니다. 전설 지네딘 지단이 직접 차를 몰아 훈련장을 구경시켜주었고 호날두와 사진을 찍었습니다. 하지만 부모님은 '어린 나이에 외국에 나가면 영혼을 잃는다'며 모나코행을 권유합니다.",
        historicalFact: "음바페는 지단의 차에 탈 때 신발이 더러울까 봐 벗으려고 했을 정도로 순수했으나, 가족들의 현명한 판단으로 AS 모나코 아카데미를 택했습니다.",
        choices: [
          {
            text: "[역사적 선택: AS 모나코 육성 코스] 조기 레알행 대신 프랑스 AS 모나코에서 착실하게 출전 시간을 확보한다.",
            reqStat: { mentality: 40 },
            successRate: 78,
            forceTransferClub: "AS 모나코",
            statChanges: { technique: +10, physical: +8, mentality: +6 },
            outcomeSuccess: "앙리의 최연소 출전 기록을 깨며 프랑스 최고의 원더키드로 폭발적 성장을 거듭합니다! (테크닉 +10, 피지컬 +8)"
          },
          {
            text: "[운명 개척: 14세 레알 마드리드 조기 직행] 지단의 손을 잡고 곧바로 레알 마드리드 갈락티코 유스로 입단한다.",
            reqStat: { technique: 50 },
            successRate: 52,
            forceTransferClub: "레알 마드리드",
            statChanges: { reputation: +20, physical: +5, mentality: -3 },
            outcomeSuccess: "세계 최고의 클럽에서 호날두의 후계자로 조기 낙점되며 스페인 전역의 관심을 독식합니다! (레알 마드리드 입성, 명성 +20)",
            outcomeFail: "스페인 적응과 주전 경쟁의 압박감으로 힘든 청소년기를 보냅니다."
          }
        ]
      },
      {
        age: 18,
        isMilestone: true,
        title: "빅클럽 영입 전쟁 & 초대형 이적 제안",
        context: "18세에 유럽 무대를 폭격하자 고향 파리의 PSG와 전 세계 빅클럽들이 역대급 이적료를 베팅했습니다.",
        choices: [
          {
            text: "파리의 왕이 되기 위해 파리 생제르맹(PSG)으로 대형 이적을 결단한다.",
            successRate: 78,
            forceTransferClub: "파리 생제르맹",
            statChanges: { reputation: +25, technique: +8 },
            outcomeSuccess: "천문학적인 이적료와 함께 프랑스 축구의 자존심으로 등극합니다! (PSG 이적, 명성 +25)"
          },
          {
            text: "잉글랜드 프리미어리그(리버풀)의 러브콜에 응답해 새로운 도전에 나선다.",
            reqStat: { physical: 55 },
            successRate: 62,
            forceTransferClub: "리버풀 FC",
            statChanges: { physical: +10, reputation: +22 },
            outcomeSuccess: "안필드의 새로운 왕으로 등극하며 EPL을 폭격하기 시작합니다! (리버풀 이적)"
          }
        ]
      },
      {
        age: 19,
        isMilestone: true,
        title: "2018 러시아 월드컵 우승: 펠레 이후 60년 만의 10대 결승골",
        context: "19세 178일의 나이로 2018 러시아 월드컵에 출전했습니다. 아르헨티나전 38km/h의 폭풍 질주로 페널티킥을 유도하고 멀티골을 터뜨리며 프랑스를 월드컵 정상에 올려놓았습니다!",
        choices: [
          {
            text: "결승전 쐐기골을 터뜨리고 펠레의 뒤를 잇는 축구계의 새로운 황제로 즉위한다.",
            reqStat: { physical: 60 },
            successRate: 76,
            trophyWon: "월드컵 우승",
            statChanges: { reputation: +40, mentality: +15, physical: +10 },
            outcomeSuccess: "월드컵 우승 트로피 획득!! 10대의 나이에 전 세계 축구의 정점에 섭니다! (월드컵 우승, 명성 +40)",
            outcomeFail: "맹활약을 펼쳤으나 결승 문턱에서 아쉽게 발목을 잡혔습니다."
          }
        ]
      },
      {
        age: 23,
        isMilestone: true,
        title: "2022 카타르 월드컵 결승전 해트트릭의 피눈물",
        context: "카타르 월드컵 결승전 아르헨티나전. 0-2로 끌려가던 후반 80분부터 홀로 3골을 폭발시키는 56년 만의 결승전 해트트릭을 기록했습니다! 그러나 승부차기 끝에 통한의 준우승.",
        choices: [
          {
            text: "[운명 초월: 연장전 4번째 골로 역전 우승] 승부차기로 가기 전, 연장 후반 추가시간 단독 돌파로 4번째 골을 기어코 꽂는다!",
            reqStat: { physical: 88, mentality: 82 },
            successRate: 44,
            trophyWon: "월드컵 우승",
            statChanges: { reputation: +50, mentality: +20 },
            outcomeSuccess: "월드컵 결승전 4골 폭발!! 전무후무한 역전 우승과 2회 연속 월드컵 제패로 23세에 펠레를 뛰어넘습니다!! (월드컵 2회 연속 우승!)",
            outcomeFail: "골키퍼 에밀리아노 마르티네스의 슈퍼세이브에 막힙니다... 해트트릭 골든부트에 만족해야 했습니다. (실제 역사 재현)"
          },
          {
            text: "골든부트(득점왕) 트로피를 가슴에 품고 차기 대회의 복수를 다짐한다.",
            statChanges: { mentality: +15, reputation: +30 },
            outcomeSuccess: "패배 속에서도 세계 최고의 킬러임을 입증했습니다."
          }
        ]
      }
    ]
  },

  neymar: {
    id: "neymar",
    name: "네이마르 주니오르",
    englishName: "Neymar Jr",
    birthYear: 1992,
    birthDate: "1992년 2월 5일",
    birthPlace: "브라질 상파울루주 모기다스크루제스",
    nationality: "브라질",
    era: "special",
    position: "윙어 / 공격형 미드필더",
    debutClub: "산투스 / 보카 주니어스",
    peakClub: "FC 바르셀로나",
    socialClass: "극빈층 파벨라 (하위 10%)",
    parents: "전직 하부리그 선수 아버지(네이마르 시니어), 어머니(나딘)",
    environmentDesc: "전기가 수시로 끊기고 빗물이 새는 브라질 빈민가 판자촌. 생후 4개월 때 일가족이 탄 차가 낭떠러지로 굴러떨어지는 참사를 겪으며 피투성이로 기적처럼 살아남았습니다.",
    rarity: "8,000,000,000분의 1의 기적",
    initialTrait: {
      name: "삼바 징가 & 환상의 테크니션",
      desc: "브라질 전통 춤과 풋살에서 우러나온 예측 불가의 신체 유연성과 행성 최강의 발재간을 가졌습니다.",
      icon: "fa-solid fa-gem"
    },
    initialStats: {
      physical: 20,
      vision: 35,
      technique: 45,
      mentality: 25,
      durability: 18,
      reputation: 2
    },
    realStats: {
      matches: 710,
      goals: 440,
      assists: 250,
      ballonDor: 0,
      championsLeague: 1,
      worldCup: 0,
      leagueTitles: 8,
      title: "펠레를 넘어선 브라질 A매치 역대 최다 득점자 & 삼바 축구의 마지막 마술사"
    },
    events: [
      {
        age: 0,
        isMilestone: true,
        isCrisis: true,
        title: "[기적의 생존] 생후 4개월 낭떠러지 교통사고",
        context: "1992년 6월, 폭우가 쏟아지던 브라질 고속도로. 부모님과 타고 가던 차가 다른 차와 충돌해 낭떠러지로 추락했습니다. 차는 완파되었고, 아버지는 골반이 박살 났습니다. 아기 네이마르는 시트 밑에서 피범벅으로 발견되었으나 기적처럼 뇌와 내장 손상 없이 살아남았습니다.",
        historicalFact: "아버지는 차 밑에서 피투성이가 된 아기를 발견하고 죽은 줄 알았으나, 가벼운 이마 열상 외에는 뼈 하나 부러지지 않았습니다.",
        choices: [
          {
            text: "신이 내려준 질긴 생명력을 믿고 울음을 터뜨려 부모를 안심시킨다.",
            statChanges: { durability: +5, mentality: +4 },
            outcomeSuccess: "사고의 트라우마를 이겨내고 강인한 생명력을 얻었습니다. (내구성 +5, 멘탈 +4)"
          }
        ]
      },
      {
        age: 7,
        isMilestone: false,
        title: "파벨라 길거리 풋살과 '징가(Ginga)'의 습득",
        context: "상파울루 길거리 모래밭과 좁은 실내 풋살 코트에서 매일 형들과 공을 찼습니다. 좁은 공간을 빠져나가는 브라질 전통 무술 카포에이라 같은 몸놀림을 배웁니다.",
        choices: [
          {
            text: "상대 수비수의 가랑이 사이로 공을 빼내는 넛맥(Nutmeg) 기술을 집중 연마한다.",
            statChanges: { technique: +6, vision: +3 },
            outcomeSuccess: "상파울루 전역의 스카우트들이 꼬마 마술사를 보러 몰려듭니다! (테크닉 +6)"
          }
        ]
      },
      {
        age: 14,
        isMilestone: true,
        title: "레알 마드리드 유스 입단 테스트 합격과 귀국",
        context: "14세의 나이로 레알 마드리드 테스트에 합격했습니다. 카르바할 등과 함께 훈련하며 합격증을 받았으나, 집과 가족에 대한 지독한 그리움으로 브라질 산투스로 돌아가길 고집했습니다.",
        choices: [
          {
            text: "[역사적 선택: 브라질 산투스 잔류] 고국 브라질에서 팬들의 사랑을 받으며 자유로운 삼바 축구를 만개시킨다.",
            successRate: 78,
            forceTransferClub: "산투스 / 보카 주니어스",
            statChanges: { technique: +8, mentality: +5, reputation: +8 },
            outcomeSuccess: "산투스의 1군 에이스로 급성장하며 '제2의 펠레'로 추앙받습니다. (테크닉 +8, 명성 +8)"
          },
          {
            text: "[유럽 조기 정착] 향수병을 이겨내고 14세부터 레알 마드리드에서 유럽식 체계적 피지컬 트레이닝을 받는다.",
            reqStat: { mentality: 35 },
            successRate: 54,
            forceTransferClub: "레알 마드리드",
            statChanges: { physical: +10, durability: +8, mentality: +4 },
            outcomeSuccess: "미래의 고질적 부상을 예방할 단단한 유럽형 피지컬을 조기에 구축합니다! (레알 마드리드 입성, 피지컬 +10)",
            outcomeFail: "지독한 향수병으로 1년간 벤치를 달궈야 했습니다."
          }
        ]
      },
      {
        age: 22,
        isMilestone: true,
        isCrisis: true,
        title: "[비극의 순간] 2014 브라질 월드컵 8강 척추 골절 부상",
        context: "자국에서 열린 2014 브라질 월드컵. 8강 콜롬비아전 후반, 수니가의 무자비한 무릎에 등을 강타당해 척추 골절상을 입었습니다. 2cm만 옆으로 맞았어도 평생 휠체어를 타야 할 뻔했던 비극이었습니다. 네이마르가 빠진 브라질은 4강에서 독일에게 1-7로 참패했습니다.",
        choices: [
          {
            text: "[운명 초월: 수니가의 돌진을 유연한 턴으로 피한다!]",
            reqStat: { vision: 75, technique: 80 },
            successRate: 65,
            statChanges: { reputation: +40, mentality: +15, durability: +10 },
            outcomeSuccess: "기적의 회피! 부상 없이 4강에 진출해 독일과의 결전에서 팀을 이끌며 조국의 참사를 막아냅니다!! (미네이랑의 비극 회피, 명성 +40)",
            outcomeFail: "태클을 피하지 못하고 들것에 실려나갔습니다... 독일전 1-7 참사를 병상에서 눈물로 지켜봐야 했습니다. (실제 역사)"
          },
          {
            text: "[철저한 재활] 부상을 겸허히 받아들이고 코어 근육을 재건하여 바르샤 MSN 결성을 준비한다.",
            statChanges: { durability: +12, mentality: +8 },
            outcomeSuccess: "이듬해 메시, 수아레스와 함께 바르샤 트레블의 주역으로 부활합니다."
          }
        ]
      },
      {
        age: 25,
        isMilestone: true,
        title: "세계 최고 이적료 2억 2200만 유로의 PSG 이적 (메시의 그늘 탈출)",
        context: "바르셀로나에서 메시의 조연에 머무는 대신, 발롱도르를 수상하고 1인자가 되기 위해 바이아웃 2억 2,200만 유로(약 3,000억 원)라는 천문학적인 금액으로 파리 생제르맹으로 이적했습니다.",
        choices: [
          {
            text: "[역사적 선택: 파리의 황제 등극] 파리 생제르맹으로 이적해 독자적인 공격 축구를 펼치고 챔스 우승을 노린다.",
            successRate: 68,
            forceTransferClub: "파리 생제르맹",
            statChanges: { reputation: +25, technique: +8 },
            outcomeSuccess: "프랑스 리그를 유린하며 챔피언스리그 결승까지 PSG를 이끕니다! (명성 +25)",
            outcomeFail: "잦은 발목 부상으로 파리에서의 입지가 흔들리기 시작했습니다."
          },
          {
            text: "[운명 개척: 바르샤 종신 잔류] 메시와 수아레스 곁에 남아 역사상 최강의 공격진 MSN을 10년간 유지한다.",
            reqStat: { vision: 65 },
            successRate: 66,
            forceTransferClub: "FC 바르셀로나",
            statChanges: { reputation: +30, vision: +10 },
            outcomeSuccess: "바르셀로나의 황금기를 더 오래 지속시키며 수많은 트로피를 합작합니다!",
            outcomeFail: "팀 재정난 속에서 치열한 주전 경쟁을 겪었습니다."
          }
        ]
      }
    ]
  }
};

// 전역 객체 등록
window.LEGENDS_DATA = LEGENDS_DATA;
