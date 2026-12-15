window.PHASE2_BANKS = window.PHASE2_BANKS || {};

// ⭐ 2023년 기출 (1·2) + 27문항 족보 전체 복원 (43문항)
window.PHASE2_BANKS.past_2023_27q = [
  {
    id: "P23-01",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Western Med",
    q: "What is the normal resting pulse rate range for healthy adults?",
    ko: "건강한 성인의 정상 안정 시 맥박수 범위는?",
    options: ["40–60 bpm", "60–100 bpm", "80–120 bpm", "100–140 bpm"],
    answer: 1,
    exp: "성인 정상 맥박수는 분당 60~100회(60–100 bpm)입니다. (60 미만 서맥, 100 초과 빈맥)"
  },
  {
    id: "P23-02",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Safety & CNT",
    q: "What is the proper step if you accidentally drop an acupuncture needle onto the floor?",
    ko: "시술 중 실수로 침을 바닥에 떨어뜨렸을 때 올바른 처치 절차는?",
    options: [
      "Pick it up quickly with bare fingers and throw it in regular trash",
      "Put on gloves and use forceps/hemostat/tweezers to pick it up and place it in the sharps container",
      "Wipe it with an alcohol swab and reuse it on the same patient",
      "Leave it on the floor until the shift ends"
    ],
    answer: 1,
    exp: "바닥에 떨어진 침은 맨손으로 줍다 찔릴 위험(Needlestick)이 있으므로, 장갑을 끼고 겸자/핀셋(Hemostat, forceps, tweezers)으로 집어 즉시 Sharps container에 버립니다."
  },
  {
    id: "P23-03",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 1",
    cat: "Special Points",
    q: "What is the Front-Mu point of the Liver?",
    ko: "간(Liver)의 복모혈(Front-Mu point)은?",
    options: ["LR13 (Zhangmen)", "LR14 (Qimen)", "GB24 (Riyue)", "GB25 (Jingmen)"],
    answer: 1,
    exp: "간의 복모혈은 LR14 기문(Qimen, 제6늑간 유두선상)입니다! 혼동 주의: LR13 장문은 비(Spleen)의 복모혈, GB24 일월은 담(GB), GB25 경문은 신(Kidney)의 복모혈입니다."
  },
  {
    id: "P23-04",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Special Points",
    q: "What is the Back-Shu point of the Kidney?",
    ko: "신장(Kidney)의 배수혈(Back-Shu point)은?",
    options: ["BL20 (Pishu)", "BL21 (Weishu)", "BL23 (Shenshu)", "BL25 (Dachangshu)"],
    answer: 2,
    exp: "신장의 배수혈은 BL23 신수(Shenshu, 제2요추 L2 극돌기 아래 옆 1.5촌)입니다."
  },
  {
    id: "P23-05",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 1",
    cat: "Zang-Fu",
    q: "Mental restlessness, insomnia, tongue/mouth ulcers, throat pain, deafness, heat in the chest, abdominal pain, thirst for cold liquids, and dark scanty burning urination with hematuria (blood in urine) indicate:",
    ko: "심번·불면, 구설생창(입안/혀 궤양), 인후통, 난청과 함께 소변이 붉고 짧으며 작열통·혈뇨가 나타나는 변증은?",
    options: [
      "Small Intestine Full Heat",
      "Bladder Cold-Damp",
      "Kidney Qi Not Firm",
      "Spleen Not Controlling Blood"
    ],
    answer: 0,
    exp: "심화(심번·불면·구설생창)가 표리 관계인 소장으로 이열되어 배뇨 작열통·적뇨·혈뇨 + 소장경 유주 증상(난청·인후통)을 일으키는 소장실열(Small Intestine Full Heat)입니다!"
  },
  {
    id: "P23-06",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Zang-Fu",
    q: "Temporal distending headache, red swollen painful eyes, tinnitus like roaring waves, outbursts of anger, bitter taste, burning hypochondriac pain, constipation, dark urine, and epistaxis (nosebleed)/hematemesis indicate:",
    ko: "편두통(관자놀이 창통), 충혈되고 아픈 눈, 파도 소리 같은 이명, 분노 폭발, 구고, 협통, 변비 및 코피(비출혈)/토혈이 나타나는 변증은?",
    options: [
      "Liver Qi Stagnation",
      "Liver Fire Blazing Upward",
      "Liver Yin Deficiency",
      "Cold Stagnation in Liver Channel"
    ],
    answer: 1,
    exp: "간화상염(Liver Fire Blazing Upward): 강한 실열이 상충하여 충혈·파도 같은 이명·구고·분노 폭발 및 혈열망행으로 인한 코피(Epistaxis)·토혈을 일으킵니다."
  },
  {
    id: "P23-07",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Zang-Fu",
    q: "Lower abdominal distending pain with a bearing-down sensation in the testis (contracted scrotum in men, or shrinking sensation of the vagina in women), aggravated by cold and alleviated by warmth, indicates:",
    ko: "하복부 창통이 고환으로 당기며 음낭 수축(여성은 질 수축감)이 있고, 추위에 악화되고 따뜻하면 완화되는 변증은?",
    options: [
      "Damp-Heat in the Liver Channel",
      "Cold Stagnation in the Liver Channel",
      "Kidney Yin Deficiency",
      "Small Intestine Qi Tied"
    ],
    answer: 1,
    exp: "족궐음간경은 생식기(외음부)를 순환(과음기)합니다. 고환 견인통·음낭/질 수축 + 득온즉감(따뜻하면 완화)·우한즉심 = 한체간맥(Cold Stagnation in the Liver Channel)!"
  },
  {
    id: "P23-08",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Diagnosis",
    q: "When inspecting an infant's index finger venule, appearance of the venule reaching the 'Gate of Qi' (Qi Guan, second phalanx) indicates:",
    ko: "소아 지문진(집게손가락 정맥 관찰)에서 지문이 제2마디인 '기관(Gate of Qi)'까지 나타나면 병세는 어떠한가?",
    options: [
      "Mild / superficial exterior disease (Wind Gate)",
      "Stronger / deeper interior disease",
      "Normal healthy infant",
      "Terminal irreversible collapse only"
    ],
    answer: 1,
    exp: "소아 지문 3관: 풍관(Wind Gate, 1마디)=병사 천/경증(Mild), 기관(Gate of Qi, 2마디)=병사 입리/병이 더 강함(Stronger/deeper disease), 명관(Gate of Life, 3마디)=위중증(Serious/critical)."
  },
  {
    id: "P23-09",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Diagnosis",
    q: "A stiff / rigid tongue (difficult to move or protrude, causing slurred speech) in endogenous disorders primarily indicates:",
    ko: "내상병에서 혀가 굳어 잘 움직이지 않는 강설(Stiff / Rigid tongue)이 주로 뜻하는 것은?",
    options: [
      "Internal Wind (Wind-stroke or early precursor of Wind-stroke)",
      "Simple Spleen Qi Deficiency",
      "Exterior Wind-Cold",
      "Bladder Damp-Cold"
    ],
    answer: 0,
    exp: "강설(Stiff/Rigid tongue): 내상에서는 중풍 또는 중풍 전조증(Internal Wind / Wind-stroke), 외감 열병에서는 열입심포(Heat invading Pericardium)나 고열상진·풍담저락을 뜻합니다."
  },
  {
    id: "P23-10",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Western Med",
    q: "What pulse rhythm is characteristic of Atrial Fibrillation (note: check both textbook & VUIM recall phrasing)?",
    ko: "심방세동(Atrial Fibrillation)의 맥박 리듬 특징은? (의학 표준 및 기출 복원 표현 확인)",
    options: [
      "Irregularly irregular (※ 2023 기출 복원본에는 'Regularly irregular'로 표기된 사례 있음)",
      "Bounding and regular at 70 bpm",
      "Alternating strong and weak with exact regular intervals (Pulsus alternans)",
      " normal sinus bradycardia"
    ],
    answer: 0,
    exp: "📌 주의! 서양의학 표준에서 Atrial Fibrillation(심방세동)은 완전히 불규칙한 'Irregularly irregular'입니다. 다만 2023/27Q 학생 복원본에 'Arterial fibrillation → Regularly irregular'로 적혀 있으므로, 시험지에 'Irregularly irregular'가 있으면 그것을 고르고, 만약 불규칙 보기가 'Regularly irregular' 하나뿐이라면 그것을 선택하세요!"
  },
  {
    id: "P23-11",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Zang-Fu",
    q: "Chronic cough with profuse white sticky sputum that is easy to expectorate, chest oppression, and a sticky white tongue coating indicate:",
    ko: "만성 기침, 뱉기 쉬운 다량의 흰색 끈적한 가래, 흉민, 백니태가 나타날 때 변증은?",
    options: [
      "Lung Yin Deficiency",
      "Damp-Phlegm Obstructing the Lung",
      "Wind-Heat Invading Lung",
      "Lung Dryness"
    ],
    answer: 1,
    exp: "흰색의 끈적하고 양 많은 가래 + 백니태(Sticky white coating) + 기침/흉민 = 담습조폐(Damp-Phlegm Obstructing the Lung)입니다."
  },
  {
    id: "P23-12",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Zang-Fu",
    q: "A person has a yellowish complexion, large head, wide jaws, round face, wide shoulders, large abdomen, and muscular thighs and calves. Which Five-Element constitutional body type is this?",
    ko: "황색 안색, 큰 머리, 넓은 턱, 둥근 얼굴, 넓은 어깨, 큰 복부, 튼튼한 허벅지와 종아리를 가진 오행 체질은?",
    options: ["Wood type", "Fire type", "Earth type", "Metal type"],
    answer: 2,
    exp: "황색 안색 + 둥글고 넓은 얼굴/턱 + 큰 배(비주복) + 튼실한 대퇴·종아리(비주기육/사지) = 전형적인 토형(Earth body type) 체질입니다."
  },
  {
    id: "P23-13",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Special Points",
    q: "What is the Luo-Connecting point of the Large Intestine channel?",
    ko: "수양명대장경(LI)의 낙혈(Luo-Connecting point)은?",
    options: ["LI4 (Hegu)", "LI5 (Yangxi)", "LI6 (Pianli)", "LI7 (Wenliu)"],
    answer: 2,
    exp: "LI4=원혈, LI5=경화혈, LI6 편력(Pianli)=낙혈(손목 위 3촌), LI7 온류=극혈입니다."
  },
  {
    id: "P23-14",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Special Points",
    q: "What is the Mother (tonification) point of the San Jiao (Triple Energizer) channel?",
    ko: "수소양삼초경(SJ)의 모혈(Mother / 보혈)은?",
    options: ["SJ1 (Guanchong)", "SJ2 (Yemen)", "SJ3 (Zhongzhu)", "SJ6 (Zhigou)"],
    answer: 2,
    exp: "삼초(SJ)는 화(Fire)에 속합니다. 목생화(Wood is Mother of Fire)이므로 삼초경에서 목(Wood)혈을 찾으면 됩니다. 양경 오수혈은 금(SJ1)-수(SJ2)-목(SJ3)-화(SJ6)-토(SJ10)이므로 수목혈인 SJ3 중저(Zhongzhu)가 모혈입니다!"
  },
  {
    id: "P23-15",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Safety & CNT",
    q: "What is the primary anatomical precaution/risk when needling GB21 (Jianjing) deeply or perpendicularly?",
    ko: "GB21(견정)을 직자하거나 깊게 자침할 때 가장 주의해야 할 해부학적 합병증은?",
    options: ["Pneumothorax (puncturing the apex of the lung)", "Liver laceration", "Bladder perforation", "Sciatic nerve injury"],
    answer: 0,
    exp: "어깨 꼭대기 GB21(견정) 바로 아래에는 폐첨부(apex of the lung)가 위치하므로 깊게 직자하면 기흉(Pneumothorax)이 발생할 수 있습니다 (또한 임산부 금침혈)."
  },
  {
    id: "P23-16",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Western Med",
    q: "A positive Murphy's sign (inspiratory arrest upon deep palpation of the right upper quadrant/subcostal area) indicates:",
    ko: "우상복부(우측 갈비뼈 아래) 압박 중 깊은 들숨을 멈추게 되는 Murphy's sign 양성은 어떤 질환을 시사하는가?",
    options: ["Acute Appendicitis", "Acute Cholecystitis", "Nephrolithiasis", "Diverticulitis"],
    answer: 1,
    exp: "Murphy's sign 양성 = 급성 담낭염(Acute Cholecystitis)! (참고: McBurney's point 압통/Rovsing's sign = 급성 충수염 Appendicitis)"
  },
  {
    id: "P23-17",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Safety & CNT",
    q: "Which of the following statements regarding Clean Needle Technique (CNT) is WRONG (inappropriate)?",
    ko: "다음 중 Clean Needle Technique(CNT) 원칙에 어긋나는 잘못된 설명은?",
    options: [
      "Always use sterile, single-use disposable filiform needles",
      "Wash or sanitize hands before needling each patient",
      "Pulling out a needle and re-using that same needle on another point of the same patient",
      "Dispose of each used needle immediately into a sharps container"
    ],
    answer: 2,
    exp: "한 번 자입했다 발침한 침은 같은 환자(Same patient)의 다른 혈자리라 하더라도 절대 재자입(Re-use)해서는 안 됩니다! 1침 1혈 1회 사용 후 즉시 폐기가 원칙입니다."
  },
  {
    id: "P23-18",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Safety & CNT",
    q: "If a needle becomes stuck in the tissue during removal, all of the following are recommended techniques EXCEPT:",
    ko: "발침 시 체침(Stuck needle)이 발생했을 때 권장되는 대처법이 아닌 것은?",
    options: [
      "Twisting gently in the opposite direction if caused by one-way rotation",
      "Massaging or tapping the skin/meridian near the stuck needle",
      "Inserting another needle nearby to relax local muscle spasm",
      "Forcefully yanking the needle straight out immediately"
    ],
    answer: 3,
    exp: "체침 시 권장 5단계: ①반대 방향 살짝 회전(단방향 염전 원인 시) ②주변 경락 지압/마사지 ③주변 가볍게 두드리기(tapping) ④근처에 다른 침 하나 자입 ⑤몇 분간 이완 대기. 절대 억지로 잡아뽑으면(Forcefully pull) 안 됩니다!"
  },
  {
    id: "P23-19",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "2023 기출 1 & 27문항 족보",
    cat: "Zang-Fu",
    q: "Long-term excessive studying, mental overwork (pensiveness), and irregular eating primarily lead to:",
    ko: "장기간의 과도한 공부, 정신적 과로(사려과다), 스트레스는 주로 어떤 병증을 유발하는가?",
    options: ["Spleen Qi Deficiency", "Bladder Damp-Heat", "Lung Wind-Cold", "Small Intestine Excess Cold"],
    answer: 0,
    exp: "사상비(Pensiveness/mental study injures Spleen) → 비기허(Spleen Qi Deficiency). 반면 '수년간 충분한 휴식 없이 장기간 과로(Long-time work without adequate rest for years)'는 신음허(Kidney Yin Deficiency)를 초래합니다."
  },
  {
    id: "P23-20",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 1",
    cat: "Point & Needling",
    q: "Which pressing-hand insertion technique should be used for points on thin skin of the head and face such as BL2, ST4, and Yintang?",
    ko: "BL2(찬죽), ST4(지창), 인당(Yintang)처럼 얼굴·머리의 피부가 얇은 부위에 사용하는 보조손(압수) 자침법은?",
    options: [
      "Pinching the skin",
      "Stretching the skin with fingers",
      "Two-handed insertion for long needles",
      "Fingernail pressing for short needles"
    ],
    answer: 0,
    exp: "2023 기출 4대 진침법 매칭! ①피부 집기(Pinching): 두면부 얇은 피부(Yintang, BL2, ST4) ②피부 늘이기(Stretching): 복부 느슨한 피부(ST25, CV4) ③손톱 누르기(Finger pressure): 단침(PC6, KI6) ④양손 협지(Puncturing+pressing hands): 장침(GB30, BL54)."
  },
  {
    id: "P23-21",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 1",
    cat: "Western Med",
    q: "An elevated HbA1c (glycated hemoglobin) lab result is a diagnostic indicator of which chronic condition?",
    ko: "혈액검사에서 당화혈색소(HbA1c) 수치가 높게 나왔을 때 의심되는 만성 질환은?",
    options: ["Diabetes mellitus", "Acute appendicitis", "Hypothyroidism", "Iron-deficiency anemia"],
    answer: 0,
    exp: "HbA1c(당화혈색소)는 최근 2~3개월간의 평균 혈당을 반영하며, 상승(≥6.5%) 시 당뇨병(Diabetes mellitus)을 의미합니다."
  },

  // === 27questions.docx 고유 기출 ===
  {
    id: "P23-22",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "27문항 족보",
    cat: "Zang-Fu",
    q: "Working excessively long hours without adequate rest over many years most characteristically depletes:",
    ko: "수년간 충분한 휴식 없이 장시간 과로(과로상정)했을 때 가장 전형적으로 발생하는 변증은?",
    options: ["Kidney Yin Deficiency", "Lung Wind-Heat", "Stomach Cold", "Gallbladder Damp-Heat"],
    answer: 0,
    exp: "오랜 세월 휴식 없는 만성 과로(Overwork without adequate rest for years)는 신음(Kidney Yin)을 고갈시켜 신음허(Kidney Yin Deficiency)를 유발합니다."
  },
  {
    id: "P23-23",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "27문항 족보",
    cat: "Zang-Fu",
    q: "Abdominal pain, diarrhea with mucus/blood, tenesmus, a burning sensation in the anus, and thirst indicate:",
    ko: "복통, 항문의 작열감(burning sensation in the anus), 이급후중, 갈증이 나타날 때의 변증은?",
    options: [
      "Damp-Heat in the Large Intestine",
      "Large Intestine Cold",
      "Kidney Yang Deficiency",
      "Lung Qi Deficiency"
    ],
    answer: 0,
    exp: "복통 + 설사/점액혈변 + 항문 작열감(Burning sensation in anus) = 대장습열(Damp-Heat in the Large Intestine)의 결정적 단서입니다!"
  },
  {
    id: "P23-24",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "27문항 족보",
    cat: "Point & Needling",
    q: "What is the standard insertion angle for Oblique needling?",
    ko: "사자(Oblique insertion)의 표준 자침 각도는?",
    options: ["Approximately 15 degrees", "Approximately 45 degrees", "Approximately 90 degrees", "Approximately 120 degrees"],
    answer: 1,
    exp: "직자(Perpendicular) = 90°, 사자(Oblique) = 약 45°, 횡자/연피자(Transverse/Subcutaneous) = 약 15°."
  },
  {
    id: "P23-25",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "27문항 족보",
    cat: "Special Points",
    q: "What is the Confluent (Opening) point of the Yang Linking Vessel (Yang Wei Mai)?",
    ko: "양유맥(Yang Wei Mai / Yang Linking Vessel)의 팔맥교회혈은?",
    options: ["PC6 (Neiguan)", "SJ5 (Waiguan)", "BL62 (Shenmai)", "GB41 (Zulinqi)"],
    answer: 1,
    exp: "양유맥(Yang Wei) = SJ5 외관(Waiguan)! (음유맥 Yin Wei = PC6 내관, 대맥 Dai = GB41 족임읍, 양교맥 Yang Qiao = BL62 신맥)"
  },
  {
    id: "P23-26",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "27문항 족보",
    cat: "Clinic & Law",
    q: "In medical charting, which section of the patient history should contain the complete chronological details and characteristics (OPQRST) of the current symptoms needed to make a diagnosis?",
    ko: "차트 작성 시 현재 증상에 대한 발병·경과·양상 등 진단에 필요한 상세 정보를 모두 담는 항목은?",
    options: [
      "CC (Chief Complaint)",
      "HPI (History of Present Illness)",
      "PMH (Past Medical History)",
      "FH (Family History)"
    ],
    answer: 1,
    exp: "CC는 주호소(증상+기간 한 줄 요약)이고, 진단에 필요한 현병력의 모든 상세 정보(부위·양상·악화/완화요인·동반증상 등)는 HPI(History of Present Illness)에 기록합니다."
  },
  {
    id: "P23-27",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "27문항 족보",
    cat: "Point & Needling",
    q: "Which acupuncture point is famously treated with moxibustion to correct malposition of the fetus (breech presentation)?",
    ko: "태위부정(역아, Malposition of fetus) 교정에 뜸(Moxibustion)으로 가장 유명한 경혈은?",
    options: ["BL67 (Zhiyin)", "LI4 (Hegu)", "SP6 (Sanyinjiao)", "CV4 (Guanyuan)"],
    answer: 0,
    exp: "새끼발가락 발톱 가쪽 모서리 BL67 지음(Zhiyin) 구법(Moxa)은 태위부정(Malposition of fetus) 교정의 대표 기출 포인트입니다 (일반 임산부 자침은 주의/금기)."
  },
  {
    id: "P23-28",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "27문항 족보",
    cat: "Safety & CNT",
    q: "Approximately at what depth beneath the skin surface does the spinal cord (or subarachnoid space) lie in adults, requiring strict depth control onGV/back points?",
    ko: "성인에서 피부 표면으로부터 척수(Spinal cord)까지의 대략적인 깊이(기출 수치)는?",
    options: [
      "About 1.25 to 1.75 cun / inches (safe needling kept within 0.5–1.0 inch)",
      "About 5 to 6 inches",
      "About 0.01 inch",
      "Over 10 cun"
    ],
    answer: 0,
    exp: "27문항 기출 포인트! 성인 척수까지의 거리는 보통 약 1.25~1.75 inch(cun) 내외(마른 환자는 더 얕음)이므로 독맥·협척혈 자침 깊이는 0.5~1.0 inch 이내로 안전하게 제한해야 합니다."
  },
  {
    id: "P23-29",
    deck: "past_2023_27q",
    past: true,
    freq: 2,
    source: "27문항 족보 & 2026.09 기출",
    cat: "Western Med",
    q: "A patient develops a sudden, explosive 'thunderclap' headache ('worst headache of my life'). What does this red flag indicate and what action is required?",
    ko: "갑작스러운 벼락 두통('인생 최악의 두통', Sudden severe headache) 발생 시 의심 질환과 조치는?",
    options: [
      "Subarachnoid hemorrhage (stroke) — Immediate 911 / ER emergency referral",
      "Tension headache — Needle GB20 and Taiyang",
      "Sinusitis — Needle LI20 and Bitong",
      "Taiyang headache — Drink warm ginger tea"
    ],
    answer: 0,
    exp: "갑작스러운 극심한 두통(Sudden thunderclap headache)은 지주막하출혈(Subarachnoid hemorrhage) 등 뇌혈관 응급 Red Flag이므로 즉시 911 / ER로 보내야 합니다."
  },

  // === 2023년 기출 2 (HIPAA / BBP / 특정혈 / 골도분촌 집중) ===
  {
    id: "P23-30",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #1~3",
    cat: "Clinic & Law",
    q: "Besides HBV, HCV, and HIV, additional bloodborne pathogens include HTLV-1, arboviral infections, relapsing fever, and viral hemorrhagic fever. What actions keep you safe from bloodborne pathogens at work?",
    ko: "직장에서 혈액매개병원체(BBP)로부터 자신을 보호하기 위한 올바른 행동은?",
    options: [
      "Attend annual training on bloodborne pathogens",
      "Use appropriate Personal Protective Equipment (PPE)",
      "Follow Universal/Standard Precautions whenever exposure is possible",
      "All of the above"
    ],
    answer: 3,
    exp: "2023 기출 2! BBP는 혈액·체액을 통해 전파될 수 있으며, 매년 BBP 교육 이수(Annual training) + 적절한 PPE 착용 + 표준/보편적 주의지침(Universal precautions) 준수 모두 정답(All of the above)입니다."
  },
  {
    id: "P23-31",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #4~7",
    cat: "Clinic & Law",
    q: "Under HIPAA, what does PHI stand for, and which action is INAPPROPRIATE when handling PHI?",
    ko: "HIPAA 규정에서 PHI의 약자 의미와, PHI 유출 방지 측면에서 부적절한(위반되는) 행동의 조합은?",
    options: [
      "Protected Health Information — Leaving paper with PHI in regular trash or recycle bins",
      "Public Hospital Insurance — Shredding documents containing PHI",
      "Personal Herbal Inventory — Accessing only the minimum necessary PHI",
      "Protected Health Information — Protecting electronic, verbal, and written records"
    ],
    answer: 0,
    exp: "PHI = Protected Health Information(전자·구두·서면 모두 보호됨). 최소 필요 범위(Minimum necessary)만 열람해야 하며, 환자 정보가 적힌 종이를 일반 쓰레기통/재활용함에 버리는 것은 HIPAA 위반입니다(반드시 파쇄기/보안 폐기함 사용)."
  },
  {
    id: "P23-32",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #8",
    cat: "Special Points",
    q: "What is the Xi-Cleft point of the Heart channel that famously treats night sweating (steaming bone) and acute heart pain/epistaxis?",
    ko: "도한(야간 식은땀) 및 급성 심통·혈증을 치료하는 수소음심경(HT)의 극혈(Xi-Cleft point)은?",
    options: ["HT5 (Tongli)", "HT6 (Yinxi)", "HT7 (Shenmen)", "HT8 (Shaofu)"],
    answer: 1,
    exp: "심경의 극혈은 HT6 음극(Yinxi, 신문 위 0.5촌)이며 도한(Night sweating, KI7 부류와 배합) 및 급성 심통·토혈·비출혈 치료로 매우 유명합니다."
  },
  {
    id: "P23-33",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #9",
    cat: "Special Points",
    q: "Which of the Four Command Points is the command point of the lumbar and back region?",
    ko: "사총혈(4 Command Points) 중 허리와 등(요배부, Lumbar & back region)을 주관하는 경혈은?",
    options: ["ST36 (Zusanli)", "BL40 (Weizhong)", "LU7 (Lieque)", "LI4 (Hegu)"],
    answer: 1,
    exp: "사총혈: 두항심열결(LU7), 면구합곡수(LI4), 두복삼리류(복부=ST36), 요배위중구(허리·등=BL40 위중)!"
  },
  {
    id: "P23-34",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #10",
    cat: "Special Points",
    q: "Among the Four Seas (Si Hai), which group of points represents the 'Sea of Blood'?",
    ko: "사해혈(Four Seas) 중 '혈해(Sea of Blood)'에 해당하는 세 혈자리 조합은?",
    options: [
      "BL11 (Dazhu), ST37 (Shangjuxu), ST39 (Xiajuxu)",
      "CV17 (Danzhong), GV15 (Yamen), GV14 (Dazhui), ST9 (Renying)",
      "GV20 (Baihui), GV16 (Fengfu)",
      "ST30 (Qichong), ST36 (Zusanli)"
    ],
    answer: 0,
    exp: "사해혈 중 혈해(Sea of Blood = 충맥과 연결)의 대표혈은 BL11(대저), ST37(상거허), ST39(하거허) 3혈입니다! (기해=CV17·GV15·GV14·ST9 / 수해=GV20·GV16 / 수곡지해=ST30·ST36)"
  },
  {
    id: "P23-35",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #12",
    cat: "Special Points",
    q: "CV14 (Ren 14, Juque) is the Front-Mu point of which organ?",
    ko: "임맥의 CV14(거궐, Ren 14)는 어느 장부의 복모혈(Front-Mu)인가?",
    options: ["Stomach", "Heart", "Pericardium", "Small Intestine"],
    answer: 1,
    exp: "CV14 거궐 = 심(Heart)의 복모혈! (심포=CV17 단중, 위=CV12 중완, 삼초=CV5 석문, 소장=CV4 관원, 방광=CV3 중극)"
  },
  {
    id: "P23-36",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #13",
    cat: "Special Points",
    q: "What is the Front-Mu point of the San Jiao (Triple Energizer)?",
    ko: "삼초(San Jiao)의 복모혈(Front-Mu point)은?",
    options: ["CV3 (Zhongji)", "CV4 (Guanyuan)", "CV5 (Shimen)", "CV7 (Yinjiao)"],
    answer: 2,
    exp: "배꼽 아래 2촌 CV5 석문(Shimen, Ren 5)이 삼초 전체의 복모혈입니다."
  },
  {
    id: "P23-37",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #14",
    cat: "Special Points",
    q: "CV3 (Ren 3, Zhongji) is the Front-Mu point of which organ?",
    ko: "배꼽 아래 4촌 CV3(중극, Ren 3)은 어느 장부의 복모혈인가?",
    options: ["Small Intestine", "Urinary Bladder", "Kidney", "Large Intestine"],
    answer: 1,
    exp: "CV3 중극 = 방광(Urinary Bladder)의 복모혈! (배꼽 아래 3촌 CV4 관원 = 소장의 복모혈)"
  },
  {
    id: "P23-38",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #15",
    cat: "Special Points",
    q: "What is the Front-Mu point of the Stomach?",
    ko: "위(Stomach)의 복모혈(Front-Mu)이자 팔회혈 중 부회(Fu-organ Influential point)인 혈자리는?",
    options: ["CV12 (Zhongwan)", "ST25 (Tianshu)", "LR13 (Zhangmen)", "CV14 (Juque)"],
    answer: 0,
    exp: "배꼽 위 4촌 CV12 중완(Zhongwan, Ren 12)은 위(Stomach)의 복모혈이자 육부를 총괄하는 부회(Influential point of Fu)입니다."
  },
  {
    id: "P23-39",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #16",
    cat: "Special Points",
    q: "What is the Front-Mu point of the Gallbladder?",
    ko: "담(Gallbladder)의 복모혈(Front-Mu point)은?",
    options: ["LR14 (Qimen)", "GB24 (Riyue)", "GB25 (Jingmen)", "LR13 (Zhangmen)"],
    answer: 1,
    exp: "제7늑간 유두선상 GB24 일월(Riyue)이 담(Gallbladder)의 복모혈입니다! (GB25 경문은 제12늑골 끝으로 신장의 복모혈)"
  },
  {
    id: "P23-40",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #17",
    cat: "Point & Needling",
    q: "In proportional bone measurement (B-cun), what is the distance between the popliteal crease of the knee and the prominence of the lateral malleolus?",
    ko: "골도분촌법에서 무릎 오금주름(슬와횡문)부터 가쪽복사 융기(외과첨)까지의 거리는 몇 촌인가?",
    options: ["12 cun", "13 cun", "16 cun", "19 cun"],
    answer: 2,
    exp: "무릎 오금주름(또는 슬개골 아래 ST35) ~ 가쪽복사(외과첨) = 16촌! (혼동 주의: 안쪽 정강뼈 안쪽관절융기 아래 SP9 ~ 안쪽복사 내과첨은 13촌입니다!)"
  },
  {
    id: "P23-41",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #18",
    cat: "Zang-Fu",
    q: "All of the following are physiological functions of the Spleen EXCEPT:",
    ko: "다음 중 비장(Spleen)의 생리 기능이 아닌 것은?",
    options: [
      "Governing transformation and transportation (Yun Hua)",
      "Controlling/holding blood within the vessels (Tong Xue)",
      "Storing blood (Cang Xue)",
      "Controlling muscles and the four limbs & raising the clear Qi"
    ],
    answer: 2,
    exp: "혈액을 저장(Storing blood, 장혈)하는 것은 간(Liver)의 기능입니다! 비장은 혈액이 혈맥 밖으로 새지 않게 통섭(Controlling/holding blood, 비통혈)합니다."
  },
  {
    id: "P23-42",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #19",
    cat: "Point & Needling",
    q: "What is the standard needling method for SP6 (Sanyinjiao)?",
    ko: "SP6(삼음교)의 표준 자침 방법은?",
    options: [
      "Perpendicular insertion 0.5–1.0 (up to 1.5) cun (contraindicated in pregnancy)",
      "Transverse subcutaneous insertion 0.1 cun downward only",
      "Deep perpendicular insertion 3.0 cun into the tibia",
      "Needling is forbidden in all adult patients"
    ],
    answer: 0,
    exp: "2023 기출 2 정답: SP6(삼음교, 내과첨 위 3촌 경골 내측연 뒤)은 0.5~1.0촌(교재에 따라 1.0~1.5촌) 직자(Perpendicular)하며, 임산부에게는 금침혈입니다."
  },
  {
    id: "P23-43",
    deck: "past_2023_27q",
    past: true,
    freq: 1,
    source: "2023 기출 2 #20",
    cat: "Point & Needling",
    q: "Which of the following is typically NOT a primary indication of ST36 (Zusanli) on the Phase II exam?",
    ko: "2023 기출 기준, 다음 중 ST36(족삼리)의 주치증으로 묶이지 않는(오답 보기) 것은?",
    options: [
      "Epigastric pain, vomiting, and abdominal distention",
      "Diarrhea, constipation, and general Qi/Blood deficiency",
      "Frozen shoulder (primary empirical point is ST38 Tiaokou)",
      "Weakness and pain of the knee and lower leg"
    ],
    answer: 2,
    exp: "2023 기출 2 #20! 오십견(Frozen shoulder)의 대표 위경 경험혈은 ST36이 아니라 ST38 조구(Tiaokou, BL57 승산 방향으로 투자)입니다."
  }
];
