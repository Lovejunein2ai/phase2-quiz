window.PHASE2_BANKS = window.PHASE2_BANKS || {};

// 📘 Study Guideline 필수 출제 범위 예상 문제 (특정혈·23대 지정 경혈·자침/금기 32문항)
window.PHASE2_BANKS.guideline = [
  {
    id: "GD-01",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "According to classical and modern acupuncture texts in the Phase II Study Guideline, which pair of facial points is CONTRAINDICATED to moxibustion?",
    ko: "Phase II 가이드라인 23개 필수 경혈 중 '뜸(Moxibustion) 금기'가 명시된 안면부 두 경혈은?",
    options: [
      "LI20 (Yingxiang) and ST2 (Sibai)",
      "ST36 (Zusanli) and SP6 (Sanyinjiao)",
      "CV4 (Guanyuan) and CV6 (Qihai)",
      "BL23 (Shenshu) and GV4 (Mingmen)"
    ],
    answer: 0,
    exp: "가이드라인 필수 23혈 표에 명시된 뜸 금기혈: LI20 영향(콧방울 옆 코입술고랑)과 ST2 사백(동공 직하 안와하공)은 안면 신경·점막 화상 위험으로 뜸 금기(contraindicated to moxibustion)입니다!"
  },
  {
    id: "GD-02",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "Where is extra point Sishencong (M-HN-1) located and how is it needled?",
    ko: "경외기혈 사신총(Sishencong)의 정확한 위치와 자침 방법은?",
    options: [
      "4 points located 1 cun anterior, posterior, and lateral to GV20 (Baihui); transverse insertion 0.5–1.0 (up to 1.5) cun",
      "4 points located 2 cun lateral to GV14; perpendicular insertion 1.5 cun",
      "Midpoint between the eyebrows; perpendicular insertion 1.0 cun",
      "1 cun posterior to the outer canthus; deep insertion 2.0 cun"
    ],
    answer: 0,
    exp: "사신총(Sishencong)은 백회(GV20) 전·후·좌·우 각 1촌 총 4개 혈이며, 두피를 따라 0.5~1.0(1.5)촌 횡자(Transverse insertion)합니다. 주치: 중풍, 두통, 현훈, 불면, 건망."
  },
  {
    id: "GD-03",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "Where is extra point Taiyang (M-HN-9) located?",
    ko: "경외기혈 태양(Taiyang)의 정확한 취혈 위치는?",
    options: [
      "In the depression about 1 cun posterior to the midpoint between the lateral end of the eyebrow and the outer canthus",
      "At the glabella, midway between the medial ends of the eyebrows",
      "At the highest point of the nasolabial groove",
      "1 cun directly below the pupil in the infraorbital foramen"
    ],
    answer: 0,
    exp: "태양(Taiyang): 눈썹 바깥쪽 끝과 외안각(눈 바깥꼬리) 중점에서 뒤로 약 1촌 오목한 곳! (미간 중점=인당 Yintang, 코입술고랑 최상단=비통 Bitong, 동공 직하 안와하공=사백 ST2)"
  },
  {
    id: "GD-04",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "Where is extra point Bitong (M-HN-14) located and what is its main indication?",
    ko: "경외기혈 비통(Bitong)의 위치와 대표 주치증은?",
    options: [
      "At the highest point of the nasolabial groove — rhinitis, nasal congestion, nasal polyps, epistaxis",
      "Below C7 spinous process — high fever and malaria",
      "0.5 cun below the lateral malleolus — insomnia and epilepsy",
      "2 cun above the wrist crease — palpitations and nausea"
    ],
    answer: 0,
    exp: "비통(Bitong): 코입술고랑의 가장 높은 지점(코뼈 아래)에 위치하며 콧등 방향 상내측으로 0.3~0.5촌 횡자합니다. 비염·코막힘·비폴립에 LI20(영향)에서 투자하기도 합니다."
  },
  {
    id: "GD-05",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "What is the exact anatomical location of PC6 (Neiguan)?",
    ko: "PC6(내관)의 정확한 해부학적 위치는?",
    options: [
      "2 cun proximal to the palmar wrist crease (PC7), between the tendons of palmaris longus and flexor carpi radialis",
      "2 cun proximal to the dorsal wrist crease (SJ4), between the radius and ulna",
      "1.5 cun proximal to the wrist crease on the radial styloid process",
      "3 cun proximal to the wrist crease on the line connecting LI5 and LI11"
    ],
    answer: 0,
    exp: "PC6(내관): 손바닥쪽 손목주름(대릉 PC7) 위 2촌, 긴손바닥근힘줄(palmaris longus)과 노쪽손목굽힘근힘줄(flexor carpi radialis) 사이! 뒷면 상응혈은 SJ5(외관)로 상호 투자 가능합니다."
  },
  {
    id: "GD-06",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "Where is KI7 (Fuliu) located and what is its classic combination with HT6 or LI4?",
    ko: "KI7(부류)의 위치와 대표적인 발한 조절 주치증은?",
    options: [
      "2 cun superior to KI3 (Taixi) on the anterior border of the Achilles tendon — regulates sweating (night sweats/spontaneous sweating) & edema",
      "1 cun inferior to the medial malleolus — sore throat and plum-stone qi",
      "3 cun superior to the medial malleolus posterior to the tibia — gynecological disorders",
      "3 cun superior to the lateral malleolus — marrow disorders"
    ],
    answer: 0,
    exp: "KI7 부류(Fuliu, 신경 모혈/경금혈): 태계(KI3) 직상 2촌 아킬레스건 앞쪽! 부종·배뇨장애 및 발한 조절(LI4 합곡 또는 HT6 음극과 배합하여 다한·무한·도한 치료)의 핵심혈입니다."
  },
  {
    id: "GD-07",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "Compare GB34 (Yanglingquan) and SP9 (Yinlingquan): what is the exact location of SP9?",
    ko: "SP9(음릉천)의 정확한 해부학적 취혈 위치는?",
    options: [
      "In the depression in the angle formed by the inferior border of the medial condyle of the tibia and the medial/posterior border of the tibia",
      "In the depression anterior and inferior to the head of the fibula",
      "3 cun inferior to ST35, one finger-breadth lateral to the anterior crest of the tibia",
      "At the midpoint of the transverse popliteal crease"
    ],
    answer: 0,
    exp: "SP9(음릉천, 거습의 대표 합수혈): 정강뼈 안쪽관절융기(medial condyle of tibia) 아래모서리와 정강뼈 뒤안쪽 모서리가 이루는 오목한 곳! (종아리뼈머리 앞아래 = GB34 양릉천)"
  },
  {
    id: "GD-08",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "Where is GB39 (Xuanzhong / Juegu) located and which Influential Point is it?",
    ko: "GB39(현종/절골)의 위치와 팔회혈 중 소속은?",
    options: [
      "3 cun superior to the prominence of the lateral malleolus (anterior/posterior to fibula per standard) — Influential Point of Marrow",
      "3 cun superior to the medial malleolus — Crossing point of 3 leg Yin",
      "0.5 cun inferior to the lateral malleolus — Confluent point of Yang Qiao",
      "1 cun inferior to the medial malleolus — Confluent point of Yin Qiao"
    ],
    answer: 0,
    exp: "GB39 현종(절골): 가쪽복사 융기(외과첨) 위 3촌에 위치하며 팔회혈 중 수회(Influential Point of Marrow, 골수·뇌·경항강통·중풍 반신불수)입니다! 내측 상응 위치의 SP6(삼음교)로 투자하기도 합니다."
  },
  {
    id: "GD-09",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 23대 지정혈",
    cat: "Point & Needling",
    q: "Where is GV14 (Du 14, Dazhui) located and what is its major clinical action?",
    ko: "GV14(대추, Du 14)의 위치와 가장 대표적인 효능은?",
    options: [
      "In the depression below the spinous process of C7 — Meeting point of all Yang channels, clears heat and releases exterior",
      "In the depression below the spinous process of L2 — Tonifies Kidney Yang",
      "In the depression below the spinous process of T7 — Influential point of Blood",
      "At the vertex of the head — Raises sinking Yang Qi"
    ],
    answer: 0,
    exp: "GV14 대추(Dazhui): 제7경추(C7, 고개 숙일 때 가장 튀어나오고 고개 돌릴 때 살짝 움직이는 목뼈) 가시돌기 아래 오목한 곳! 모든 양경이 만나는 교회혈로 해열(Clear heat)·해표의 대표혈입니다."
  },
  {
    id: "GD-10",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 하합혈 (Lower He-Sea)",
    cat: "Special Points",
    q: "What are the Lower He-Sea points of the Small Intestine (SI) and San Jiao (SJ), respectively?",
    ko: "육부하합혈 중 소장(SI)의 하합혈과 삼초(SJ)의 하합혈을 바르게 짝지은 것은?",
    options: [
      "SI → ST39 (Xiajuxu), SJ → BL39 (Weiyang)",
      "SI → ST37 (Shangjuxu), SJ → BL40 (Weizhong)",
      "SI → ST36 (Zusanli), SJ → GB34 (Yanglingquan)",
      "SI → SI8 (Xiaohai), SJ → SJ10 (Tianjing)"
    ],
    answer: 0,
    exp: "육부하합혈 6개 완벽 암기! 위=ST36(족삼리), 대장=ST37(상거허), 소장=ST39(하거허), 담=GB34(양릉천), 방광=BL40(위중), 삼초=BL39(위양)!"
  },
  {
    id: "GD-11",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 팔맥교회혈 배합",
    cat: "Special Points",
    q: "Which Confluent Point pair treats disorders of the Heart, chest, and stomach/epigastrium?",
    ko: "팔맥교회혈 중 심(Heart)·가슴(Chest)·위(Stomach) 질환에 짝지어 사용하는 배혈은?",
    options: [
      "SP4 (Gongsun — Chong) + PC6 (Neiguan — Yin Wei)",
      "SI3 (Houxi — Du) + BL62 (Shenmai — Yang Qiao)",
      "GB41 (Zulinqi — Dai) + SJ5 (Waiguan — Yang Wei)",
      "LU7 (Lieque — Ren) + KI6 (Zhaohai — Yin Qiao)"
    ],
    answer: 0,
    exp: "팔맥교회혈 4대 짝꿍: ①SP4(충)+PC6(음유)=심·흉·위 ②SI3(독)+BL62(양교)=내안각·항·견·배·요 ③GB41(대)+SJ5(양유)=외안각·귀뒤·뺨·목·어깨 ④LU7(임)+KI6(음교)=폐·인후·흉격!"
  },
  {
    id: "GD-12",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 팔맥교회혈",
    cat: "Special Points",
    q: "What are the Confluent points of the Conception Vessel (Ren Mai), Yin Motility Vessel (Yin Qiao Mai), and Governing Vessel (Du Mai)?",
    ko: "임맥(Ren), 음교맥(Yin Qiao), 독맥(Du)의 팔맥교회혈을 순서대로 바르게 나열한 것은?",
    options: [
      "LU7 (Lieque), KI6 (Zhaohai), SI3 (Houxi)",
      "PC6 (Neiguan), BL62 (Shenmai), GB41 (Zulinqi)",
      "SP4 (Gongsun), KI6 (Zhaohai), SJ5 (Waiguan)",
      "LU7 (Lieque), BL62 (Shenmai), SI3 (Houxi)"
    ],
    answer: 0,
    exp: "임맥(Ren)=LU7 열결, 음교맥(Yin Qiao)=KI6 조해(인후통·매핵기 특효), 독맥(Du)=SI3 후계(경항통·급성요추염좌·야간발한)!"
  },
  {
    id: "GD-13",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 팔회혈 (8 Influential)",
    cat: "Special Points",
    q: "Match the Eight Influential (Hui-Meeting) points correctly: Zang organs, Qi, Vessels, and Bones.",
    ko: "팔회혈 중 장회(Zang), 기회(Qi), 맥회(Vessels), 골회(Bones)가 순서대로 옳게 연결된 것은?",
    options: [
      "LR13 (Zhangmen), CV17 (Danzhong), LU9 (Taiyuan), BL11 (Dazhu)",
      "CV12 (Zhongwan), CV6 (Qihai), PC6 (Neiguan), GB39 (Xuanzhong)",
      "LR14 (Qimen), CV17 (Danzhong), HT7 (Shenmen), BL23 (Shenshu)",
      "LR13 (Zhangmen), LU9 (Taiyuan), BL17 (Geshu), GB34 (Yanglingquan)"
    ],
    answer: 0,
    exp: "팔회혈 8개 총정리: 장회=LR13(장문), 부회=CV12(중완), 기회=CV17(단중), 혈회=BL17(격수), 근회=GB34(양릉천), 맥회=LU9(태연), 골회=BL11(대저), 수회=GB39(현종)!"
  },
  {
    id: "GD-14",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 극혈 (Xi-Cleft)",
    cat: "Special Points",
    q: "What is the primary clinical indication of Xi-Cleft points, and how many Xi-Cleft points exist in total?",
    ko: "극혈(Xi-Cleft points)의 주된 임상 용도와 전체 개수는?",
    options: [
      "Acute disorders/pain along the channel and blood disorders (bleeding for Yin channels) — 16 points total (12 regular + 4 extra vessels)",
      "Chronic deficiency of Zang organs only — 12 points total",
      "Connecting interior-exterior channels only — 15 points total",
      "Treating afternoon tidal fever only — 8 points total"
    ],
    answer: 0,
    exp: "극혈(Xi-Cleft)은 12정경 + 4기경(음교 KI8 교신, 양교 BL59 부양, 음유 KI9 축빈, 양유 GB35 양교) = 총 16혈이며, 급성 통증(양경 위주)과 출혈/혈증(음경 위주, 예: 폐경 LU6 공최 각혈, 비경 SP8 지기 생리통/붕루)에 특효입니다."
  },
  {
    id: "GD-15",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 극혈 암기",
    cat: "Special Points",
    q: "Match the Xi-Cleft points correctly for Lung, Stomach, Spleen, and Kidney channels:",
    ko: "폐경(LU), 위경(ST), 비경(SP), 신경(KI)의 극혈(Xi-Cleft)을 바르게 짝지은 것은?",
    options: [
      "LU6 (Kongzui), ST34 (Liangqiu), SP8 (Diji), KI5 (Shuiquan)",
      "LU7 (Lieque), ST40 (Fenglong), SP4 (Gongsun), KI4 (Dazhong)",
      "LU9 (Taiyuan), ST42 (Chongyang), SP3 (Taibai), KI3 (Taixi)",
      "LU5 (Chize), ST36 (Zusanli), SP9 (Yinlingquan), KI10 (Yingu)"
    ],
    answer: 0,
    exp: "주요 극혈: LU6(공최-급성해수/각혈), LI7(온류), ST34(양구-급성위통/유방염), SP8(지기-급성생리통), HT6(음극), SI6(양로), BL63(금문), KI5(수천), PC4(극문-급성흉통), SJ7(회종), GB36(외구), LR6(중도)."
  },
  {
    id: "GD-16",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 복모혈·배수혈",
    cat: "Special Points",
    q: "What are the Front-Mu points of the Kidney, Spleen, Lung, and Pericardium, respectively?",
    ko: "신(Kidney), 비(Spleen), 폐(Lung), 심포(Pericardium)의 복모혈(Front-Mu)을 순서대로 바르게 짝지은 것은?",
    options: [
      "GB25 (Jingmen), LR13 (Zhangmen), LU1 (Zhongfu), CV17 (Danzhong)",
      "GB24 (Riyue), LR14 (Qimen), LU2 (Yunmen), CV14 (Juque)",
      "BL23 (Shenshu), BL20 (Pishu), BL13 (Feishu), BL14 (Jueyinshu)",
      "CV3 (Zhongji), CV12 (Zhongwan), LU1 (Zhongfu), CV15 (Jiuwei)"
    ],
    answer: 0,
    exp: "헷갈리기 쉬운 복모혈 4총사! 신장=GB25(경문, 제12늑골 끝), 비장=LR13(장문, 제11늑골 끝), 폐=LU1(중부), 심포=CV17(단중)!"
  },
  {
    id: "GD-17",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 원혈·낙혈",
    cat: "Special Points",
    q: "What is the Great Luo-Connecting point of the Spleen, and what are the Luo points of Ren Mai and Du Mai?",
    ko: "비의 대락(Great Luo of Spleen)과 임맥·독맥의 낙혈을 바르게 짝지은 것은?",
    options: [
      "SP21 (Dabao), CV15 (Jiuwei), GV1 (Changqiang)",
      "SP4 (Gongsun), CV12 (Zhongwan), GV20 (Baihui)",
      "SP6 (Sanyinjiao), CV17 (Danzhong), GV14 (Dazhui)",
      "SP10 (Xuehai), CV4 (Guanyuan), GV4 (Mingmen)"
    ],
    answer: 0,
    exp: "15낙혈 중 특수 3혈: 비의 대락 SP21 대포(전신 동통/사지 백절 무력), 임맥 낙혈 CV15 구미, 독맥 낙혈 GV1 장강!"
  },
  {
    id: "GD-18",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 치료원칙 (CAM p.387)",
    cat: "Special Points",
    q: "According to the Phase II Study Guideline (Principles of Acupuncture Treatment), which point combination represents the 'Four Gates' (Si Guan) to strongly circulate Qi and Blood throughout the body?",
    ko: "전신의 기(Qi)와 혈(Blood)을 강력하게 소통시키는 '사관혈(Four Gates)' 조합은? (임산부 금기)",
    options: [
      "Bilateral LI4 (Hegu) + LR3 (Taichong)",
      "Bilateral ST36 (Zusanli) + SP6 (Sanyinjiao)",
      "GV20 (Baihui) + KI1 (Yongquan)",
      "CV12 (Zhongwan) + ST25 (Tianshu)"
    ],
    answer: 0,
    exp: "양측 합곡(LI4, 기 조절) + 양측 태충(LR3, 혈 조절/소간이기) = 총 4혈을 사관혈(Four Gates)이라 하며, 기혈 울체·통증·스트레스에 탁월하나 임산부에게는 금기입니다."
  },
  {
    id: "GD-19",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 치료원칙 (CAM p.387)",
    cat: "Special Points",
    q: "Which set of points is specifically listed in the Study Guideline for 'Warming Cold / Warming Yang' vs 'Raising Yang Qi from Sinking'?",
    ko: "가이드라인 치료원칙에서 온양산한(Warm Yang) 대표혈과 승양거함(Ascending/raising sinking Qi) 대표혈이 바르게 연결된 것은?",
    options: [
      "Warm Yang: CV4, CV6, CV8, GV4 / Ascending sinking Qi: GV20 (Baihui), CV6, ST36",
      "Warm Yang: GV14, LI11, BL40 / Ascending sinking Qi: KI1 (Yongquan)",
      "Warm Yang: LU11, HT9, PC9 / Ascending sinking Qi: ST40",
      "Warm Yang: SP10, BL17 / Ascending sinking Qi: LR2"
    ],
    answer: 0,
    exp: "온양(Warm Yang): 관원(CV4)·기해(CV6)·신궐(CV8, 뜸)·명문(GV4) / 승양거함(탈항·자궁하수·만성설사): 백회(GV20)·기해(CV6)·족삼리(ST36) / 청열(Clear Heat): 대추(GV14)·곡지(LI11)·위중(BL40)!"
  },
  {
    id: "GD-20",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 사해혈 (Four Seas)",
    cat: "Special Points",
    q: "In the Four Seas theory, which points belong to the 'Sea of Marrow' (Brain) and the 'Sea of Qi' (Chest)?",
    ko: "사해혈 중 수해(Sea of Marrow)와 기해(Sea of Qi)의 대표 혈자리 연결로 옳은 것은?",
    options: [
      "Sea of Marrow: GV20 (Baihui) & GV16 (Fengfu) / Sea of Qi: CV17 (Danzhong), GV15, GV14, ST9",
      "Sea of Marrow: BL11 & ST37 / Sea of Qi: ST30 & ST36",
      "Sea of Marrow: GB39 & KI3 / Sea of Qi: CV6 & ST25",
      "Sea of Marrow: LI4 & LR3 / Sea of Qi: LU9 & PC6"
    ],
    answer: 0,
    exp: "수해(Sea of Marrow)=뇌(GV20 백회, GV16 풍부), 기해(Sea of Qi)=단중(CV17 단중, GV15 아문, GV14 대추, ST9 인영), 수곡지해=위(ST30 기충, ST36 족삼리), 혈해=충맥(BL11 대저, ST37 상거허, ST39 하거허)."
  },
  {
    id: "GD-21",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 오장 기능",
    cat: "Zang-Fu",
    q: "Which Zang organ controls inspiration and the 'grasping of Qi' (Na Qi), houses the Zhi (Willpower), and controls the two lower orifices?",
    ko: "납기(들숨 수용, Grasping of Qi)를 주관하고 지(Zhi, 의지)를 간직하며 이음(전음·후음)을 주관하는 장부는?",
    options: ["Lung", "Kidney", "Liver", "Spleen"],
    answer: 1,
    exp: "호흡에서 날숨(Exhale/선발숙강)은 폐가, 깊은 들숨을 받아들이는 납기(Inspiration / Grasping of Qi)는 신장(Kidney)이 주관합니다! (신불납기 → 움직이면 심해지는 호다흡소 천식)"
  },
  {
    id: "GD-22",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 오장 정신(오신)",
    cat: "Zang-Fu",
    q: "Match the Five Spiritual Aspects (Wu Shen) with their housing Zang organs correctly:",
    ko: "오신(신·혼·백·의·지)과 이를 간직하는 오장의 연결이 모두 옳은 것은?",
    options: [
      "Heart—Shen (Mind), Liver—Hun (Ethereal Soul), Lung—Po (Corporeal Soul), Spleen—Yi (Intellect/Thought), Kidney—Zhi (Willpower)",
      "Heart—Hun, Liver—Shen, Lung—Yi, Spleen—Po, Kidney—Zhi",
      "Heart—Shen, Liver—Po, Lung—Hun, Spleen—Zhi, Kidney—Yi",
      "Heart—Zhi, Liver—Hun, Lung—Po, Spleen—Yi, Kidney—Shen"
    ],
    answer: 0,
    exp: "심장신(Heart-Shen), 간장혼(Liver-Hun), 폐장백(Lung-Po), 비장의(Spleen-Yi), 신장지(Kidney-Zhi)!"
  },
  {
    id: "GD-23",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "2026.09 예상 변형 (Host-Guest)",
    cat: "Special Points",
    q: "A patient has a chronic Large Intestine disorder (primary) that subsequently causes Lung symptoms (secondary). Using the Host-Guest (Yuan-Luo) method, which combination should be selected?",
    ko: "만성 대장 질환(선병/주병)이 폐 질환(후병/객병)으로 파급되었을 때 원락배혈(Host-Guest) 조합은?",
    options: ["LI4 (Yuan of LI) + LU7 (Luo of LU)", "LU9 (Yuan of LU) + LI6 (Luo of LI)", "LI11 + LU5", "ST25 + BL13"],
    answer: 0,
    exp: "먼저 병든 대장(Host)의 원혈 LI4(합곡) + 나중에 병든 폐(Guest)의 낙혈 LU7(열결)! (폐가 먼저 병들면 LU9 + LI6)"
  },
  {
    id: "GD-24",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "가이드라인 오행 모자 보사",
    cat: "Special Points",
    q: "According to Five-Element Mother-Son theory ('In deficiency, tonify the Mother; in excess, sedate the Son'), what are the Mother point and Child (Son) point of the Liver channel?",
    ko: "허즉보기모·실즉사기자 원칙에 따라 족궐음간경(LR, 목/Wood)의 모혈(보혈)과 자혈(사혈)은?",
    options: [
      "Mother (Water): LR8 (Ququan) / Son (Fire): LR2 (Xingjian)",
      "Mother (Wood): LR1 (Dadun) / Son (Earth): LR3 (Taichong)",
      "Mother (Metal): LR4 (Zhongfeng) / Son (Water): LR8 (Ququan)",
      "Mother (Fire): LR2 (Xingjian) / Son (Wood): LR1 (Dadun)"
    ],
    answer: 0,
    exp: "간은 목(Wood)! 수생목이므로 모혈은 합수혈인 LR8 곡천(Ququan, 간음·간혈 보충), 목생화이므로 자혈은 형화혈인 LR2 행간(Xingjian, 간화·간양 사법)입니다!"
  },
  {
    id: "GD-25",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "오수혈 적응증 (Five Transporting Points)",
    cat: "Special Points",
    q: "According to the Five Transporting Points chart (Nan Jing 68), which Shu point is specifically indicated for mental illness, fullness below the heart, and acute loss of consciousness?",
    ko: "오수혈 주치증(Five Transporting Points) 중 정신·신지 질환(mental illness), 심하만(fullness below the heart), 의식 소실 등 구급에 쓰는 혈은?",
    options: [
      "Jing-Well (정혈)",
      "Ying-Spring (형혈)",
      "Shu-Stream (수혈)",
      "He-Sea (합혈)"
    ],
    answer: 0,
    exp: "정주심하만(井主心下滿): Jing-Well(정혈)은 신지/정신 질환(mental illness), 심하 비만, 졸도·중풍 등 응급 상황(사혈)에 가장 먼저 사용합니다!"
  },
  {
    id: "GD-26",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "오수혈 적응증 (Five Transporting Points)",
    cat: "Special Points",
    q: "According to the Five Transporting Points chart, which Shu point is indicated for febrile diseases and clearing heat from the body/channel?",
    ko: "오수혈 주치증 중 열병(Febrile diseases)과 전신·경락의 열(Heat)을 내리는 데 쓰는 혈은?",
    options: [
      "Jing-Well (정혈)",
      "Ying-Spring (형혈)",
      "Shu-Stream (수혈)",
      "Jing-River (경혈)"
    ],
    answer: 1,
    exp: "형주신열(滎主身熱): Ying-Spring(형혈)은 열병(Febrile)과 열증 제거의 핵심 혈입니다! (예: LR2 간화, ST44 위화, HT8/PC8 심화)"
  },
  {
    id: "GD-27",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "오수혈 적응증 (Five Transporting Points)",
    cat: "Special Points",
    q: "According to the Five Transporting Points chart, which Shu point is indicated for Bi syndrome (Wind-Damp), heaviness of the body, and painful joints?",
    ko: "오수혈 주치증 중 비증(Bi, Wind, Damp), 몸이 무거움(heaviness), 관절통(joint pain)을 치료하는 혈은?",
    options: [
      "Jing-Well (정혈)",
      "Ying-Spring (형혈)",
      "Shu-Stream (수혈)",
      "He-Sea (합혈)"
    ],
    answer: 2,
    exp: "수주체중절통(輸主體重節痛): Shu-Stream(수혈)은 풍습 비증(Bi, Wind, Damp), 전신 무거움, 관절통에 특효입니다!"
  },
  {
    id: "GD-28",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "오수혈 적응증 (Five Transporting Points)",
    cat: "Special Points",
    q: "According to the Five Transporting Points chart, which Shu point is indicated for asthma, cough, and alternating hot/cold sensations (chills & fever)?",
    ko: "오수혈 주치증 중 천식(Asthma), 기침(Cough), 한열(Hot/Cold) 증상을 치료하는 혈은?",
    options: [
      "Ying-Spring (형혈)",
      "Shu-Stream (수혈)",
      "Jing-River (경혈)",
      "He-Sea (합혈)"
    ],
    answer: 2,
    exp: "경주천해한열(經主喘欬寒熱): Jing-River(경혈)은 기침·천식(Asthma, cough), 한열 왕래, 인후·목소리 질환에 사용합니다!"
  },
  {
    id: "GD-29",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "오수혈 적응증 (Five Transporting Points)",
    cat: "Special Points",
    q: "According to the Five Transporting Points chart, which Shu point is indicated for Fu-organ disorders (Stomach, Intestines), rebellious Qi, and diarrhea?",
    ko: "오수혈 주치증 중 육부 질환(Fu organs), 위·장(Stomach, Intestines) 질환, 역기(rebellious Qi) 및 설사에 쓰는 혈은?",
    options: [
      "Jing-Well (정혈)",
      "Shu-Stream (수혈)",
      "Jing-River (경혈)",
      "He-Sea (합혈)"
    ],
    answer: 3,
    exp: "합주역기이설(合主逆氣而泄): He-Sea(합혈)는 육부(Fu organs)·위장·대소장 질환, 구토(역기), 설사를 다스립니다!"
  },
  {
    id: "GD-30",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · AC410 Clinical Techniques",
    cat: "Point & Needling",
    q: "Before palpating or draping a patient during an acupuncture session (AC410), what must the clinician obtain and confirm first?",
    ko: "시술 중 환자를 촉진(palpation)하거나 드레이핑(draping)하기 전에 시술자가 반드시 먼저 확인·획득해야 하는 것은?",
    options: [
      "Explicit touch/informed consent and appropriate draping exposing only the treatment area",
      "Full removal of all clothing before explaining the procedure",
      "Immediate insertion of the needle before asking about comfort",
      "Signing the clinical workbook before the treatment starts"
    ],
    answer: 0,
    exp: "AC410 핵심: Touch consent(촉진·노출 동의)를 먼저 구하고, 시술 부위만 노출되도록 적절한 draping과 편안한 positioning을 확보해야 합니다!"
  },
  {
    id: "GD-31",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · AC410 Needle Selection",
    cat: "Point & Needling",
    q: "Which needle gauge and length is standard for muscular leg points such as ST36 (Zusanli) or SP9 (Yinlingquan), versus shallow distal points on the foot/hand like LV3 or ST44?",
    ko: "ST36(족삼리)·SP9(음릉천) 같은 다리 근육 부위와 LV3·ST44 같은 손발 말단 부위의 표준 침 굵기(gauge) 및 길이 선택은?",
    options: [
      "Muscular leg points: 30–34G, 1.0–1.5 cun / Shallow distal foot/hand points: 34–38G, 0.5–1.0 cun",
      "Muscular leg points: 26G, 0.25 cun / Distal points: 28G, 3.0 cun",
      "Always use 3.0 cun needles for all leg and foot points",
      "Gauge number increases as the needle gets thicker (38G is thicker than 30G)"
    ],
    answer: 0,
    exp: "게이지(Gauge) 숫자가 클수록 가느다란 침입니다! 다리·체간 근육 부위는 보통 30~34G·1.0~1.5촌(둔부는 2.0~3.0촌), 손발·안면 얕은 혈은 34~38G·0.5~1.0촌을 사용합니다."
  },
  {
    id: "GD-32",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · AC410 Needle Manipulation",
    cat: "Point & Needling",
    q: "In classic Tonification (Reinforcing) vs. Sedation (Reducing) needle manipulation (AC410), which technique correctly represents Tonification?",
    ko: "침구 수기법(AC410) 중 보법(Tonification / Reinforcing)에 해당하는 올바른 조작법은?",
    options: [
      "Insert slowly on exhalation, thrust heavily & lift gently, rotate gently/small amplitude, withdraw quickly on inhalation and close the hole",
      "Insert rapidly on inhalation, lift forcefully & thrust gently, leave the hole open upon withdrawal",
      "Use large amplitude >360° rotation with vigorous lifting and thrusting",
      "Needle against the direction of the channel flow rapidly"
    ],
    answer: 0,
    exp: "보법(Tonifying): 날숨에 천천히 자입 → 중삽경체(누를 때 힘주어 깊게, 뺄 때 가볍게) · 약한 회전 → 들숨에 빠르게 발침 후 침공 막기(Close hole)! 사법은 정반대 + 침공 열어둠."
  },
  {
    id: "GD-33",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · WM550 Emergency Documentation",
    cat: "Clinic & Law",
    q: "When managing a Red Flag or emergency referral (WM550), what legal and clinical documentation is essential in the patient chart?",
    ko: "적신호(Red Flag) 또는 응급 의뢰 상황(WM550) 발생 시 법적·임상적으로 반드시 차트에 기록해야 하는 항목은?",
    options: [
      "Exact time, objective vital signs/symptoms, supervisor notification, referral recommendation explained to patient, and patient response/transport action",
      "Personal opinion that the patient was overreacting, without recording times",
      "Wait until the next day to document if the clinic is busy",
      "Verbal report only; written charting is unnecessary if 911 is called"
    ],
    answer: 0,
    exp: "WM550 법적·문서화 원칙: 정확한 시각, 객관적 활력징후 및 증상, 슈퍼바이저 보고, 환자에게 설명한 의뢰 내용, 911/이송 조치 및 환자 반응을 즉시 객관적으로 기록해야 법적 보호를 받습니다."
  },
  {
    id: "GD-34",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · Practical 25 Points",
    cat: "Point & Needling",
    q: "For Practical Exam Point Location: How do you distinguish BL60 (Kunlun), BL62 (Shenmai), and BL63 (Jinmen) around the lateral ankle?",
    ko: "실기 25혈 감별: 외측 복사뼈(lateral malleolus) 주변 BL60(곤륜), BL62(신맥), BL63(금문)의 정확한 위치 구분은?",
    options: [
      "BL60: midway between lateral malleolus prominence & Achilles tendon / BL62: directly below lateral malleolus / BL63: anterior-inferior to BL62 in depression lateral to cuboid",
      "BL60: below medial malleolus / BL62: 3 cun above lateral malleolus / BL63: between 4th and 5th metatarsals",
      "BL60: at the lateral corner of 5th toenail / BL62: on Achilles tendon / BL63: in popliteal fossa",
      "BL62 and BL63 are both 2 cun above the lateral malleolus"
    ],
    answer: 0,
    exp: "실기 단골 3형제! BL60 곤륜(외과첨과 아킬레스건 중점) / BL62 신맥(외과첨 직하 0.5촌 오목한 곳) / BL63 금문(외과 전하방, BL62 앞아래 입방골 외측 오목한 곳)."
  },
  {
    id: "GD-35",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · Practical 25 Points",
    cat: "Point & Needling",
    q: "For Practical Exam Point Location: Compare LV3, LV4, LV5, LV6, and LV8 on the Liver channel. Where is LV5 (Ligou) located?",
    ko: "실기 25혈 감별: 간경(LV3·4·5·6·8) 중 낙혈인 LV5(여구, Ligou)의 정확한 위치는?",
    options: [
      "5 cun superior to the prominence of the medial malleolus, on the midline of the medial surface of the tibia",
      "7 cun superior to the medial malleolus, on the medial border of the tibia",
      "1 cun anterior to the medial malleolus, medial to tibialis anterior tendon",
      "At the medial end of the popliteal crease, anterior to semimembranosus/semitendinosus"
    ],
    answer: 0,
    exp: "간경 실기 5혈 정리: LV3 태충(1·2중족골 사이) / LV4 중봉(내과 전방 정강근건 안쪽) / LV5 여구(내과첨 위 5촌 경골 내측면 중앙!) / LV6 중도(내과첨 위 7촌 경골 내측면 중앙) / LV8 곡천(무릎 안쪽 오목한 끝)."
  },
  {
    id: "GD-36",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · Practical 25 Points",
    cat: "Point & Needling",
    q: "For Practical Exam Point Location: How are GB34, GB36, GB40, and GB41 located along the Gallbladder channel?",
    ko: "실기 25혈 감별: 담경 실기 4혈(GB34, GB36, GB40, GB41)의 위치 연결이 모두 옳은 것은?",
    options: [
      "GB34: anterior-inferior to fibular head / GB36: 7 cun above lateral malleolus (anterior to fibula) / GB40: anterior-inferior to lateral malleolus / GB41: proximal to 4th-5th metatarsal junction",
      "GB34: 3 cun above lateral malleolus / GB36: 5 cun above lateral malleolus / GB40: behind lateral malleolus / GB41: between 1st-2nd metatarsals",
      "GB34: medial knee / GB36: 7 cun above medial malleolus / GB40: below medial malleolus / GB41: 4th toe nail corner",
      "GB36 is 3 cun above the lateral malleolus, same level as SP6"
    ],
    answer: 0,
    exp: "담경 실기 4혈: GB34 양릉천(비골두 전하방) / GB36 외구(외과첨 위 7촌, 비골 앞쪽 — 극혈!) / GB40 구허(외과 전하방 오목한 곳) / GB41 족임읍(4·5중족골 접합부 앞, 소지신근건 외측)."
  },
  {
    id: "GD-37",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · Practical 25 Points",
    cat: "Point & Needling",
    q: "For Practical Exam Point Location: Where are SP3, SP4, and SP10 located on the Spleen channel?",
    ko: "실기 25혈 감별: 비경(SP3, SP4, SP10)의 정확한 취혈 위치로 옳은 것은?",
    options: [
      "SP3: proximal-inferior to 1st MTP head / SP4: distal-inferior to base of 1st metatarsal / SP10: 2 cun superior to superior-medial border of patella on VMO bulge",
      "SP3: distal to 1st MTP joint / SP4: 3 cun above medial malleolus / SP10: lateral to patella",
      "SP3: base of 1st metatarsal / SP4: 1 cun below medial malleolus / SP10: midpoint of popliteal crease",
      "SP10 is 3 cun inferior to the patella, lateral to the tibia"
    ],
    answer: 0,
    exp: "비경 실기: SP3 태백(제1중족지절관절 뒤아래 적백육제) / SP4 공손(제1중족골 기저부 앞아래 적백육제) / SP6 삼음교(내과첨 위 3촌 경골 후연) / SP9 음릉천(경골 내측과 아래) / SP10 혈해(슬개골 내상연 위 2촌 내측광근 융기)."
  },
  {
    id: "GD-38",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · Practical 25 Points",
    cat: "Point & Needling",
    q: "For Practical Exam Point Location: Compare KI3 (K3), KI6 (K6), KI7 (K7), and KI10 (K10). Where is KI10 (Yingu) located?",
    ko: "실기 25혈 감별: 신경 실기 4혈(K3, K6, K7, K10) 중 K10(음곡, Yingu)의 위치는?",
    options: [
      "At the medial end of the popliteal crease, between the tendons of semitendinosus and semimembranosus",
      "1 cun directly below the medial malleolus",
      "2 cun above K3 on the anterior border of the Achilles tendon",
      "Midway between the medial malleolus and Achilles tendon"
    ],
    answer: 0,
    exp: "신경 실기 4혈: K3 태계(내과첨-아킬레스건 중점) / K6 조해(내과첨 직하 1촌 오목) / K7 부류(K3 위 2촌 아킬레스건 앞) / K10 음곡(슬와횡문 내측 끝, 반건양근건과 반막양근건 사이!)."
  },
  {
    id: "GD-39",
    deck: "guideline",
    past: false,
    freq: 1,
    source: "VUIM Blueprint · Practical CNT Protocol",
    cat: "Safety & CNT",
    q: "During the Practical CNT Protocol (50% of Practical Exam), what is the correct sequence for setting up and cleaning up?",
    ko: "실기 CNT 프로토콜(실기 50% 비중)에서 준비·시술·정리의 올바른 순서와 원칙은?",
    options: [
      "Hand hygiene → Clean field on barrier → Prepare sterile supplies → Swab point with 70% alcohol & let dry → Needle insertion/withdrawal into sharps → Dirty cotton to biohazard/trash → Hand hygiene",
      "Put on clean field directly on patient bed without barrier → Place sharps container on top of clean field",
      "Blow on alcohol-swabbed point to dry it faster before insertion",
      "Wash hands only after removing gloves if not visibly soiled"
    ],
    answer: 0,
    exp: "CNT 실기 감점 0순위: 손위생 → 방수/종이깔개(clean barrier) 위 Clean Field 세팅(Sharps 통은 Clean field 밖에!) → 70% 알코올 소독 후 자연건조 → 발침 즉시 Sharps 폐기 → 사용한 솜은 오염물통 → 마무리 손위생!"
  }
];
