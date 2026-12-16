/* ==========================================================================
 * Phase II Exam - Five Shu (오수혈) & Big Picture Special Points (원혈·특정혈)
 * Interactive Fill-in-the-Blank Number Drill + Speed Quiz + Memory Match
 * Based directly on user's two master charts:
 *   1) Five Element Points on the 12 Primary Meridians
 *   2) Big Picture: Special Points (Yuan, Luo, Xi, Front-Mu, Back-Shu, Entry, Exit)
 * ========================================================================== */
(function () {
  "use strict";

  const GAME_STORAGE_KEY = "phase2_point_game_v2";

  const POINT_NAMES = {
    LU1: "중부", LU5: "척택", LU6: "공최", LU7: "열결", LU8: "경거", LU9: "태연", LU10: "어제", LU11: "소상",
    LI1: "상양", LI2: "이간", LI3: "삼간", LI4: "합곡", LI5: "양계", LI6: "편력", LI7: "온류", LI11: "곡지", LI20: "영향",
    ST1: "승읍", ST25: "천추", ST34: "양구", ST36: "족삼리", ST40: "풍륭", ST41: "해계", ST42: "충양", ST43: "함곡", ST44: "내정", ST45: "여태",
    SP1: "은백", SP2: "대도", SP3: "태백", SP4: "공손", SP5: "상구", SP8: "지기", SP9: "음릉천", SP21: "대포",
    HT1: "극천", HT3: "소해", HT4: "영도", HT5: "통리", HT6: "음극", HT7: "신문", HT8: "소부", HT9: "소충",
    SI1: "소택", SI2: "전곡", SI3: "후계", SI4: "완골", SI5: "양곡", SI6: "양로", SI7: "지정", SI8: "소해", SI19: "청궁",
    UB1: "정명", UB13: "폐수", UB14: "궐음수", UB15: "심수", UB18: "간수", UB19: "담수", UB20: "비수", UB21: "위수", UB22: "삼초수", UB23: "신수",
    UB25: "대장수", UB27: "소장수", UB28: "방광수", UB40: "위중", UB58: "비양", UB60: "곤륜", UB63: "금문", UB64: "경골", UB65: "속골", UB66: "통곡", UB67: "지음",
    BL11: "대저", BL17: "격수",
    KD1: "용천", KD2: "연곡", KD3: "태계", KD4: "대종", KD5: "수천", KD7: "부류", KD10: "음곡", KD22: "보랑",
    PC1: "천지", PC3: "곡택", PC4: "극문", PC5: "간사", PC6: "내관", PC7: "대릉", PC8: "노궁", PC9: "중충",
    SJ1: "관충", SJ2: "액문", SJ3: "중저", SJ4: "양지", SJ5: "외관", SJ6: "지구", SJ7: "회종", SJ10: "천정", SJ22: "화료",
    GB1: "동자료", GB24: "일월", GB25: "경문", GB34: "양릉천", GB36: "외구", GB37: "광명", GB38: "양보", GB39: "현종", GB40: "구허", GB41: "족임읍", GB43: "협계", GB44: "족규음",
    LV1: "대돈", LV2: "행간", LV3: "태충", LV4: "중봉", LV5: "여구", LV6: "중도", LV8: "곡천", LV13: "장문", LV14: "기문",
    RN3: "중극", RN4: "관원", RN5: "석문", RN12: "중완", RN14: "거궐", RN17: "단중",
    CV12: "중완", CV17: "단중"
  };

  const MERIDIANS = [
    {
      code: "LU", alt: "LU", ko: "수태음 폐경", shortKo: "폐", yinYang: "YIN", channel6: "TAI YIN",
      group3: "EARTH", elem: "Metal", color: "#fde047",
      shu: { well: 11, spring: 10, stream: 9, river: 8, sea: 5 }, horary: "river",
      big: { yuan: 9, luo: 7, xi: 6, mu: "LU1", shu: "UB13", entry: 1, exit: 7, entryEx: false, exitEx: true }
    },
    {
      code: "LI", alt: "LI", ko: "수양명 대장경", shortKo: "대장", yinYang: "YANG", channel6: "YANG MING",
      group3: "EARTH", elem: "Metal", color: "#fb923c",
      shu: { well: 1, spring: 2, stream: 3, river: 5, sea: 11 }, horary: "well",
      big: { yuan: 4, luo: 6, xi: 7, mu: "ST25", shu: "UB25", entry: 4, exit: 20, entryEx: true, exitEx: false }
    },
    {
      code: "ST", alt: "ST", ko: "족양명 위경", shortKo: "위", yinYang: "YANG", channel6: "YANG MING",
      group3: "EARTH", elem: "Earth", color: "#bef264",
      shu: { well: 45, spring: 44, stream: 43, river: 41, sea: 36 }, horary: "sea",
      big: { yuan: 42, luo: 40, xi: 34, mu: "RN12", shu: "UB21", entry: 1, exit: 42, entryEx: false, exitEx: true }
    },
    {
      code: "SP", alt: "SP", ko: "족태음 비경", shortKo: "비", yinYang: "YIN", channel6: "TAI YIN",
      group3: "EARTH", elem: "Earth", color: "#cbd5e1",
      shu: { well: 1, spring: 2, stream: 3, river: 5, sea: 9 }, horary: "stream",
      big: { yuan: 3, luo: 4, xi: 8, mu: "LV13", shu: "UB20", entry: 1, exit: 21, entryEx: false, exitEx: false }
    },
    {
      code: "HT", alt: "HT", ko: "수소음 심경", shortKo: "심", yinYang: "YIN", channel6: "SHAO YIN",
      group3: "HEAVEN", elem: "Fire", color: "#f472b6",
      shu: { well: 9, spring: 8, stream: 7, river: 4, sea: 3 }, horary: "spring",
      big: { yuan: 7, luo: 5, xi: 6, mu: "RN14", shu: "UB15", entry: 1, exit: 9, entryEx: false, exitEx: false }
    },
    {
      code: "SI", alt: "SI", ko: "수태양 소장경", shortKo: "소장", yinYang: "YANG", channel6: "TAI YANG",
      group3: "HEAVEN", elem: "Fire", color: "#fef08a",
      shu: { well: 1, spring: 2, stream: 3, river: 5, sea: 8 }, horary: "river",
      big: { yuan: 4, luo: 7, xi: 6, mu: "RN4", shu: "UB27", entry: 1, exit: 19, entryEx: false, exitEx: false }
    },
    {
      code: "UB", alt: "BL", ko: "족태양 방광경", shortKo: "방광", yinYang: "YANG", channel6: "TAI YANG",
      group3: "HEAVEN", elem: "Water", color: "#7dd3fc",
      shu: { well: 67, spring: 66, stream: 65, river: 60, sea: 40 }, horary: "spring",
      big: { yuan: 64, luo: 58, xi: 63, mu: "RN3", shu: "UB28", entry: 1, exit: 67, entryEx: false, exitEx: false }
    },
    {
      code: "KD", alt: "KI", ko: "족소음 신경", shortKo: "신", yinYang: "YIN", channel6: "SHAO YIN",
      group3: "HEAVEN", elem: "Water", color: "#93c5fd",
      shu: { well: 1, spring: 2, stream: 3, river: 7, sea: 10 }, horary: "sea",
      big: { yuan: 3, luo: 4, xi: 5, mu: "GB25", shu: "UB23", entry: 1, exit: 22, entryEx: false, exitEx: true }
    },
    {
      code: "PC", alt: "PC", ko: "수궐음 심포경", shortKo: "심포", yinYang: "YIN", channel6: "JUE YIN",
      group3: "HUMAN", elem: "Fire", color: "#fdba74",
      shu: { well: 9, spring: 8, stream: 7, river: 5, sea: 3 }, horary: "spring",
      big: { yuan: 7, luo: 6, xi: 4, mu: "RN17", shu: "UB14", entry: 1, exit: 8, entryEx: false, exitEx: true }
    },
    {
      code: "SJ", alt: "TE", ko: "수소양 삼초경", shortKo: "삼초", yinYang: "YANG", channel6: "SHAO YANG",
      group3: "HUMAN", elem: "Fire", color: "#a5b4fc",
      shu: { well: 1, spring: 2, stream: 3, river: 6, sea: 10 }, horary: "river",
      big: { yuan: 4, luo: 5, xi: 7, mu: "RN5", shu: "UB22", entry: 1, exit: 22, entryEx: false, exitEx: true }
    },
    {
      code: "GB", alt: "GB", ko: "족소양 담경", shortKo: "담", yinYang: "YANG", channel6: "SHAO YANG",
      group3: "HUMAN", elem: "Wood", color: "#86efac",
      shu: { well: 44, spring: 43, stream: 41, river: 38, sea: 34 }, horary: "stream",
      big: { yuan: 40, luo: 37, xi: 36, mu: "GB24", shu: "UB19", entry: 1, exit: 41, entryEx: false, exitEx: true }
    },
    {
      code: "LV", alt: "LR", ko: "족궐음 간경", shortKo: "간", yinYang: "YIN", channel6: "JUE YIN",
      group3: "HUMAN", elem: "Wood", color: "#d8b4fe",
      shu: { well: 1, spring: 2, stream: 3, river: 4, sea: 8 }, horary: "well",
      big: { yuan: 3, luo: 5, xi: 6, mu: "LV14", shu: "UB18", entry: 1, exit: 14, entryEx: false, exitEx: false }
    }
  ];

  const PHOTO1_YIN_ORDER = ["LU", "SP", "HT", "KD", "PC", "LV"];
  const PHOTO1_YANG_ORDER = ["LI", "ST", "SI", "UB", "SJ", "GB"];

  const SHU_COLS = [
    { key: "well", label: "Jing-Well (정)", short: "Well", yinElem: "Wood 목", yangElem: "Metal 금", ind: "심하만·의식소실·급성열" },
    { key: "spring", label: "Ying-Spring (형)", short: "Spring", yinElem: "Fire 화", yangElem: "Water 수", ind: "신열 (Body Heat / Febrile)" },
    { key: "stream", label: "Shu-Stream (수)", short: "Stream", yinElem: "Earth 토", yangElem: "Wood 목", ind: "신중·관절통 (Bi, Damp, Heaviness)" },
    { key: "river", label: "Jing-River (경)", short: "River", yinElem: "Metal 금", yangElem: "Fire 화", ind: "해수·천식·한열 (Asthma, Cough)" },
    { key: "sea", label: "He-Sea (합)", short: "Sea", yinElem: "Water 수", yangElem: "Earth 토", ind: "역기·설사·위장(육부) 질환" }
  ];

  const BIG_ROWS = [
    { key: "yuan", label: "YUAN-SOURCE (원혈)", short: "원혈" },
    { key: "luo", label: "LUO-CONNECT (낙혈)", short: "낙혈" },
    { key: "xi", label: "XI-CLEFT (극혈)", short: "극혈" },
    { key: "mu", label: "FRONT-MU (복모혈)", short: "복모혈" },
    { key: "shu", label: "BACK-SHU (배수혈)", short: "배수혈" },
    { key: "entry", label: "ENTRY (입혈)", short: "입혈" },
    { key: "exit", label: "EXIT (출혈)", short: "출혈" }
  ];

  // Exact data from Photo 3 (8 Influential Points)
  const INFLUENTIAL_8 = [
    { key: "Fu", ko: "부회 (腑會)", point: "CV12", color: "#fde047", tip: "육부(Fu)의 회혈 = CV12 (중완, 위 모혈)" },
    { key: "Qi", ko: "기회 (氣會)", point: "CV17", color: "#fdba74", tip: "기(Qi)의 회혈 = CV17 (단중, 심포 모혈)" },
    { key: "Bone", ko: "골회 (骨會)", point: "BL11", color: "#7dd3fc", tip: "뼈(Bone)의 회혈 = BL11 (대저)" },
    { key: "Blood", ko: "혈회 (血會)", point: "BL17", color: "#f472b6", tip: "혈(Blood)의 회혈 = BL17 (격수)" },
    { key: "Tendons", ko: "근회 (筋會)", point: "GB34", color: "#86efac", tip: "근·힘줄(Tendons)의 회혈 = GB34 (양릉천)" },
    { key: "Marrow", ko: "수회 (髓會)", point: "GB39", color: "#bef264", tip: "골수(Marrow)의 회혈 = GB39 (현종/절골)" },
    { key: "Vessels", ko: "맥회 (脈會)", point: "LU9", color: "#fef08a", tip: "혈맥(Vessels)의 회혈 = LU9 (태연, 폐 원혈)" },
    { key: "Zang", ko: "장회 (臟會)", point: "LV13", color: "#d8b4fe", tip: "오장(Zang)의 회혈 = LV13 (장문, 비 모혈)" }
  ];

  // Official VUIM Phase Exam 2 Practical 25 Points (K3..BL63)
  const PRACTICAL_25 = [
    { code: "K3", alt: "KI3", ko: "태계 (Taixi)", zone: "medial", tag: "원혈 · 수토혈", color: "#93c5fd",
      locEn: "Depression between prominence of medial malleolus and Achilles tendon",
      locKo: "안쪽복사뼈 융기와 아킬레스건 사이 중점 오목한 곳",
      needle: "직자 0.5–1.0 cun",
      tip: "뒤=K3 태계 / 직하1촌=K6 조해 / K3 위2촌=K7 부류" },
    { code: "K6", alt: "KI6", ko: "조해 (Zhaohai)", zone: "medial", tag: "음교맥 교회혈", color: "#93c5fd",
      locEn: "1 cun directly below prominence of medial malleolus, in depression below inferior border",
      locKo: "안쪽복사뼈 융기 직하 1촌, 복사뼈 아래 오목한 곳",
      needle: "직자 0.3–0.5 cun",
      tip: "반대편 외측 대응혈 = BL62 신맥 (외과 직하 0.5촌)" },
    { code: "K7", alt: "KI7", ko: "부류 (Fuliu)", zone: "medial", tag: "경금혈 · 신모혈", color: "#93c5fd",
      locEn: "2 cun directly superior to K3, on anterior border of Achilles tendon",
      locKo: "K3(태계) 직상 2촌, 아킬레스건 앞쪽 모서리",
      needle: "직자 0.5–1.0 cun",
      tip: "KI8 교신(경골 후연)에서 뒤로 0.5촌! 다한·도한 조절 핵심" },
    { code: "K10", alt: "KI10", ko: "음곡 (Yingu)", zone: "knee", tag: "합수혈 · 본혈", color: "#93c5fd",
      locEn: "Medial end of popliteal crease, between tendons of semitendinosus and semimembranosus",
      locKo: "무릎 굽히고 오금주름 내측 끝, 반건양근건과 반막양근건 사이",
      needle: "직자 1.0–1.5 cun",
      tip: "두 힘줄 사이 = K10 음곡 / 두 힘줄 앞쪽 = LV8 곡천" },
    { code: "LV3", alt: "LR3", ko: "태충 (Taichong)", zone: "lateral", tag: "원혈 · 수토혈", color: "#d8b4fe",
      locEn: "Dorsum of foot, depression distal to junction of 1st and 2nd metatarsal bones",
      locKo: "발등 제1·2중족골 접합부 바로 앞쪽 오목한 곳",
      needle: "직자 0.5–0.8 cun (족배동맥 주의)",
      tip: "사관혈(LI4+LV3). 임신부 주의" },
    { code: "LV4", alt: "LR4", ko: "중봉 (Zhongfeng)", zone: "medial", tag: "경금혈", color: "#d8b4fe",
      locEn: "1 cun anterior to medial malleolus, depression medial to tibialis anterior tendon",
      locKo: "안쪽복사뼈 앞 1촌, 앞정강근힘줄(전경골근건) 안쪽 오목한 곳",
      needle: "직자 0.3–0.5 cun",
      tip: "전경골근건 안쪽 = LV4 중봉 / 바깥쪽 = ST41 해계" },
    { code: "LV5", alt: "LR5", ko: "여구 (Ligou)", zone: "medial", tag: "낙혈", color: "#d8b4fe",
      locEn: "5 cun above medial malleolus prominence, on midline of medial surface of tibia",
      locKo: "안쪽복사뼈 위 5촌, 경골 내측면(뼈 위) 정중앙",
      needle: "사자/횡자 0.5–0.8 cun (뼈 따라 뒤로)",
      tip: "경골 뼈면 중앙 위! (SP6는 경골 뒤쪽 모서리)" },
    { code: "LV6", alt: "LR6", ko: "중도 (Zhongdu)", zone: "medial", tag: "극혈", color: "#d8b4fe",
      locEn: "7 cun above medial malleolus prominence, on midline of medial surface of tibia",
      locKo: "안쪽복사뼈 위 7촌, 경골 내측면 정중앙",
      needle: "사자/횡자 0.5–0.8 cun",
      tip: "LV5(5촌)와 같은 선상 위쪽 7촌! 외측 7촌 = GB36 외구" },
    { code: "LV8", alt: "LR8", ko: "곡천 (Ququan)", zone: "knee", tag: "합수혈 · 간모혈", color: "#d8b4fe",
      locEn: "Knee flexed, medial end of knee crease, anterior to semimembranosus/semitendinosus tendons",
      locKo: "무릎 굽히고 오금주름 내측 끝 앞쪽, 대퇴골 내측상과 뒤 오목한 곳",
      needle: "직자 1.0–1.5 cun",
      tip: "힘줄 앞쪽 = LV8 / 힘줄 사이 = K10" },
    { code: "SP3", alt: "SP3", ko: "태백 (Taibai)", zone: "medial", tag: "원혈 · 수토 · 본혈", color: "#cbd5e1",
      locEn: "Medial foot, proximal and inferior to head of 1st metatarsal at red-white skin junction",
      locKo: "엄지발가락 뒤, 제1중족지절관절(머리) 뒤아래 적백육제",
      needle: "직자 0.5–0.8 cun",
      tip: "머리 뒤 = SP3 태백 / 기저부 앞 = SP4 공손" },
    { code: "SP4", alt: "SP4", ko: "공손 (Gongsun)", zone: "medial", tag: "낙혈 · 충맥 교회혈", color: "#cbd5e1",
      locEn: "Medial foot, depression distal and inferior to base of 1st metatarsal at red-white junction",
      locKo: "제1중족골 기저부(몸쪽 끝) 앞아래 적백육제 (SP3 뒤 약 1촌)",
      needle: "직자 0.6–1.0 cun",
      tip: "PC6(내관)과 팔맥교회혈 짝꿍 (심·흉·위)" },
    { code: "SP6", alt: "SP6", ko: "삼음교 (Sanyinjiao)", zone: "medial", tag: "족3음경 교회혈", color: "#cbd5e1",
      locEn: "3 cun directly above medial malleolus prominence, just posterior to medial border of tibia",
      locKo: "안쪽복사뼈 위 3촌, 경골 내측 뒤쪽 모서리 바로 뒤",
      needle: "직자 1.0–1.5 cun",
      tip: "⚠️ 임신 금기혈! SP·LV·KI 3음경 교차" },
    { code: "SP9", alt: "SP9", ko: "음릉천 (Yinlingquan)", zone: "medial", tag: "합수혈 · 거습", color: "#cbd5e1",
      locEn: "Depression in angle formed by inferior border of medial tibial condyle and posterior border of tibia",
      locKo: "경골 내측과 아래모서리와 경골 후연이 만나는 오목한 곳",
      needle: "직자 1.0–1.5 cun",
      tip: "외측 무릎 대응혈 = GB34 양릉천 (비골두 전하방)" },
    { code: "SP10", alt: "SP10", ko: "혈해 (Xuehai)", zone: "knee", tag: "청혈 · 활혈", color: "#cbd5e1",
      locEn: "Knee flexed, 2 cun above superior-medial border of patella on vastus medialis bulge",
      locKo: "슬개골 내상연 위 2촌, 내측광근(VMO) 볼록한 융기 위",
      needle: "직자 1.0–1.5 cun",
      tip: "외측 대응혈 = ST34 양구 (슬개골 외상연 위 2촌)" },
    { code: "ST34", alt: "ST34", ko: "양구 (Liangqiu)", zone: "knee", tag: "극혈", color: "#bef264",
      locEn: "Knee flexed, 2 cun above superior-lateral border of patella, between vastus lateralis & rectus femoris",
      locKo: "슬개골 외상연 위 2촌, 외측광근과 대퇴직근 사이",
      needle: "직자 1.0–1.2 cun",
      tip: "위경 급성 위통·유방염 특효 극혈! 내측은 SP10" },
    { code: "ST36", alt: "ST36", ko: "족삼리 (Zusanli)", zone: "lateral", tag: "합토 · 본혈 · 사총혈", color: "#bef264",
      locEn: "3 cun inferior to ST35 (Dubi), 1 finger-breadth lateral to anterior crest of tibia",
      locKo: "독비(ST35, 외측 슬안) 아래 3촌, 경골 앞능선 바깥쪽 1횡지",
      needle: "직자 1.0–2.0 cun",
      tip: "1횡지 = ST36 족삼리 / 2횡지 = ST40 풍륭" },
    { code: "ST40", alt: "ST40", ko: "풍륭 (Fenglong)", zone: "lateral", tag: "낙혈 · 거담 1위", color: "#bef264",
      locEn: "8 cun above lateral malleolus (midway ST35–ST41), 2 finger-breadths lateral to anterior tibial crest",
      locKo: "외과첨 위 8촌(정강이 중점), 경골 앞능선 바깥쪽 2횡지 (ST38 옆 1횡지)",
      needle: "직자 1.0–1.5 cun",
      tip: "반드시 2횡지(외측)! ST38 조구보다 바깥쪽" },
    { code: "ST44", alt: "ST44", ko: "내정 (Neiting)", zone: "lateral", tag: "형수혈 · 청위열", color: "#bef264",
      locEn: "Dorsum of foot, between 2nd and 3rd toes, proximal to web margin at red-white junction",
      locKo: "둘째·셋째 발가락 사이 물갈퀴 끝 바로 뒤 적백육제",
      needle: "직자/사자 0.5–0.8 cun",
      tip: "위화(치통·구취) 끄는 형혈" },
    { code: "GB34", alt: "GB34", ko: "양릉천 (Yanglingquan)", zone: "lateral", tag: "근회 · 합토 · 하합혈", color: "#86efac",
      locEn: "Depression anterior and inferior to the head of the fibula",
      locKo: "종아리뼈 머리(비골두) 앞아래 오목한 곳",
      needle: "직자 1.0–1.5 cun (총비골신경 주의)",
      tip: "내측 대응혈 = SP9 음릉천" },
    { code: "GB36", alt: "GB36", ko: "외구 (Waiqiu)", zone: "lateral", tag: "극혈", color: "#86efac",
      locEn: "7 cun above prominence of lateral malleolus, on anterior border of fibula",
      locKo: "외측 복사뼈 위 7촌, 비골 앞쪽 모서리",
      needle: "직자 1.0–1.5 cun",
      tip: "비골 앞 = GB36 외구(담 극혈) / 비골 뒤 = GB35 양교(양유 극혈)" },
    { code: "GB40", alt: "GB40", ko: "구허 (Qiuxu)", zone: "lateral", tag: "원혈", color: "#86efac",
      locEn: "Anterior and inferior to lateral malleolus, depression lateral to extensor digitorum longus tendon",
      locKo: "외측 복사뼈 전하방, 긴발가락폄근 힘줄 바깥쪽 오목한 곳",
      needle: "직자 0.5–0.8 cun",
      tip: "발목 염좌·협통 다빈도" },
    { code: "GB41", alt: "GB41", ko: "족임읍 (Zulinqi)", zone: "lateral", tag: "수목 · 본혈 · 대맥", color: "#86efac",
      locEn: "Dorsum of foot, distal to junction of 4th and 5th metatarsals, lateral to EDL tendon to 5th toe",
      locKo: "제4·5중족골 접합부 앞쪽, 소지신근건 외측 오목한 곳",
      needle: "직자 0.5–0.8 cun",
      tip: "SJ5(외관)과 팔맥교회혈 짝꿍 (대맥)" },
    { code: "BL60", alt: "UB60", ko: "곤륜 (Kunlun)", zone: "lateral", tag: "경화혈", color: "#7dd3fc",
      locEn: "Depression midway between prominence of lateral malleolus and Achilles tendon",
      locKo: "외측 복사뼈 융기와 아킬레스건 사이 중점 오목한 곳",
      needle: "직자 0.5–0.8 cun",
      tip: "⚠️ 임신 금기혈! 내측 반대편 = K3 태계" },
    { code: "BL62", alt: "UB62", ko: "신맥 (Shenmai)", zone: "lateral", tag: "양교맥 교회혈", color: "#7dd3fc",
      locEn: "Directly below prominence of lateral malleolus (0.5 cun inferior), between malleolus and calcaneus",
      locKo: "외측 복사뼈 융기 직하 약 0.5촌, 복사뼈와 종골 사이 오목한 곳",
      needle: "직자 0.3–0.5 cun",
      tip: "SI3(후계)와 팔맥교회혈 짝꿍! 내측 = K6 조해" },
    { code: "BL63", alt: "UB63", ko: "금문 (Jinmen)", zone: "lateral", tag: "극혈", color: "#7dd3fc",
      locEn: "Anterior and inferior to BL62, depression lateral to cuboid bone (posterior to 5th MT tuberosity)",
      locKo: "BL62 전하방, 입방골 외측 오목한 곳 (제5중족골 조면 바로 뒤)",
      needle: "직자 0.3–0.5 cun",
      tip: "외과 앞아래 3대: GB40(위쪽) / BL62(직하) / BL63(앞아래)" }
  ];

  const SCOPES = [
    { key: "all_shu", label: "🖐️ 오수혈 전체 (60혈)" },
    { key: "yin_shu", label: "🌙 음경 오수혈 (30혈)" },
    { key: "yang_shu", label: "☀️ 양경 오수혈 (30혈)" },
    { key: "yuan", label: "⭐ 원혈만 (Yuan 12혈)" },
    { key: "yuan_luo_xi", label: "⚡ 원혈·낙혈·극혈 (36혈)" },
    { key: "mu_shu", label: "🎯 복모혈·배수혈 (24혈)" },
    { key: "influential", label: "🌟 팔회혈 (8 Influential)" },
    { key: "entry_exit", label: "🚪 입혈·출혈 + 예외" },
    { key: "horary_rule", label: "🔥 본혈(Horary)·오행·암기법칙" },
    { key: "mixed_all", label: "🏆 전체 통합 보스전" }
  ];

  // ========================================================================
  // WEB AUDIO API SOUND EFFECTS ("삐!" on wrong, "띵동!" on right)
  // ========================================================================
  let audioCtx = null;

  function ensureAudio() {
    if (!soundOn) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playBeepWrong() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.setValueAtTime(155, now + 0.11);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.27);
      if (navigator.vibrate) navigator.vibrate([80, 40, 80]);
    } catch (e) {}
  }

  function playChimeRight() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [660, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.16, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.17);
      });
    } catch (e) {}
  }

  function playFanfare() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.18, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.29);
      });
    } catch (e) {}
  }

  // ========================================================================
  // HELPERS & PERSISTENCE
  // ========================================================================
  function mByCode(code) {
    return MERIDIANS.find(m => m.code === code);
  }

  function ptLabel(meridianCode, val) {
    if (typeof val === "number") return `${meridianCode}${val}`;
    return String(val);
  }

  function ptFull(code) {
    const ko = POINT_NAMES[code];
    let altText = "";
    if (code.startsWith("UB")) altText = ` / BL${code.slice(2)}`;
    else if (code.startsWith("KD")) altText = ` / KI${code.slice(2)}`;
    else if (code.startsWith("RN")) altText = ` / CV${code.slice(2)}`;
    else if (code.startsWith("LV")) altText = ` / LR${code.slice(2)}`;
    return `${code}${altText}${ko ? ` (${ko})` : ""}`;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function loadGameSave() {
    try {
      const raw = localStorage.getItem(GAME_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { bestScore: 0, bestCombo: 0, soundOn: true, mastered: {} };
  }

  function saveGameSave() {
    try {
      localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(gameSave));
    } catch (e) {}
  }

  let gameSave = loadGameSave();
  let soundOn = gameSave.soundOn !== undefined ? gameSave.soundOn : true;

  // Default directly to interactive Fill-in-the-Blank Board!
  let subMode = "board"; // board | speed | match

  // Board Fill-in state
  let boardTab = "shu"; // shu | big
  let boardMode = "quiz"; // study | quiz
  let boardInputStyle = "keypad"; // keypad | choice
  let boardHideAll = false;
  let boardRevealed = {};
  let boardBlanks = {}; // key -> { code, col, answer, options, solved, wrongCount, hadWrong }
  let boardActiveCell = null;
  let boardTypedPrefix = ""; // e.g., for Front-Mu ("LU", "ST", "RN", "LV", "GB") or Back-Shu ("UB")
  let boardTypedNum = "";
  let boardShake = false;
  let boardCombo = 0;
  let boardMistakes = 0;
  let boardPreset = "shu_all";
  let boardStatusMsg = "빈칸을 채워보세요! 틀리면 '삐!' 소리가 나고 맞을 때까지 반복 연습합니다.";
  let boardStatusType = "info"; // info | ok | err

  // Speed quiz state
  let currentScope = "mixed_all";
  let survivalMode = true;
  let sqQueue = [];
  let sqIdx = 0;
  let sqScore = 0;
  let sqCombo = 0;
  let sqMaxCombo = 0;
  let sqHearts = 3;
  let sqCorrect = 0;
  let sqWrongItems = [];
  let sqAnswered = null;
  let sqRetryOnly = false;

  // Memory Match state
  let matchScope = "yuan";
  let matchCards = [];
  let matchFlipped = [];
  let matchMatchedIds = {};
  let matchMoves = 0;
  let matchStartTime = 0;
  let matchTimerInterval = null;
  let matchElapsedSec = 0;
  let matchLock = false;

  // Practical 25 Points state
  let pracZone = "all"; // all | medial | lateral | knee
  let pracMode = "quiz"; // study | quiz
  let pracHideCode = false;
  let pracRevealed = {};
  let pracQueue = [];
  let pracIdx = 0;
  let pracScore = 0;
  let pracCombo = 0;
  let pracAnswered = null;
  let pracWrongs = [];
  let pracRetryOnly = false;

  // ========================================================================
  // BOARD FILL-IN DRILL LOGIC (핵심: 빈자리 숫자 채우기 + 틀리면 삐!)
  // ========================================================================
  function cellKey(tab, mCode, colKey) {
    return `${tab}|${mCode}|${colKey}`;
  }

  function needsPrefixChoice(tab, colKey) {
    return tab === "inf" || (tab === "big" && (colKey === "mu" || colKey === "shu"));
  }

  function infByKey(key) {
    return INFLUENTIAL_8.find(x => x.key === key);
  }

  function setupActiveInputDefaults() {
    boardTypedNum = "";
    boardTypedPrefix = "";
    if (!boardActiveCell || !boardBlanks[boardActiveCell]) return;
    const cell = boardBlanks[boardActiveCell];
    if (boardTab === "big" && cell.col === "shu") {
      boardTypedPrefix = "UB"; // Back-Shu is always UB(BL)
    }
  }

  function buildBoardBlankItem(tab, code, col) {
    if (tab === "inf") {
      const inf = infByKey(code);
      const answerStr = inf.point;
      const others = INFLUENTIAL_8.filter(x => x.key !== code).map(x => x.point);
      const opts = shuffle([answerStr, ...shuffle(others).slice(0, 3)]);
      return {
        code,
        col,
        answer: answerStr,
        options: opts,
        solved: false,
        wrongCount: 0,
        hadWrong: false
      };
    }
    const m = mByCode(code);
    const val = tab === "shu" ? m.shu[col] : m.big[col];
    const answerStr = String(val);
    let opts = [];
    if (tab === "shu") {
      const same = SHU_COLS.map(c => String(m.shu[c.key])).filter(v => v !== answerStr);
      opts = shuffle([answerStr, ...shuffle(same).slice(0, 3)]);
    } else if (col === "mu" || col === "shu") {
      const others = MERIDIANS.filter(o => o.code !== m.code).map(o => String(o.big[col]));
      opts = shuffle([answerStr, ...shuffle(others).slice(0, 3)]);
    } else {
      const pool = [...new Set([
        m.big.yuan, m.big.luo, m.big.xi, m.big.entry, m.big.exit,
        m.shu.well, m.shu.spring, m.shu.stream, m.shu.river, m.shu.sea
      ].map(String))].filter(v => v !== answerStr);
      const extra = ["1", "3", "4", "5", "6", "7", "8", "9", "40", "42", "64"].filter(v => v !== answerStr && !pool.includes(v));
      opts = shuffle([answerStr, ...shuffle([...pool, ...extra]).slice(0, 3)]);
    }
    return {
      code,
      col,
      answer: answerStr,
      options: opts,
      solved: false,
      wrongCount: 0,
      hadWrong: false
    };
  }

  function startBoardChallenge(preset = "shu_all", retryOnlyList = null) {
    boardMode = "quiz";
    boardPreset = preset;
    boardBlanks = {};
    boardActiveCell = null;
    boardCombo = 0;
    boardMistakes = 0;
    boardShake = false;

    let picked = [];
    if (retryOnlyList && retryOnlyList.length) {
      picked = retryOnlyList;
    } else {
      const allKeys = [];
      if (boardTab === "shu") {
        [...PHOTO1_YIN_ORDER, ...PHOTO1_YANG_ORDER].forEach(code => {
          SHU_COLS.forEach(c => allKeys.push({ code, col: c.key }));
        });
      } else if (boardTab === "big") {
        MERIDIANS.forEach(m => {
          BIG_ROWS.forEach(r => allKeys.push({ code: m.code, col: r.key }));
        });
      } else {
        INFLUENTIAL_8.forEach(inf => {
          allKeys.push({ code: inf.key, col: "inf" });
        });
      }

      if (preset === "shu_all" || preset === "big_all" || preset === "inf_all") picked = allKeys;
      else if (preset === "shu_yin") picked = allKeys.filter(k => mByCode(k.code).yinYang === "YIN");
      else if (preset === "shu_yang") picked = allKeys.filter(k => mByCode(k.code).yinYang === "YANG");
      else if (preset === "spring_col") picked = allKeys.filter(k => k.col === "spring");
      else if (preset === "stream_col") picked = allKeys.filter(k => k.col === "stream");
      else if (preset === "yuan_col") picked = allKeys.filter(k => k.col === "yuan");
      else if (preset === "yuan_luo_xi") picked = allKeys.filter(k => ["yuan", "luo", "xi"].includes(k.col));
      else if (preset === "mu_shu_col") picked = allKeys.filter(k => ["mu", "shu"].includes(k.col));
      else if (preset === "entry_exit_col") picked = allKeys.filter(k => ["entry", "exit"].includes(k.col));
      else picked = shuffle(allKeys).slice(0, 15);
    }

    picked.forEach(k => {
      boardBlanks[cellKey(boardTab, k.code, k.col)] = buildBoardBlankItem(boardTab, k.code, k.col);
    });

    const firstKey = Object.keys(boardBlanks)[0];
    if (firstKey) boardActiveCell = firstKey;
    setupActiveInputDefaults();
    boardStatusMsg = retryOnlyList
      ? `❌ 아까 틀렸던 ${picked.length}칸만 다시 채워서 완전히 외우세요!`
      : `총 ${picked.length}칸 빈칸 뚫기 시작! 숫자를 입력하고 확인을 누르세요.`;
    boardStatusType = "info";
    renderGameView();
  }

  function handleBoardCorrect(cell) {
    cell.solved = true;
    boardCombo++;
    if (boardCombo > gameSave.bestCombo) gameSave.bestCombo = boardCombo;
    gameSave.mastered[`${boardTab}_${cell.code}_${cell.col}`] = true;
    saveGameSave();

    if (boardTab === "inf") {
      const inf = infByKey(cell.code);
      boardStatusMsg = `✅ 정답! ${inf.key} (${inf.ko}) → ${ptFull(inf.point)}${boardCombo >= 3 ? ` (🔥 ${boardCombo}연속!)` : ""}`;
    } else {
      const m = mByCode(cell.code);
      const full = ptFull(ptLabel(cell.code, cell.answer));
      boardStatusMsg = `✅ 정답! ${m.code}(${m.shortKo}) → ${full}${boardCombo >= 3 ? ` (🔥 ${boardCombo}연속!)` : ""}`;
    }
    boardStatusType = "ok";

    // Move to next unsolved blank
    const keys = Object.keys(boardBlanks);
    const curPos = keys.indexOf(boardActiveCell);
    let next = keys.slice(curPos + 1).find(k => !boardBlanks[k].solved);
    if (!next) next = keys.find(k => !boardBlanks[k].solved);
    boardActiveCell = next || null;
    setupActiveInputDefaults();

    if (!boardActiveCell) {
      playFanfare();
      boardStatusMsg = `🎉 모든 빈칸 완성! (실수 ${boardMistakes}회)`;
    } else {
      playChimeRight();
    }
    renderGameView();
  }

  function handleBoardWrong(cell, tried) {
    cell.wrongCount++;
    cell.hadWrong = true;
    boardMistakes++;
    boardCombo = 0;
    boardShake = true;
    playBeepWrong();
    const labelWho = boardTab === "inf" ? `${cell.code}(${infByKey(cell.code).ko})` : `${mByCode(cell.code).code}(${mByCode(cell.code).shortKo})`;
    boardStatusMsg = `🔊 삐! 오답 (${tried}) — ${labelWho} 다시 생각해 보세요!`;
    boardStatusType = "err";
    boardTypedNum = "";
    renderGameView();
    setTimeout(() => {
      boardShake = false;
    }, 380);
  }

  function submitBoardKeypad() {
    if (!boardActiveCell || !boardBlanks[boardActiveCell]) return;
    const cell = boardBlanks[boardActiveCell];
    if (cell.solved) return;

    let entered = "";
    if (needsPrefixChoice(boardTab, cell.col)) {
      if (!boardTypedPrefix || !boardTypedNum) {
        playBeepWrong();
        boardStatusMsg = "🔊 삐! 경락 약자(예: RN, UB)와 숫자를 모두 눌러주세요.";
        boardStatusType = "err";
        renderGameView();
        return;
      }
      entered = `${boardTypedPrefix}${boardTypedNum}`;
    } else {
      if (!boardTypedNum) return;
      entered = String(parseInt(boardTypedNum, 10)); // normalize e.g. "09" -> "9"
    }

    if (entered.toUpperCase() === cell.answer.toUpperCase()) {
      handleBoardCorrect(cell);
    } else {
      handleBoardWrong(cell, entered);
    }
  }

  function pickBoardOption(opt) {
    if (!boardActiveCell || !boardBlanks[boardActiveCell]) return;
    const cell = boardBlanks[boardActiveCell];
    if (cell.solved) return;
    if (opt === cell.answer) handleBoardCorrect(cell);
    else handleBoardWrong(cell, opt);
  }

  function clickBoardCell(key, code, col) {
    ensureAudio();
    if (boardMode === "study") {
      if (boardHideAll) boardRevealed[key] = !boardRevealed[key];
      if (boardTab === "inf") {
        const inf = infByKey(code);
        boardStatusMsg = inf.tip;
        boardStatusType = "info";
        renderGameView();
        return;
      }
      const m = mByCode(code);
      const val = boardTab === "shu" ? m.shu[col] : m.big[col];
      const pt = ptLabel(code, val);
      const colLabel = boardTab === "shu"
        ? SHU_COLS.find(c => c.key === col).label
        : BIG_ROWS.find(r => r.key === col).label;
      let note = `${m.ko} · ${colLabel} = ${ptFull(pt)}`;
      if (boardTab === "shu" && m.horary === col) note += " ⭐ 본혈(Horary)";
      if (boardTab === "shu" && m.yinYang === "YIN" && col === "stream") note += " (= 원혈)";
      if (boardTab === "big" && col === "entry" && m.big.entryEx) note += " ⚠️ 입혈 예외(LI4)";
      if (boardTab === "big" && col === "exit" && m.big.exitEx) note += " ⚠️ 출혈 예외";
      boardStatusMsg = note;
      boardStatusType = "info";
      renderGameView();
      return;
    }

    if (boardBlanks[key] && !boardBlanks[key].solved) {
      boardActiveCell = key;
      setupActiveInputDefaults();
      renderGameView();
    }
  }

  // ========================================================================
  // MODE 2: SPEED QUIZ LOGIC
  // ========================================================================
  function buildShuQuestions(yinYangFilter) {
    const items = [];
    MERIDIANS.forEach(m => {
      if (yinYangFilter && m.yinYang !== yinYangFilter) return;
      SHU_COLS.forEach(col => {
        const num = m.shu[col.key];
        const ans = ptLabel(m.code, num);
        const elem = m.yinYang === "YIN" ? col.yinElem : col.yangElem;
        const isHorary = m.horary === col.key;
        const sameMeridianNums = SHU_COLS.map(c => m.shu[c.key]).filter(n => n !== num);
        const distractors = shuffle(sameMeridianNums).slice(0, 3).map(n => ptLabel(m.code, n));
        const options = shuffle([ans, ...distractors]);
        const tip = [
          `${m.ko}(${m.elem})의 ${col.label} = ${elem}`,
          isHorary ? `⭐ 본혈(Horary point)` : "",
          m.yinYang === "YIN" && col.key === "stream" ? `💡 음경 수혈(Stream) = 원혈(Yuan)` : "",
          `적응증: ${col.ind}`
        ].filter(Boolean).join(" · ");

        items.push({
          id: `shu_${m.code}_${col.key}`,
          badge: `${m.yinYang} · ${m.channel6}`,
          badgeColor: m.color,
          prompt: `${m.code} (${m.shortKo}) 의 ${col.label} 은?`,
          sub: `오행: ${elem}${isHorary ? " · ⭐ 본혈(Horary)" : ""}`,
          answer: ans,
          options,
          tip
        });
      });
    });
    return items;
  }

  function buildBigQuestions(rowKeys) {
    const items = [];
    MERIDIANS.forEach(m => {
      rowKeys.forEach(rk => {
        const rowDef = BIG_ROWS.find(r => r.key === rk);
        const rawVal = m.big[rk];
        const ans = ptLabel(m.code, rawVal);

        let distractorPool = [];
        if (rk === "mu" || rk === "shu") {
          distractorPool = MERIDIANS.filter(o => o.code !== m.code).map(o => ptLabel(o.code, o.big[rk]));
        } else if (rk === "entry" || rk === "exit") {
          if (rk === "entry") {
            distractorPool = [`${m.code}4`, `${m.code}7`, `${m.code}9`, `${m.code}2`, `${m.code}11`].filter(x => x !== ans);
          } else {
            const cands = [
              `${m.code}${m.big.yuan}`, `${m.code}${m.big.luo}`, `${m.code}${m.big.xi}`,
              `${m.code}${m.shu.well}`, `${m.code}${m.shu.sea}`, `${m.code}14`, `${m.code}21`, `${m.code}22`, `${m.code}67`
            ];
            distractorPool = [...new Set(cands)].filter(x => x !== ans);
          }
        } else {
          const sameMer = [
            m.big.yuan, m.big.luo, m.big.xi,
            m.shu.well, m.shu.spring, m.shu.stream, m.shu.river, m.shu.sea
          ].map(n => ptLabel(m.code, n));
          distractorPool = [...new Set(sameMer)].filter(x => x !== ans);
          if (distractorPool.length < 3) {
            const extra = [1, 3, 4, 5, 6, 7, 8, 9, 40, 42, 64].map(n => ptLabel(m.code, n)).filter(x => x !== ans && !distractorPool.includes(x));
            distractorPool = [...distractorPool, ...extra];
          }
        }

        const options = shuffle([ans, ...shuffle(distractorPool).slice(0, 3)]);
        let tip = `${m.ko}의 ${rowDef.label} → ${ptFull(ans)}`;
        if (rk === "yuan" && m.yinYang === "YIN") tip += " | 💡 음경은 수혈 = 원혈!";
        else if (rk === "yuan" && m.yinYang === "YANG") tip += " | 💡 양경은 별도 원혈!";
        if (rk === "entry" && m.big.entryEx) tip += " | ⚠️ 예외! LI1이 아니라 LI4(합곡)!";
        if (rk === "exit" && m.big.exitEx) tip += " | ⚠️ 예외 출혈(표 밑줄 강조)!";

        items.push({
          id: `big_${m.code}_${rk}`,
          badge: `${m.group3} · ${m.shortKo}`,
          badgeColor: m.color,
          prompt: `${m.code} (${m.shortKo}) 의 ${rowDef.label} 은?`,
          sub: `${m.ko} (${m.group3})`,
          answer: ans,
          options,
          tip
        });
      });
    });
    return items;
  }

  function buildRuleQuestions() {
    const items = [];
    MERIDIANS.forEach(m => {
      const col = SHU_COLS.find(c => c.key === m.horary);
      const ans = ptLabel(m.code, m.shu[m.horary]);
      const others = SHU_COLS.map(c => ptLabel(m.code, m.shu[c.key])).filter(x => x !== ans);
      items.push({
        id: `rule_horary_${m.code}`,
        badge: "⭐ 본혈 (Horary Point)",
        badgeColor: m.color,
        prompt: `${m.code} (${m.shortKo}, 오행=${m.elem}) 의 본혈(Horary, 표 굵은글씨)은?`,
        sub: `경락 자체 오행(${m.elem})과 오수혈 오행이 일치하는 혈!`,
        answer: ans,
        options: shuffle([ans, ...shuffle(others).slice(0, 3)]),
        tip: `${m.ko}(${m.elem})의 ${col.label} = ${ptFull(ans)}가 ${m.elem}혈이라 본혈입니다.`
      });
    });

    const exList = [
      { code: "LI", kind: "ENTRY", ans: "LI4", wrong: ["LI1", "LI11", "LI20"], tip: "대장경 입혈 예외! LI1이 아니라 LI4(합곡)." },
      { code: "LU", kind: "EXIT", ans: "LU7", wrong: ["LU11", "LU9", "LU1"], tip: "폐경 출혈 예외! LU7(열결)." },
      { code: "ST", kind: "EXIT", ans: "ST42", wrong: ["ST45", "ST44", "ST36"], tip: "위경 출혈 예외! ST42(충양)." },
      { code: "KD", kind: "EXIT", ans: "KD22", wrong: ["KD27", "KD1", "KD10"], tip: "신경 출혈 예외! KD22(보랑)." },
      { code: "PC", kind: "EXIT", ans: "PC8", wrong: ["PC9", "PC7", "PC6"], tip: "심포경 출혈 예외! PC8(노궁)." },
      { code: "SJ", kind: "EXIT", ans: "SJ22", wrong: ["SJ23", "SJ21", "SJ10"], tip: "삼초경 출혈 예외! SJ22(화료)." },
      { code: "GB", kind: "EXIT", ans: "GB41", wrong: ["GB44", "GB43", "GB40"], tip: "담경 출혈 예외! GB41(족임읍)." }
    ];
    exList.forEach(e => {
      const m = mByCode(e.code);
      items.push({
        id: `rule_ex_${e.code}_${e.kind}`,
        badge: "⚠️ 입출혈 예외 (Bold+밑줄)",
        badgeColor: m.color,
        prompt: `${e.code} (${m.shortKo}) 의 ${e.kind === "ENTRY" ? "ENTRY (입혈)" : "EXIT (출혈)"} 은?`,
        sub: "첫/끝 혈과 다른 예외 혈자리!",
        answer: e.ans,
        options: shuffle([e.ans, ...e.wrong]),
        tip: e.tip
      });
    });

    const concepts = [
      {
        id: "rule_elem_yin",
        prompt: "음경(Yin) 오수혈의 오행 순서 (Well → Spring → Stream → River → Sea)는?",
        sub: "Photo 1 왼쪽 표 상단",
        answer: "목(Wood) → 화(Fire) → 토(Earth) → 금(Metal) → 수(Water)",
        options: shuffle([
          "목(Wood) → 화(Fire) → 토(Earth) → 금(Metal) → 수(Water)",
          "금(Metal) → 수(Water) → 목(Wood) → 화(Fire) → 토(Earth)",
          "화(Fire) → 토(Earth) → 금(Metal) → 수(Water) → 목(Wood)",
          "토(Earth) → 금(Metal) → 수(Water) → 목(Wood) → 화(Fire)"
        ]),
        tip: "음정목(陰井木): 목-화-토-금-수!"
      },
      {
        id: "rule_elem_yang",
        prompt: "양경(Yang) 오수혈의 오행 순서 (Well → Spring → Stream → River → Sea)는?",
        sub: "Photo 1 오른쪽 표 상단",
        answer: "금(Metal) → 수(Water) → 목(Wood) → 화(Fire) → 토(Earth)",
        options: shuffle([
          "금(Metal) → 수(Water) → 목(Wood) → 화(Fire) → 토(Earth)",
          "목(Wood) → 화(Fire) → 토(Earth) → 금(Metal) → 수(Water)",
          "수(Water) → 목(Wood) → 화(Fire) → 토(Earth) → 금(Metal)",
          "목(Wood) → 토(Earth) → 수(Water) → 화(Fire) → 금(Metal)"
        ]),
        tip: "양정금(陽井金): 금-수-목-화-토!"
      },
      {
        id: "rule_well_ind",
        prompt: "오수혈 중 정신·신지 질환, 심하만, 의식 소실(Mental illness, fullness below heart)에는?",
        sub: "Five Transporting Points",
        answer: "Jing-Well (정혈)",
        options: shuffle(["Jing-Well (정혈)", "Ying-Spring (형혈)", "Shu-Stream (수혈)", "He-Sea (합혈)"]),
        tip: "정주심하만(Jing-Well) = 신지·정신 질환, 심하 비만, 구급!"
      },
      {
        id: "rule_ying_ind",
        prompt: "오수혈 중 열병 / 신열(Febrile, Body heat)을 치료하는 혈은?",
        sub: "Five Transporting Points",
        answer: "Ying-Spring (형혈)",
        options: shuffle(["Jing-Well (정혈)", "Ying-Spring (형혈)", "Shu-Stream (수혈)", "He-Sea (합혈)"]),
        tip: "형주신열(Ying-Spring = Febrile/Heat)!"
      },
      {
        id: "rule_shu_ind",
        prompt: "오수혈 중 몸이 무겁고 관절통(Bi, Wind, Damp, Heaviness)에는?",
        sub: "Five Transporting Points",
        answer: "Shu-Stream (수혈)",
        options: shuffle(["Jing-Well (정혈)", "Ying-Spring (형혈)", "Shu-Stream (수혈)", "Jing-River (경혈)"]),
        tip: "수주체중절통(Shu-Stream) = 습·비증·관절통!"
      },
      {
        id: "rule_river_ind",
        prompt: "오수혈 중 천식, 기침, 한열(Asthma, cough, hot/cold)에는?",
        sub: "Five Transporting Points",
        answer: "Jing-River (경혈)",
        options: shuffle(["Ying-Spring (형혈)", "Shu-Stream (수혈)", "Jing-River (경혈)", "He-Sea (합혈)"]),
        tip: "경주천해한열(Jing-River) = 기침·천식·오한발열!"
      },
      {
        id: "rule_sea_ind",
        prompt: "오수혈 중 육부 질환, 위장·장 역기/설사(Fu organs, Stomach, Intestines)에는?",
        sub: "Five Transporting Points",
        answer: "He-Sea (합혈)",
        options: shuffle(["Jing-Well (정혈)", "Shu-Stream (수혈)", "Jing-River (경혈)", "He-Sea (합혈)"]),
        tip: "합주역기이설(He-Sea) = 육부·위장 질환!"
      }
    ];
    concepts.forEach(c => items.push({ badge: "📘 핵심 법칙", badgeColor: "#38bdf8", ...c }));
    return items;
  }

  function buildInfluentialQuestions() {
    return INFLUENTIAL_8.map(inf => {
      const others = INFLUENTIAL_8.filter(x => x.key !== inf.key).map(x => x.point);
      return {
        id: `inf_${inf.key}`,
        badge: "🌟 팔회혈 (8 Influential)",
        badgeColor: inf.color,
        prompt: `8 Influential Points — ${inf.key} (${inf.ko}) 는?`,
        sub: "Photo 3: 팔회혈 표",
        answer: inf.point,
        options: shuffle([inf.point, ...shuffle(others).slice(0, 3)]),
        tip: inf.tip
      };
    });
  }

  function getSpeedPool(scope) {
    if (scope === "all_shu") return buildShuQuestions(null);
    if (scope === "yin_shu") return buildShuQuestions("YIN");
    if (scope === "yang_shu") return buildShuQuestions("YANG");
    if (scope === "yuan") return buildBigQuestions(["yuan"]);
    if (scope === "yuan_luo_xi") return buildBigQuestions(["yuan", "luo", "xi"]);
    if (scope === "mu_shu") return buildBigQuestions(["mu", "shu"]);
    if (scope === "influential") return buildInfluentialQuestions();
    if (scope === "entry_exit") return buildBigQuestions(["entry", "exit"]);
    if (scope === "horary_rule") return buildRuleQuestions();
    return [
      ...buildBigQuestions(["yuan", "luo", "xi", "mu", "shu"]),
      ...buildShuQuestions(null),
      ...buildInfluentialQuestions(),
      ...buildRuleQuestions()
    ];
  }

  function startSpeedGame(customItems = null) {
    sqRetryOnly = !!customItems;
    sqQueue = shuffle(customItems || getSpeedPool(currentScope));
    sqIdx = 0;
    sqScore = 0;
    sqCombo = 0;
    sqMaxCombo = 0;
    sqHearts = 3;
    sqCorrect = 0;
    sqWrongItems = [];
    sqAnswered = null;
    renderGameView();
  }

  function answerSpeed(chosen) {
    if (sqAnswered) return;
    ensureAudio();
    const item = sqQueue[sqIdx];
    const isCorrect = chosen === item.answer;
    sqAnswered = { chosen, isCorrect };

    if (isCorrect) {
      playChimeRight();
      sqCorrect++;
      sqCombo++;
      if (sqCombo > sqMaxCombo) sqMaxCombo = sqCombo;
      sqScore += 100 + Math.min(sqCombo - 1, 10) * 20;
      gameSave.mastered[item.id] = true;
    } else {
      playBeepWrong();
      sqCombo = 0;
      if (survivalMode) sqHearts--;
      sqWrongItems.push(item);
    }

    if (sqScore > gameSave.bestScore) gameSave.bestScore = sqScore;
    if (sqMaxCombo > gameSave.bestCombo) gameSave.bestCombo = sqMaxCombo;
    saveGameSave();
    renderGameView();
  }

  function nextSpeed() {
    if (survivalMode && sqHearts <= 0) sqIdx = sqQueue.length;
    else sqIdx++;
    sqAnswered = null;
    renderGameView();
  }

  // ========================================================================
  // MODE 3: MEMORY MATCH
  // ========================================================================
  function stopMatchTimer() {
    if (matchTimerInterval) {
      clearInterval(matchTimerInterval);
      matchTimerInterval = null;
    }
  }

  function buildMatchPairs() {
    let pairs = [];
    if (matchScope === "yuan") {
      pairs = shuffle(MERIDIANS).slice(0, 6).map(m => ({
        id: `m_${m.code}_yuan`,
        left: `${m.code} (${m.shortKo})\n원혈 (Yuan)`,
        right: ptLabel(m.code, m.big.yuan) + (POINT_NAMES[ptLabel(m.code, m.big.yuan)] ? `\n(${POINT_NAMES[ptLabel(m.code, m.big.yuan)]})` : ""),
        color: m.color
      }));
    } else if (matchScope === "luo") {
      pairs = shuffle(MERIDIANS).slice(0, 6).map(m => ({
        id: `m_${m.code}_luo`,
        left: `${m.code} (${m.shortKo})\n낙혈 (Luo)`,
        right: ptLabel(m.code, m.big.luo) + (POINT_NAMES[ptLabel(m.code, m.big.luo)] ? `\n(${POINT_NAMES[ptLabel(m.code, m.big.luo)]})` : ""),
        color: m.color
      }));
    } else if (matchScope === "mu") {
      pairs = shuffle(MERIDIANS).slice(0, 6).map(m => ({
        id: `m_${m.code}_mu`,
        left: `${m.code} (${m.shortKo})\n복모혈 (Front-Mu)`,
        right: `${m.big.mu}\n(${POINT_NAMES[m.big.mu] || ""})`,
        color: m.color
      }));
    } else if (matchScope === "back_shu") {
      pairs = shuffle(MERIDIANS).slice(0, 6).map(m => ({
        id: `m_${m.code}_bshu`,
        left: `${m.code} (${m.shortKo})\n배수혈 (Back-Shu)`,
        right: `${m.big.shu}\n(${POINT_NAMES[m.big.shu] || ""})`,
        color: m.color
      }));
    } else if (matchScope === "influential") {
      pairs = shuffle(INFLUENTIAL_8).slice(0, 6).map(inf => ({
        id: `m_inf_${inf.key}`,
        left: `${inf.key}\n${inf.ko}`,
        right: `${inf.point}\n(${POINT_NAMES[inf.point] || ""})`,
        color: inf.color
      }));
    } else if (matchScope === "shu_spring_sea") {
      const mPick = shuffle(MERIDIANS).slice(0, 6);
      pairs = mPick.map((m, idx) => {
        const colKey = idx % 2 === 0 ? "spring" : "sea";
        const colName = colKey === "spring" ? "형혈 (Spring)" : "합혈 (Sea)";
        const pt = ptLabel(m.code, m.shu[colKey]);
        return {
          id: `m_${m.code}_${colKey}`,
          left: `${m.code} (${m.shortKo})\n${colName}`,
          right: `${pt}\n(${POINT_NAMES[pt] || ""})`,
          color: m.color
        };
      });
    } else {
      const pickedM = shuffle(MERIDIANS).slice(0, 6);
      const types = ["yuan", "luo", "xi", "mu", "shu", "spring"];
      pairs = pickedM.map((m, i) => {
        const t = types[i % types.length];
        if (t === "spring") {
          const pt = ptLabel(m.code, m.shu.spring);
          return { id: `m_${m.code}_spr`, left: `${m.code} (${m.shortKo})\n형혈 (Spring)`, right: `${pt}\n(${POINT_NAMES[pt] || ""})`, color: m.color };
        }
        const row = BIG_ROWS.find(r => r.key === t);
        const pt = ptLabel(m.code, m.big[t]);
        return { id: `m_${m.code}_${t}`, left: `${m.code} (${m.shortKo})\n${row.short}`, right: `${pt}\n(${POINT_NAMES[pt] || ""})`, color: m.color };
      });
    }
    return pairs;
  }

  function startMatchGame() {
    stopMatchTimer();
    const pairs = buildMatchPairs();
    const cards = [];
    pairs.forEach(p => {
      cards.push({ uid: `${p.id}_L`, pairId: p.id, text: p.left, side: "Q", color: p.color });
      cards.push({ uid: `${p.id}_R`, pairId: p.id, text: p.right, side: "A", color: p.color });
    });
    matchCards = shuffle(cards);
    matchFlipped = [];
    matchMatchedIds = {};
    matchMoves = 0;
    matchElapsedSec = 0;
    matchLock = false;
    matchStartTime = Date.now();
    matchTimerInterval = setInterval(() => {
      if (Object.keys(matchMatchedIds).length >= 6) {
        stopMatchTimer();
        return;
      }
      matchElapsedSec = Math.floor((Date.now() - matchStartTime) / 1000);
      const el = document.getElementById("pgMatchTimer");
      if (el) el.textContent = `${matchElapsedSec}초`;
    }, 500);
    renderGameView();
  }

  function clickMatchCard(uid) {
    ensureAudio();
    if (matchLock) return;
    const card = matchCards.find(c => c.uid === uid);
    if (!card || matchMatchedIds[card.pairId]) return;
    if (matchFlipped.includes(uid)) return;

    matchFlipped.push(uid);
    renderGameView();

    if (matchFlipped.length === 2) {
      matchMoves++;
      const [c1, c2] = matchFlipped.map(id => matchCards.find(c => c.uid === id));
      if (c1.pairId === c2.pairId) {
        matchMatchedIds[c1.pairId] = true;
        matchFlipped = [];
        if (Object.keys(matchMatchedIds).length >= 6) {
          stopMatchTimer();
          playFanfare();
          gameSave.bestScore = Math.max(gameSave.bestScore, Math.max(100, 600 - matchMoves * 20));
          saveGameSave();
        } else {
          playChimeRight();
        }
        renderGameView();
      } else {
        playBeepWrong();
        matchLock = true;
        setTimeout(() => {
          matchFlipped = [];
          matchLock = false;
          renderGameView();
        }, 600);
      }
    }
  }

  // ========================================================================
  // RENDERING
  // ========================================================================
  function esc(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderGameView() {
    const root = document.getElementById("viewGame");
    if (!root) return;

    if (subMode !== "match") stopMatchTimer();

    // Initialize default board blanks on first visit
    if (subMode === "board" && boardMode === "quiz" && !Object.keys(boardBlanks).length) {
      startBoardChallenge("shu_all");
      return;
    }

    const headerHtml = `
      <div class="pg-top-card">
        <div class="pg-subtabs">
          <button class="pg-subtab ${subMode === "board" ? "active" : ""}" onclick="PG.setSubMode('board')">🧩 표 빈칸 숫자 채우기</button>
          <button class="pg-subtab ${subMode === "practical" ? "active" : ""}" onclick="PG.setSubMode('practical')">📍 실기 25혈 위치·자침</button>
          <button class="pg-subtab ${subMode === "speed" ? "active" : ""}" onclick="PG.setSubMode('speed')">⚡ 스피드 콤보 퀴즈</button>
          <button class="pg-subtab ${subMode === "match" ? "active" : ""}" onclick="PG.setSubMode('match')">🃏 카드 짝맞추기</button>
        </div>
        <div class="pg-records">
          <button class="btn ${soundOn ? "active-toggle" : ""}" style="padding:4px 10px; font-size:0.8rem;" onclick="PG.toggleSound()">
            ${soundOn ? "🔊 효과음 ON (틀리면 삐!)" : "🔇 무음"}
          </button>
          <span>🔥 최대연속: <b>${gameSave.bestCombo}</b></span>
          <span>✅ 마스터: <b>${Object.keys(gameSave.mastered).length}</b>혈</span>
        </div>
      </div>
    `;

    let bodyHtml = "";
    if (subMode === "board") bodyHtml = renderBoardHtml();
    else if (subMode === "practical") bodyHtml = renderPracticalHtml();
    else if (subMode === "speed") bodyHtml = renderSpeedHtml();
    else bodyHtml = renderMatchHtml();

    root.innerHTML = headerHtml + bodyHtml;
  }

  function renderBoardHtml() {
    const blanksArr = Object.values(boardBlanks);
    const solvedCount = blanksArr.filter(b => b.solved).length;
    const totalBlanks = blanksArr.length;
    const wrongCells = blanksArr.filter(b => b.hadWrong);

    const toolbar = `
      <div class="filter-panel" style="margin-bottom:10px;">
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <button class="pill ${boardTab === "shu" ? "active" : ""}" onclick="PG.setBoardTab('shu')">🖐️ 표 1: 오수혈 (60칸)</button>
          <button class="pill ${boardTab === "big" ? "active" : ""}" onclick="PG.setBoardTab('big')">⭐ 표 2: 원·낙·극·모·수 (84칸)</button>
          <button class="pill ${boardTab === "inf" ? "active" : ""}" onclick="PG.setBoardTab('inf')">🌟 표 3: 팔회혈 (8칸)</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; padding-top:8px; border-top:1px solid var(--border);">
          ${boardTab === "shu" ? `
            <button class="btn ${boardMode === "quiz" && boardPreset === "shu_all" ? "fire" : ""}" onclick="PG.startBoard('shu_all')">🧩 오수혈 전체 채우기 (60칸)</button>
            <button class="btn ${boardMode === "quiz" && boardPreset === "shu_yin" ? "primary" : ""}" onclick="PG.startBoard('shu_yin')">🌙 음경만 (30칸)</button>
            <button class="btn ${boardMode === "quiz" && boardPreset === "shu_yang" ? "primary" : ""}" onclick="PG.startBoard('shu_yang')">☀️ 양경만 (30칸)</button>
            <button class="btn ${boardMode === "quiz" && boardPreset === "random15" ? "primary" : ""}" onclick="PG.startBoard('random15')">🎲 랜덤 15칸</button>
          ` : boardTab === "big" ? `
            <button class="btn ${boardMode === "quiz" && boardPreset === "yuan_col" ? "fire" : ""}" onclick="PG.startBoard('yuan_col')">⭐ 원혈만 채우기 (12칸)</button>
            <button class="btn ${boardMode === "quiz" && boardPreset === "yuan_luo_xi" ? "primary" : ""}" onclick="PG.startBoard('yuan_luo_xi')">⚡ 원·낙·극 (36칸)</button>
            <button class="btn ${boardMode === "quiz" && boardPreset === "mu_shu_col" ? "primary" : ""}" onclick="PG.startBoard('mu_shu_col')">🎯 복모·배수 (24칸)</button>
            <button class="btn ${boardMode === "quiz" && boardPreset === "entry_exit_col" ? "primary" : ""}" onclick="PG.startBoard('entry_exit_col')">🚪 입·출혈 (24칸)</button>
            <button class="btn ${boardMode === "quiz" && boardPreset === "big_all" ? "primary" : ""}" onclick="PG.startBoard('big_all')">🔥 표 2 전체 (84칸)</button>
          ` : `
            <button class="btn ${boardMode === "quiz" && boardPreset === "inf_all" ? "fire" : ""}" onclick="PG.startBoard('inf_all')">🌟 팔회혈 8칸 모두 채우기</button>
          `}
          <button class="btn ${boardMode === "study" ? "active-toggle" : ""}" onclick="PG.setBoardStudy()">👀 정답표 보기</button>
          ${boardMode === "quiz" ? `
            <button class="btn ${boardInputStyle === "keypad" ? "active-toggle" : ""}" onclick="PG.toggleInputStyle()">
              ${boardInputStyle === "keypad" ? "⌨️ 숫자 직접 입력 중" : "🔘 4지선다 선택 중"}
            </button>
          ` : `
            <button class="btn ${boardHideAll ? "active-toggle" : ""}" onclick="PG.toggleBoardHide()">
              ${boardHideAll ? "🙈 가림 ON (눌러서 확인)" : "👁️ 전체 가리기"}
            </button>
          `}
        </div>
      </div>
    `;

    // Status Banner
    const statusCls = boardStatusType === "err" ? "pg-status err" : boardStatusType === "ok" ? "pg-status ok" : "pg-status";
    const statusBanner = `<div class="${statusCls} ${boardShake ? "pg-shake" : ""}">${esc(boardStatusMsg)}</div>`;

    // Table HTML (placed above keypad on mobile, or keypad sticky right below table? Let's put active prompt + keypad right BELOW table or sticky/compact above table so user can see BOTH the highlighted cell in the chart and the keypad!)
    let tableHtml = "";
    if (boardTab === "shu") {
      tableHtml = `
        <div class="cheat-section" style="padding:10px; margin-bottom:10px;">
          <div style="overflow-x:auto;">
            <table class="pg-table">
              <thead>
                <tr>
                  <th>구분</th>
                  <th>경락</th>
                  ${SHU_COLS.map(c => `<th>${c.short}<br><small>음:${c.yinElem.split(" ")[0]}·양:${c.yangElem.split(" ")[0]}</small></th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${[...PHOTO1_YIN_ORDER, ...PHOTO1_YANG_ORDER].map((code, i) => {
                  const m = mByCode(code);
                  const divider = i === 6 ? `<tr><td colspan="7" style="background:var(--bg-elev); text-align:center; font-weight:800; color:var(--accent); font-size:0.76rem;">☀️ YANG (금 · 수 · 목 · 화 · 토)</td></tr>` : "";
                  const topHdr = i === 0 ? `<tr><td colspan="7" style="background:var(--bg-elev); text-align:center; font-weight:800; color:var(--accent); font-size:0.76rem;">🌙 YIN (목 · 화 · 토 · 금 · 수)</td></tr>` : "";
                  return topHdr + divider + `
                    <tr>
                      <td style="font-size:0.7rem; color:var(--text-muted); font-weight:700;">${m.channel6}</td>
                      <td style="background:${m.color}; color:#0f172a; font-weight:900;">${m.code}<br><small>${m.shortKo}</small></td>
                      ${SHU_COLS.map(c => {
                        const key = cellKey("shu", m.code, c.key);
                        const val = String(m.shu[c.key]);
                        const blank = boardMode === "quiz" ? boardBlanks[key] : null;
                        const isHorary = m.horary === c.key;
                        const isActive = boardActiveCell === key;
                        let cellCls = "pg-cell";
                        let disp = isHorary ? `<b><u>${val}</u></b>` : val;
                        if (boardMode === "study" && boardHideAll && !boardRevealed[key]) {
                          cellCls += " pg-masked";
                          disp = "?";
                        } else if (blank) {
                          if (blank.solved) {
                            cellCls += blank.hadWrong ? " pg-cell-fixed" : " pg-cell-ok";
                          } else {
                            cellCls += isActive ? (boardShake ? " pg-cell-active pg-shake" : " pg-cell-active") : " pg-cell-blank";
                            disp = isActive ? "✎" : "?";
                          }
                        }
                        return `<td class="${cellCls}" onclick="PG.clickCell('${key}','${m.code}','${c.key}')">${disp}</td>`;
                      }).join("")}
                    </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (boardTab === "big") {
      tableHtml = `
        <div class="cheat-section" style="padding:10px; margin-bottom:10px;">
          <div style="overflow-x:auto;">
            <table class="pg-table">
              <thead>
                <tr>
                  <th>구분</th>
                  ${MERIDIANS.map(m => `<th style="background:${m.color}; color:#0f172a; font-weight:900;">${m.code}<br><small>${m.shortKo}</small></th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${BIG_ROWS.map(r => `
                  <tr>
                    <td style="font-weight:800; font-size:0.74rem; white-space:nowrap; background:var(--bg-elev);">${r.short}<br><small style="color:var(--text-muted);">${r.key.toUpperCase()}</small></td>
                    ${MERIDIANS.map(m => {
                      const key = cellKey("big", m.code, r.key);
                      const val = String(m.big[r.key]);
                      const isEx = (r.key === "entry" && m.big.entryEx) || (r.key === "exit" && m.big.exitEx);
                      const blank = boardMode === "quiz" ? boardBlanks[key] : null;
                      const isActive = boardActiveCell === key;
                      let cellCls = "pg-cell";
                      let disp = isEx ? `<b style="color:var(--fire);"><u>${val}</u></b>` : val;
                      if (boardMode === "study" && boardHideAll && !boardRevealed[key]) {
                        cellCls += " pg-masked";
                        disp = "?";
                      } else if (blank) {
                        if (blank.solved) {
                          cellCls += blank.hadWrong ? " pg-cell-fixed" : " pg-cell-ok";
                        } else {
                          cellCls += isActive ? (boardShake ? " pg-cell-active pg-shake" : " pg-cell-active") : " pg-cell-blank";
                          disp = isActive ? "✎" : "?";
                        }
                      }
                      return `<td class="${cellCls}" onclick="PG.clickCell('${key}','${m.code}','${r.key}')">${disp}</td>`;
                    }).join("")}
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else {
      tableHtml = `
        <div class="cheat-section" style="padding:12px; margin-bottom:10px;">
          <table class="pg-table" style="font-size:0.98rem;">
            <thead>
              <tr>
                <th colspan="2" style="padding:9px; font-size:1rem;">8 Influential Points (팔회혈)</th>
              </tr>
            </thead>
            <tbody>
              ${INFLUENTIAL_8.map(inf => {
                const key = cellKey("inf", inf.key, "inf");
                const val = inf.point;
                const blank = boardMode === "quiz" ? boardBlanks[key] : null;
                const isActive = boardActiveCell === key;
                let cellCls = "pg-cell";
                let disp = `${val} <small style="color:var(--text-muted); font-weight:600;">(${POINT_NAMES[val] || ""})</small>`;
                if (boardMode === "study" && boardHideAll && !boardRevealed[key]) {
                  cellCls += " pg-masked";
                  disp = "?";
                } else if (blank) {
                  if (blank.solved) {
                    cellCls += blank.hadWrong ? " pg-cell-fixed" : " pg-cell-ok";
                  } else {
                    cellCls += isActive ? (boardShake ? " pg-cell-active pg-shake" : " pg-cell-active") : " pg-cell-blank";
                    disp = isActive ? "✎" : "?";
                  }
                }
                return `
                  <tr>
                    <td style="background:${inf.color}; color:#0f172a; font-weight:900; width:46%; padding:10px 8px;">
                      ${inf.key} <small style="font-weight:700;">(${inf.ko})</small>
                    </td>
                    <td class="${cellCls}" style="padding:10px 8px; font-size:1.05rem;" onclick="PG.clickCell('${key}','${inf.key}','inf')">${disp}</td>
                  </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>`;
    }

    // Active Keypad / Completion Panel
    let controlPanel = "";
    if (boardMode === "quiz") {
      if (totalBlanks > 0 && solvedCount === totalBlanks) {
        controlPanel = `
          <div class="result-card" style="padding:20px; margin-bottom:12px;">
            <div style="font-size:1.35rem; font-weight:900; color:var(--ok); margin-bottom:6px;">🎉 ${totalBlanks}칸 모두 완주!</div>
            <p style="color:var(--text-muted); margin:0 0 14px;">
              실수 총 <b>${boardMistakes}회</b> · 주황색 칸은 한 번 틀렸던 혈자리입니다.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center;">
              ${wrongCells.length ? `
                <button class="btn fire" onclick="PG.retryBoardWrongs()">❌ 틀렸던 ${wrongCells.length}칸만 다시 채우기</button>
              ` : ""}
              <button class="btn primary" onclick="PG.startBoard('${boardPreset}')">🔄 전체 다시 채우기</button>
            </div>
          </div>`;
      } else if (boardActiveCell && boardBlanks[boardActiveCell]) {
        const cell = boardBlanks[boardActiveCell];
        const inf = boardTab === "inf" ? infByKey(cell.code) : null;
        const m = inf ? null : mByCode(cell.code);
        const colLabel = inf
          ? inf.ko
          : boardTab === "shu"
            ? SHU_COLS.find(c => c.key === cell.col).label
            : BIG_ROWS.find(r => r.key === cell.col).label;
        const badgeColor = inf ? inf.color : m.color;
        const badgeText = inf ? inf.key : `${m.code} (${m.shortKo})`;
        const needPrefix = needsPrefixChoice(boardTab, cell.col);
        const prefixList = inf
          ? ["CV", "BL", "GB", "LU", "LV"]
          : (cell.col === "mu" ? ["LU", "ST", "RN", "LV", "GB"] : ["UB"]);

        let inputArea = "";
        if (boardInputStyle === "keypad") {
          const typedDisplay = needPrefix
            ? `${boardTypedPrefix || "__"}${boardTypedNum || "_"}`
            : `${cell.code}${boardTypedNum || "__"}`;
          inputArea = `
            ${needPrefix ? `
              <div class="pg-prefix-row">
                <span style="font-size:0.78rem; color:var(--text-muted); font-weight:700;">경락:</span>
                ${prefixList.map(px => `
                  <button class="pg-px-btn ${boardTypedPrefix === px ? "active" : ""}" onclick="PG.setPrefix('${px}')">${px}</button>
                `).join("")}
              </div>
            ` : ""}
            <div class="pg-display-row">
              <div class="pg-num-display ${boardShake ? "pg-shake" : ""}">${esc(typedDisplay)}</div>
              <button class="btn" style="padding:10px 14px;" onclick="PG.clearNum()">지우기</button>
              <button class="btn" style="padding:10px 14px;" onclick="PG.hintBoard()">💡 힌트</button>
            </div>
            <div class="pg-keypad">
              ${["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "확인 ✓"].map(k => {
                if (k === "⌫") return `<button class="pg-key fn" onclick="PG.backNum()">⌫</button>`;
                if (k === "확인 ✓") return `<button class="pg-key go" onclick="PG.submitKey()">확인 ✓</button>`;
                return `<button class="pg-key" onclick="PG.pressNum('${k}')">${k}</button>`;
              }).join("")}
            </div>`;
        } else {
          inputArea = `
            <div class="pg-opt-grid">
              ${cell.options.map(opt => `
                <button class="pg-opt-btn" style="padding:12px;" onclick="PG.pickBoardOpt('${esc(opt)}')">
                  <span class="pg-pt-code">${esc(boardTab === "shu" ? `${m.code}${opt}` : (isNaN(Number(opt)) ? opt : `${m.code}${opt}`))}</span>
                </button>
              `).join("")}
            </div>`;
        }

        controlPanel = `
          <div class="quiz-card" style="padding:14px; margin-bottom:10px; border-color:var(--accent);">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px; margin-bottom:10px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="badge" style="background:${badgeColor}; color:#0f172a; font-size:0.85rem;">${esc(badgeText)}</span>
                <span style="font-weight:800; font-size:1rem;">${esc(colLabel)}</span>
              </div>
              <span style="font-size:0.82rem; font-weight:800; color:var(--text-muted);">
                ${solvedCount}/${totalBlanks} 완료 · 실수 ${boardMistakes} · 🔥 ${boardCombo}
              </span>
            </div>
            ${inputArea}
          </div>`;
      }
    }

    return toolbar + statusBanner + controlPanel + tableHtml;
  }

  function renderSpeedHtml() {
    if (!sqQueue.length) sqQueue = shuffle(getSpeedPool(currentScope));

    const scopeBar = `
      <div class="filter-panel" style="margin-bottom:12px;">
        <div class="deck-grid" style="margin-bottom:8px;">
          ${SCOPES.map(s => `
            <button class="pill ${currentScope === s.key && !sqRetryOnly ? "active" : ""}" onclick="PG.setScope('${s.key}')">${s.label}</button>
          `).join("")}
        </div>
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:1px solid var(--border);">
          <div style="display:flex; gap:8px; align-items:center;">
            <button class="btn ${survivalMode ? "fire" : ""}" onclick="PG.toggleSurvival()">
              ${survivalMode ? "❤️ 하트 3개 서바이벌" : "♾️ 무한 연습 모드"}
            </button>
            <button class="btn" onclick="PG.restartSpeed()">🔄 새 게임</button>
          </div>
          <div style="font-weight:800; font-size:0.95rem;">
            ${survivalMode ? "❤️".repeat(Math.max(0, sqHearts)) + "🖤".repeat(Math.max(0, 3 - sqHearts)) : "♾️"} &nbsp;|&nbsp;
            점수 <span style="color:var(--accent);">${sqScore}</span> &nbsp;|&nbsp;
            콤보 <span style="color:var(--fire);">${sqCombo}🔥</span>
          </div>
        </div>
      </div>
    `;

    if (sqIdx >= sqQueue.length) {
      const cleared = sqHearts > 0;
      const totalTried = sqCorrect + sqWrongItems.length;
      const pct = totalTried ? Math.round((sqCorrect / totalTried) * 100) : 0;
      return scopeBar + `
        <div class="result-card">
          <div class="badge ${cleared ? "badge-cat" : "badge-past"}" style="display:inline-block; margin-bottom:8px;">
            ${cleared ? "🎉 라운드 클리어!" : "💥 하트 소진 — 게임 오버"}
          </div>
          <div class="score-big">${sqScore} 점</div>
          <p style="color:var(--text-muted); margin-bottom:16px;">
            정답 ${sqCorrect} / ${totalTried} (${pct}%) · 최대 콤보 🔥 ${sqMaxCombo}
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-bottom:16px;">
            <button class="btn primary" onclick="PG.restartSpeed()">🔄 다시 도전</button>
            ${sqWrongItems.length ? `<button class="btn fire" onclick="PG.retryWrongs()">❌ 틀린 ${sqWrongItems.length}개만 재도전</button>` : ""}
          </div>
          ${sqWrongItems.length ? `
            <div style="text-align:left; border-top:1px solid var(--border); padding-top:14px;">
              <h4 style="margin:0 0 8px;">❌ 틀린 혈자리 복습</h4>
              ${sqWrongItems.map(w => `
                <div class="cram-item" style="padding:10px 12px;">
                  <div style="font-weight:700;">${esc(w.prompt)} → <span style="color:var(--ok);">${esc(w.answer)}</span></div>
                  <div style="font-size:0.84rem; color:var(--text-muted); margin-top:4px;">${esc(w.tip)}</div>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>`;
    }

    const item = sqQueue[sqIdx];
    const pct = Math.round((sqIdx / sqQueue.length) * 100);

    return scopeBar + `
      <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%;"></div></div>
      <div class="quiz-card">
        <div class="q-meta">
          <div class="badges">
            <span class="badge" style="background:${item.badgeColor}; color:#0f172a;">${esc(item.badge)}</span>
            ${sqRetryOnly ? `<span class="badge badge-freq">❌ 틀린 문제 집중 복습</span>` : ""}
          </div>
          <span class="q-counter" style="margin:0;">${sqIdx + 1} / ${sqQueue.length}</span>
        </div>

        <p class="q-text" style="font-size:1.25rem; margin-bottom:4px;">${esc(item.prompt)}</p>
        <div style="font-size:0.88rem; color:var(--text-muted); margin-bottom:16px;">${esc(item.sub)}</div>

        <div class="pg-opt-grid">
          ${item.options.map(opt => {
            let cls = "pg-opt-btn";
            if (sqAnswered) {
              if (opt === item.answer) cls += " correct";
              else if (opt === sqAnswered.chosen) cls += " wrong";
            }
            const koName = POINT_NAMES[opt] ? `<small class="pg-pt-ko">${POINT_NAMES[opt]}</small>` : "";
            return `
              <button class="${cls}" ${sqAnswered ? "disabled" : ""} onclick="PG.answerSpeed('${esc(opt)}')">
                <span class="pg-pt-code">${esc(opt)}</span>
                ${sqAnswered ? koName : ""}
              </button>`;
          }).join("")}
        </div>

        ${sqAnswered ? `
          <div class="exp-box ${sqAnswered.isCorrect ? "" : "wrong-exp"}" style="margin-top:14px;">
            <div class="exp-title" style="color:${sqAnswered.isCorrect ? "var(--ok)" : "var(--err)"};">
              ${sqAnswered.isCorrect ? `✅ 정답! (+${100 + Math.min(sqCombo - 1, 10) * 20}점)` : `❌ 삐! 오답 — 정답은 ${esc(item.answer)}`}
            </div>
            <div class="exp-body">${esc(item.tip)}</div>
          </div>
          <div style="margin-top:14px; display:flex; justify-content:flex-end;">
            <button class="btn primary" style="width:100%; justify-content:center; padding:13px;" onclick="PG.nextSpeed()">
              ${(survivalMode && sqHearts <= 0) || sqIdx + 1 >= sqQueue.length ? "결과 보기 🏁" : "다음 혈자리 →"}
            </button>
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderMatchHtml() {
    if (!matchCards.length) {
      startMatchGame();
      return "";
    }
    const matchedCnt = Object.keys(matchMatchedIds).length;
    const isDone = matchedCnt >= 6;

    const scopes = [
      { key: "yuan", label: "⭐ 원혈 (Yuan)" },
      { key: "luo", label: "🔗 낙혈 (Luo)" },
      { key: "mu", label: "🎯 복모혈 (Mu)" },
      { key: "back_shu", label: "🦴 배수혈 (Shu)" },
      { key: "influential", label: "🌟 팔회혈 (8 Influential)" },
      { key: "shu_spring_sea", label: "🔥 형혈·합혈" },
      { key: "mixed", label: "🏆 혼합 6쌍" }
    ];

    return `
      <div class="filter-panel" style="margin-bottom:12px;">
        <div class="deck-grid" style="margin-bottom:8px;">
          ${scopes.map(s => `
            <button class="pill ${matchScope === s.key ? "active" : ""}" onclick="PG.setMatchScope('${s.key}')">${s.label}</button>
          `).join("")}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:8px; border-top:1px solid var(--border); font-weight:800;">
          <span>짝 맞춤: <b style="color:var(--ok);">${matchedCnt} / 6</b> &nbsp;|&nbsp; 시도: ${matchMoves}회 &nbsp;|&nbsp; ⏱️ <span id="pgMatchTimer">${matchElapsedSec}초</span></span>
          <button class="btn primary" onclick="PG.startMatch()">🔀 새 판 시작</button>
        </div>
      </div>

      ${isDone ? `
        <div class="result-card" style="margin-bottom:12px; padding:20px;">
          <div style="font-size:1.4rem; font-weight:900; color:var(--ok); margin-bottom:6px;">🎉 6쌍 모두 클리어!</div>
          <p style="margin:0 0 14px; color:var(--text-muted);">시도 ${matchMoves}회 · 소요 시간 ${matchElapsedSec}초</p>
          <button class="btn primary" onclick="PG.startMatch()">▶ 다음 판 바로 시작</button>
        </div>
      ` : ""}

      <div class="pg-match-grid">
        ${matchCards.map(c => {
          const isMatched = !!matchMatchedIds[c.pairId];
          const isFlipped = matchFlipped.includes(c.uid);
          return `
            <button class="pg-match-card ${isMatched ? "matched" : ""} ${isFlipped ? "flipped" : ""}"
                    style="${isMatched ? `border-color:${c.color};` : ""}"
                    onclick="PG.clickMatch('${c.uid}')">
              <span class="pg-match-tag" style="background:${c.color}; color:#0f172a;">${c.side === "Q" ? "경락·혈종" : "혈자리"}</span>
              <span class="pg-match-txt">${esc(c.text).replace(/\n/g, "<br>")}</span>
            </button>`;
        }).join("")}
      </div>
    `;
  }

  // ========================================================================
  // MODE 4: PRACTICAL 25 POINTS (실기 지정 25혈 위치·자침 암기)
  // ========================================================================
  function getPracFiltered() {
    if (pracZone === "all") return PRACTICAL_25;
    return PRACTICAL_25.filter(p => p.zone === pracZone);
  }

  function startPracticalQuiz(retryItems = null) {
    pracMode = "quiz";
    pracRetryOnly = !!retryItems;
    const pool = retryItems || getPracFiltered();
    pracQueue = shuffle(pool).map(p => {
      const sameZone = PRACTICAL_25.filter(x => x.code !== p.code && x.zone === p.zone);
      const otherZone = PRACTICAL_25.filter(x => x.code !== p.code && x.zone !== p.zone);
      const dPool = [...shuffle(sameZone), ...shuffle(otherZone)].slice(0, 3).map(x => x.code);
      return {
        ...p,
        options: shuffle([p.code, ...dPool])
      };
    });
    pracIdx = 0;
    pracScore = 0;
    pracCombo = 0;
    pracAnswered = null;
    pracWrongs = [];
    renderGameView();
  }

  function answerPractical(chosen) {
    if (pracAnswered) return;
    ensureAudio();
    const item = pracQueue[pracIdx];
    const isCorrect = chosen === item.code;
    pracAnswered = { chosen, isCorrect };
    if (isCorrect) {
      playChimeRight();
      pracCombo++;
      pracScore += 100 + Math.min(pracCombo - 1, 10) * 20;
      if (pracCombo > gameSave.bestCombo) gameSave.bestCombo = pracCombo;
      gameSave.mastered[`prac_${item.code}`] = true;
      saveGameSave();
    } else {
      playBeepWrong();
      pracCombo = 0;
      pracWrongs.push(item);
    }
    renderGameView();
  }

  function nextPractical() {
    pracIdx++;
    pracAnswered = null;
    if (pracIdx >= pracQueue.length && pracWrongs.length === 0) playFanfare();
    renderGameView();
  }

  function renderPracticalHtml() {
    if (pracMode === "quiz" && !pracQueue.length) {
      startPracticalQuiz();
      return "";
    }

    const zones = [
      { key: "all", label: "📍 전체 25혈" },
      { key: "medial", label: "🦵 안쪽 정강이·발 (10혈)" },
      { key: "lateral", label: "🦶 바깥쪽 정강이·발 (11혈)" },
      { key: "knee", label: "🦴 무릎·허벅지 (4혈)" }
    ];

    const topPanel = `
      <div class="filter-panel" style="margin-bottom:10px;">
        <div class="deck-grid" style="margin-bottom:8px;">
          ${zones.map(z => `
            <button class="pill ${pracZone === z.key ? "active" : ""}" onclick="PG.setPracZone('${z.key}')">${z.label}</button>
          `).join("")}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:space-between; align-items:center; padding-top:8px; border-top:1px solid var(--border);">
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <button class="btn ${pracMode === "quiz" ? "fire" : ""}" onclick="PG.startPracQuiz()">🧠 실기 25혈 위치 퀴즈 (틀리면 삐!)</button>
            <button class="btn ${pracMode === "study" ? "primary" : ""}" onclick="PG.setPracStudy()">📖 25혈 랜드마크 카드 보기</button>
            ${pracMode === "study" ? `
              <button class="btn ${pracHideCode ? "active-toggle" : ""}" onclick="PG.togglePracHide()">
                ${pracHideCode ? "🙈 혈명 가림 ON (눌러서 확인)" : "👁️ 혈명 가리고 암기"}
              </button>
            ` : ""}
          </div>
          ${pracMode === "quiz" ? `<span style="font-weight:800;">점수 <b style="color:var(--accent);">${pracScore}</b> · 🔥 ${pracCombo}</span>` : ""}
        </div>
      </div>
    `;

    if (pracMode === "study") {
      const list = getPracFiltered();
      return topPanel + list.map(p => {
        const masked = pracHideCode && !pracRevealed[p.code];
        return `
          <div class="cram-item" style="cursor:pointer;" onclick="PG.revealPrac('${p.code}')">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="badge" style="background:${p.color}; color:#0f172a; font-size:0.95rem;">
                  ${masked ? "??? (눌러서 확인)" : `${p.code} (${p.alt}) · ${p.ko}`}
                </span>
                <span class="badge badge-cat">${p.tag}</span>
              </div>
              <span style="font-size:0.8rem; font-weight:800; color:var(--fire);">${p.needle}</span>
            </div>
            <div style="font-weight:700; font-size:0.96rem; margin-bottom:4px;">${esc(p.locKo)}</div>
            <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:6px;">${esc(p.locEn)}</div>
            <div style="font-size:0.84rem; color:var(--accent); font-weight:700;">💡 ${esc(p.tip)}</div>
          </div>`;
      }).join("");
    }

    if (pracIdx >= pracQueue.length) {
      const rightCnt = pracQueue.length - pracWrongs.length;
      return topPanel + `
        <div class="result-card">
          <div style="font-size:1.4rem; font-weight:900; color:var(--ok); margin-bottom:6px;">🎉 실기 혈자리 ${pracQueue.length}개 완주!</div>
          <p style="color:var(--text-muted); margin-bottom:16px;">정답 ${rightCnt} / ${pracQueue.length} · 점수 ${pracScore}점</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-bottom:14px;">
            ${pracWrongs.length ? `<button class="btn fire" onclick="PG.retryPracWrongs()">❌ 틀린 ${pracWrongs.length}개만 재도전</button>` : ""}
            <button class="btn primary" onclick="PG.startPracQuiz()">🔄 다시 퀴즈 풀기</button>
          </div>
          ${pracWrongs.length ? `
            <div style="text-align:left; border-top:1px solid var(--border); padding-top:12px;">
              ${pracWrongs.map(w => `
                <div class="cram-item" style="padding:10px;">
                  <div style="font-weight:800; color:var(--ok);">${w.code} (${w.ko}) · ${w.needle}</div>
                  <div style="font-size:0.88rem; margin-top:4px;">${esc(w.locKo)}</div>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>`;
    }

    const item = pracQueue[pracIdx];
    const pct = Math.round((pracIdx / pracQueue.length) * 100);
    return topPanel + `
      <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%;"></div></div>
      <div class="quiz-card">
        <div class="q-meta">
          <div class="badges">
            <span class="badge badge-past">📍 실기 25혈 위치 맞추기</span>
            <span class="badge badge-cat">${item.tag}</span>
          </div>
          <span class="q-counter" style="margin:0;">${pracIdx + 1} / ${pracQueue.length}</span>
        </div>
        <p class="q-text" style="font-size:1.12rem; margin-bottom:6px;">${esc(item.locEn)}</p>
        <div class="q-ko" style="margin-bottom:16px;">🇰🇷 ${esc(item.locKo)}</div>
        <div class="pg-opt-grid">
          ${item.options.map(opt => {
            const pObj = PRACTICAL_25.find(x => x.code === opt);
            let cls = "pg-opt-btn";
            if (pracAnswered) {
              if (opt === item.code) cls += " correct";
              else if (opt === pracAnswered.chosen) cls += " wrong";
            }
            return `
              <button class="${cls}" ${pracAnswered ? "disabled" : ""} onclick="PG.answerPrac('${opt}')">
                <span class="pg-pt-code">${opt}</span>
                ${pracAnswered && pObj ? `<small class="pg-pt-ko">${pObj.ko}</small>` : ""}
              </button>`;
          }).join("")}
        </div>
        ${pracAnswered ? `
          <div class="exp-box ${pracAnswered.isCorrect ? "" : "wrong-exp"}" style="margin-top:14px;">
            <div class="exp-title" style="color:${pracAnswered.isCorrect ? "var(--ok)" : "var(--err)"};">
              ${pracAnswered.isCorrect ? "✅ 정답!" : `🔊 삐! 오답 — 정답: ${item.code} (${item.ko})`}
            </div>
            <div class="exp-body">
              <b>자침:</b> ${esc(item.needle)}<br>
              <b>구분 포인트:</b> ${esc(item.tip)}
            </div>
          </div>
          <button class="btn primary" style="width:100%; justify-content:center; padding:13px; margin-top:12px;" onclick="PG.nextPrac()">
            ${pracIdx + 1 >= pracQueue.length ? "결과 보기 🏁" : "다음 혈자리 →"}
          </button>
        ` : ""}
      </div>
    `;
  }

  // Physical keyboard support for board keypad!
  document.addEventListener("keydown", e => {
    const viewGame = document.getElementById("viewGame");
    if (!viewGame || viewGame.classList.contains("hidden")) return;
    if (subMode !== "board" || boardMode !== "quiz" || boardInputStyle !== "keypad") return;
    if (!boardActiveCell || !boardBlanks[boardActiveCell]) return;

    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      window.PG.pressNum(e.key);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      window.PG.backNum();
    } else if (e.key === "Enter") {
      e.preventDefault();
      window.PG.submitKey();
    }
  });

  window.PG = {
    render: renderGameView,
    toggleSound() {
      soundOn = !soundOn;
      gameSave.soundOn = soundOn;
      saveGameSave();
      if (soundOn) playChimeRight();
      renderGameView();
    },
    setSubMode(m) {
      ensureAudio();
      subMode = m;
      if (m === "match" && !matchCards.length) startMatchGame();
      else renderGameView();
    },
    setBoardTab(t) {
      ensureAudio();
      boardTab = t;
      startBoardChallenge(t === "shu" ? "shu_all" : t === "big" ? "yuan_col" : "inf_all");
    },
    setBoardStudy() {
      boardMode = "study";
      boardActiveCell = null;
      boardStatusMsg = "칸을 누르면 혈명·특징이 표시됩니다.";
      boardStatusType = "info";
      renderGameView();
    },
    toggleBoardHide() {
      boardHideAll = !boardHideAll;
      boardRevealed = {};
      renderGameView();
    },
    toggleInputStyle() {
      boardInputStyle = boardInputStyle === "keypad" ? "choice" : "keypad";
      renderGameView();
    },
    startBoard(preset) {
      ensureAudio();
      startBoardChallenge(preset);
    },
    retryBoardWrongs() {
      const list = Object.values(boardBlanks).filter(b => b.hadWrong).map(b => ({ code: b.code, col: b.col }));
      if (list.length) startBoardChallenge(boardPreset, list);
    },
    clickCell(key, code, col) {
      clickBoardCell(key, code, col);
    },
    pickBoardOpt(opt) {
      ensureAudio();
      pickBoardOption(opt);
    },
    setPrefix(px) {
      ensureAudio();
      boardTypedPrefix = px;
      renderGameView();
    },
    pressNum(d) {
      ensureAudio();
      if (boardTypedNum.length < 3) {
        boardTypedNum += d;
        renderGameView();
      }
    },
    backNum() {
      boardTypedNum = boardTypedNum.slice(0, -1);
      renderGameView();
    },
    clearNum() {
      boardTypedNum = "";
      renderGameView();
    },
    hintBoard() {
      if (!boardActiveCell || !boardBlanks[boardActiveCell]) return;
      const cell = boardBlanks[boardActiveCell];
      const ans = cell.answer;
      let hint = `💡 첫 글자 힌트: ${ans.slice(0, 1)}...`;
      if (boardTab === "inf") {
        if (POINT_NAMES[ans]) hint = `💡 혈명 힌트: ${POINT_NAMES[ans]} (${ans.slice(0, 2)}...)`;
      } else {
        const m = mByCode(cell.code);
        if (boardTab === "shu" && m.yinYang === "YIN" && cell.col === "stream") {
          hint += " (음경 수혈 = 원혈!)";
        } else if (boardTab === "big" && cell.col === "yuan" && m.yinYang === "YIN") {
          hint += ` (음경 원혈 = 수혈 ${m.shu.stream}!)`;
        } else if (POINT_NAMES[ptLabel(cell.code, ans)]) {
          hint += ` · 혈명: ${POINT_NAMES[ptLabel(cell.code, ans)]}`;
        }
      }
      boardStatusMsg = hint;
      boardStatusType = "info";
      renderGameView();
    },
    submitKey() {
      ensureAudio();
      submitBoardKeypad();
    },
    setScope(s) {
      ensureAudio();
      currentScope = s;
      startSpeedGame();
    },
    toggleSurvival() {
      survivalMode = !survivalMode;
      startSpeedGame();
    },
    restartSpeed() {
      ensureAudio();
      startSpeedGame();
    },
    retryWrongs() {
      startSpeedGame(sqWrongItems);
    },
    answerSpeed,
    nextSpeed,
    setMatchScope(s) {
      matchScope = s;
      startMatchGame();
    },
    startMatch() {
      ensureAudio();
      startMatchGame();
    },
    clickMatch(uid) {
      clickMatchCard(uid);
    },
    setPracZone(z) {
      ensureAudio();
      pracZone = z;
      pracRevealed = {};
      if (pracMode === "quiz") startPracticalQuiz();
      else renderGameView();
    },
    startPracQuiz() {
      ensureAudio();
      startPracticalQuiz();
    },
    retryPracWrongs() {
      startPracticalQuiz(pracWrongs);
    },
    setPracStudy() {
      pracMode = "study";
      renderGameView();
    },
    togglePracHide() {
      pracHideCode = !pracHideCode;
      pracRevealed = {};
      renderGameView();
    },
    revealPrac(code) {
      if (pracHideCode) {
        pracRevealed[code] = !pracRevealed[code];
        renderGameView();
      }
    },
    answerPrac: answerPractical,
    nextPrac: nextPractical
  };
})();
