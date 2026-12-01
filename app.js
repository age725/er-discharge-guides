/**
 * =========================================================================
 * 衛教資料區（DISCHARGE_GUIDES）
 * 後續新增或修改診斷／主訴時，只需在此陣列中增減物件即可，分類與搜尋會自動同步。
 *
 * 單筆資料格式範本：
 * {
 *   id: "unique-id",
 *   emoji: "🩺",
 *   title: "中文診斷或主訴名稱",
 *   subtitle: "English Name / 常見別稱",
 *   category: "分類名稱（如：內科／感染、外傷／骨科、五官／神經、泌尿／過敏）",
 *   keywords: ["搜尋關鍵字1", "關鍵字2"],
 *   care: [
 *     "居家照護重點 1",
 *     "居家照護重點 2"
 *   ],
 *   note: "常見正常現象或用藥小提醒（可選填）",
 *   redFlags: [
 *     "立即返診警訊 1",
 *     "立即返診警訊 2"
 *   ],
 *   followUp: "建議追蹤科別與時間"
 * }
 * =========================================================================
 */
const DISCHARGE_GUIDES = [
  {
    id: "fever-uri",
    emoji: "🤒",
    title: "發燒／上呼吸道感染",
    subtitle: "Fever / Upper Respiratory Infection",
    category: "內科／感染",
    keywords: ["感冒", "喉嚨痛", "咳嗽", "流鼻水", "退燒藥", "病毒"],
    care: [
      "多休息並補充溫開水或電解質水，避免脫水。",
      "依醫囑按時服用退燒止痛或症狀緩解藥物；退燒藥通常間隔 4–6 小時以上使用。",
      "保持室內空氣流通，穿著寬鬆透氣衣物，發冷畏寒時可適度保暖，流汗後盡快擦乾更換衣物。"
    ],
    note: "病毒性感染常會反覆發燒 2–3 天，退燒藥的目的在於緩解不適，藥效過後體溫回升屬常見現象，不代表病情一定惡化。",
    redFlags: [
      "持續高燒超過 39°C 且使用退燒藥後仍完全不退，或發燒超過 3 天仍未改善。",
      "出現呼吸急促、胸悶胸痛、嘴唇發紫或呼吸有喘鳴聲。",
      "意識模糊、極度嗜睡、叫不太醒、劇烈頭痛或頸部僵硬。",
      "完全無法進食喝水、尿量明顯減少（超過 6–8 小時無排尿）。",
      "高風險族群（化療中、長期服用類固醇、器官移植或免疫低下者）一旦再次發燒請立即返診，切勿等待三天。"
    ],
    followUp: "若 2–3 天後症狀未改善，建議至家醫科、內科或耳鼻喉科門診追蹤。"
  },
  {
    id: "acute-gastroenteritis",
    emoji: "🤢",
    title: "急性腸胃炎",
    subtitle: "Acute Gastroenteritis",
    category: "內科／感染",
    keywords: ["腹瀉", "拉肚子", "嘔吐", "肚子痛", "腸胃", "脫水"],
    care: [
      "若仍有嘔吐，先暫停進食 1–2 小時讓腸胃休息，再以「少量多次」方式補充水分或口服電解質液（ORS）。",
      "症狀穩定後採清淡低油飲食（如白稀飯、白吐司、蘇打餅乾、蘋果泥），暫時避開牛奶、乳製品、油炸、辛辣與含糖飲料。",
      "勤洗手（尤其如廁後與進食前），避免將病毒或細菌傳染給同住家人。"
    ],
    note: "止吐或止瀉藥僅能輔助緩解症狀，腸道黏膜修復通常需要 3–5 天，恢復期大便較軟屬正常過程。⚠️ 糖尿病患若無法正常進食，請暫緩或諮詢醫師調整降血糖藥／胰島素劑量，避免低血糖危險。",
    redFlags: [
      "持續劇烈嘔吐，連喝水都吐且無法補充水分。",
      "大便出現明顯血絲、黑便（柏油便）或大量黏液。",
      "出現嚴重腹痛且集中在右下腹、腹部僵硬壓痛，或上腹劇痛伴隨胸悶、冒冷汗、痛到背部。",
      "明顯脫水徵象：頭暈站不穩、口乾舌燥、眼窩凹陷、超過 8 小時無排尿，或糖尿病患出現手抖冒冷汗（疑似低血糖）。"
    ],
    followUp: "若症狀超過 3 天未緩解，請至胃腸肝膽科或家醫科追蹤。"
  },
  {
    id: "minor-head-injury",
    emoji: "🤕",
    title: "輕微頭部外傷觀察",
    subtitle: "Minor Head Injury / Concussion",
    category: "外傷／骨科",
    keywords: ["撞到頭", "腦震盪", "跌倒", "頭暈", "頭痛", "觀察72小時"],
    care: [
      "傷後 48–72 小時為關鍵觀察期，建議有家人或親友陪同，勿獨自反鎖在房間。",
      "前 24 小時內避免飲酒、服用鎮靜安眠藥，也不要從事劇烈運動、騎車或開車。",
      "頭皮腫痛處前 48 小時可間歇冰敷（每次 15 分鐘），減少腫脹。"
    ],
    note: "傷後幾天內出現輕微頭暈、注意力不集中或淺眠是常見的腦震盪後反應；睡眠時家屬只需偶爾觀察呼吸平順、能輕喚醒來即可。⚠️ 若平時有服用「抗凝血劑或抗血小板藥物」（如 Warfarin、Aspirin、保栓通、新型口服抗凝血劑等），屬延遲性腦出血高風險群，即使當下意識清楚，未來數日內有任何不適仍須立即返診。",
    redFlags: [
      "意識越來越嗜睡、叫不醒、答非所問或行為舉止異常。",
      "頭痛劇烈且持續加劇，或伴隨噴射狀／反覆嘔吐（2 次以上）。",
      "單側手腳無力、麻木、走路不穩、口齒不清或看東西出現複視。",
      "癲癇抽搐、兩側瞳孔大小明顯不同，或耳鼻流出清澈液體／血水。"
    ],
    followUp: "若有持續頭暈或頭痛，建議至神經外科或神經內科門診評估。"
  },
  {
    id: "wound-sutures",
    emoji: "🩹",
    title: "傷口縫合／撕裂傷照護",
    subtitle: "Wound Care & Sutures",
    category: "外傷／骨科",
    keywords: ["縫針", "拆線", "換藥", "流血", "割傷", "感染", "破傷風"],
    care: [
      "保持傷口乾燥與清潔，依照醫囑每天換藥 1 次（或敷料滲濕時立即更換）。",
      "洗澡時可用防水敷料覆蓋或採擦澡，若不慎弄濕請立即以無菌棉棒輕拭乾並重新塗藥包紮。",
      "若傷口位於關節處，應減少過度彎曲或拉扯，以免縫線崩開。"
    ],
    note: "傷口癒合初期微癢、輕微緊繃或周圍少量淡紅色滲液屬正常修復過程；請勿自行塗抹來路不明的藥膏或草藥。",
    redFlags: [
      "傷口周圍紅腫範圍擴大、局部發熱、壓痛明顯加劇或流出黃綠色膿液。",
      "傷口持續滲血，加壓 10–15 分鐘仍無法止血。",
      "縫線斷裂、傷口裂開，或出現發燒、寒顫等全身症狀。"
    ],
    followUp: "依傷口部位不同，通常於 5–14 天回門診拆線（臉部約 5–7 天、軀幹四肢約 7–14 天），請依急診醫囑按時回外科／整形外科追蹤。"
  },
  {
    id: "sprain-splint",
    emoji: "🦴",
    title: "扭傷、拉傷與石膏／副木照護",
    subtitle: "Sprain, Strain & Splint Care",
    category: "外傷／骨科",
    keywords: ["扭到", "挫傷", "骨折", "副木", "石膏", "冰敷", "腫脹"],
    care: [
      "受傷前 48 小時採取保護、休息、冰敷（每次 15–20 分鐘、間隔 1–2 小時）及抬高患肢（高於心臟）以減輕腫脹。",
      "若有打石膏或固定副木，請保持乾燥清潔，切勿自行拆除或伸入尖銳物品抓癢，以免皮膚破損感染。",
      "時常活動未固定的手指或腳趾，促進末梢血液循環。"
    ],
    note: "患處在傷後 2–3 天出現瘀青擴散或向下滲色（因重力關係）通常是正常現象，約 1–2 週會逐漸淡化。",
    redFlags: [
      "石膏或副木內感到越來越緊繃劇痛，吃止痛藥也無法緩解。",
      "手指或腳趾發紫、蒼白、冰冷、麻木刺痛，或完全無法動彈。",
      "石膏鬆脫、斷裂，或內部傳出異味與滲液。"
    ],
    followUp: "請於 3–7 天內攜帶急診資料至骨科門診追蹤復原狀況或安排 X 光複查。"
  },
  {
    id: "uti",
    emoji: "💧",
    title: "泌尿道感染",
    subtitle: "Urinary Tract Infection (UTI)",
    category: "泌尿／過敏",
    keywords: ["頻尿", "尿痛", "血尿", "小便灼熱", "膀胱炎", "抗生素"],
    care: [
      "務必將急診開立的抗生素「完整吃完療程」，切勿因症狀好轉就自行停藥，以免產生抗藥性或復發。",
      "每天攝取足夠水分（若無心腎限水醫囑，建議 1500–2000 mL 以上），促進排尿沖刷細菌。",
      "切勿憋尿；女性如廁後擦拭方向應「由前往後」，性行為後建議盡快排尿。"
    ],
    note: "部分泌尿道止痛藥（如 Phenazopyridine）會讓尿液變成橘紅色，屬正常藥物反應，停藥後即會恢復。",
    redFlags: [
      "出現發燒（> 38°C）、畏寒發抖，代表感染可能已上行至腎臟。",
      "單側或雙側後腰部劇烈疼痛、敲痛，或伴隨噁心嘔吐。",
      "服用抗生素超過 48 小時後，排尿灼痛或頻尿仍完全沒有改善。"
    ],
    followUp: "建議於抗生素療程結束前後至泌尿科、家醫科或婦產科門診追蹤驗尿。"
  },
  {
    id: "acute-vertigo",
    emoji: "😵",
    title: "急性眩暈／頭暈",
    subtitle: "Acute Vertigo / Dizziness",
    category: "五官／神經",
    keywords: ["天旋地轉", "耳石脫落", "梅尼爾氏症", "暈眩", "想吐", "跌倒"],
    care: [
      "發作期間起身、翻身或轉頭動作務必放慢（如起床先坐床邊 1–2 分鐘再站起），預防跌倒骨折。",
      "暈眩時閉眼靜臥在安靜、光線柔和的環境，減少滑手機或快速轉動眼球。",
      "按時服用止暈與止吐藥物；服用止暈藥可能引起嗜睡，應避免開車、騎車或操作危險機械。"
    ],
    note: "周邊性眩暈（如耳石脫落）在轉頭瞬間常會短暫天旋地轉數十秒，通常不會影響手腳力氣或說話。",
    redFlags: [
      "伴隨口齒不清、吞嚥困難、看東西重影（複視）或臉部歪斜。",
      "單側肢體無力、麻木，或完全無法站立／走路向單側傾倒。",
      "突發劇烈頭痛（特別是後腦勺）、意識改變或單側聽力突然喪失。"
    ],
    followUp: "症狀緩解後建議至耳鼻喉科或神經內科進一步檢查病因（如耳石復位術）。"
  },
  {
    id: "allergic-reaction",
    emoji: "🐝",
    title: "急性過敏反應／蕁麻疹",
    subtitle: "Allergic Reaction / Urticaria",
    category: "泌尿／過敏",
    keywords: ["起疹子", "癢", "風疹塊", "腫脹", "食物過敏", "藥物過敏"],
    care: [
      "按時服用抗組織胺或類固醇藥物；部分抗組織胺容易嗜睡，服藥後請避免駕車。",
      "皮膚搔癢時可輕拍或局部冷敷止癢，避免抓破皮膚造成二次細菌感染；洗澡水溫勿過熱。",
      "記錄發作前接觸的食物、新藥物或環境物質，之後回診時主動告知醫師。"
    ],
    note: "蕁麻疹在退去過程中可能會在身體其他部位反覆冒出新疹塊，持續服藥數天通常會穩定消退。少數嚴重過敏在緩解後 4–12 小時內可能出現「二次反彈發作」，返家後仍須留意呼吸狀況。",
    redFlags: [
      "嘴唇、舌頭、眼皮或喉嚨腫脹，感覺吞嚥困難或聲音沙啞。",
      "呼吸困難、喘鳴、胸悶，或感覺喉嚨像被掐住。",
      "突然頭暈、臉色蒼白、冒冷汗或血壓下降（過敏性休克徵兆）。"
    ],
    followUp: "若反覆發作或懷疑藥物過敏，建議至過敏免疫風濕科或皮膚科追蹤。"
  },
  {
    id: "renal-colic",
    emoji: "🪨",
    title: "泌尿道結石／腎絞痛",
    subtitle: "Renal Colic / Urolithiasis",
    category: "泌尿／過敏",
    keywords: ["腰痛", "血尿", "結石", "下腹痛", "排石", "喝水"],
    care: [
      "若無心臟或腎臟限水醫囑，每日建議飲水 2000–2500 mL 以上，維持尿液清澈淡黃，幫助小結石排出。（⚠️ 心衰竭、洗腎或醫師指示限水者切勿大量喝水，請依原限水量飲用）",
      "按時服用止痛藥與幫助輸尿管放鬆的藥物（如 α 阻斷劑）；若剛注射強效止痛藥離院後數小時內易頭暈，請先休息防跌，待精神穩定後再適度走動促進排石。",
      "排尿時可留意是否有細小砂石排出；若有撿到結石可保留交給門診醫師化驗成分。"
    ],
    note: "結石移動過程中可能會有間歇性腰痠、下腹悶痛或輕微血尿，疼痛緩解後仍可能有殘餘結石尚未完全排出。",
    redFlags: [
      "出現發燒（> 38°C）或寒顫（合併泌尿道阻塞感染極具危險性，需立即就醫）。",
      "服用止痛藥後仍持續劇烈絞痛、完全無法忍受或伴隨劇烈嘔吐。",
      "完全尿不出來，或出現大量鮮紅色血尿、血塊。"
    ],
    followUp: "務必於 1 週內至泌尿科門診追蹤（確認結石是否已排出或需體外震波／內視鏡處理）。"
  },
  {
    id: "asthma-bronchospasm",
    emoji: "🌬️",
    title: "急性氣喘／支氣管痙攣緩解後",
    subtitle: "Asthma / Bronchospasm Post-Discharge",
    category: "內科／感染",
    keywords: ["喘", "哮鳴", "吸藥", "支氣管擴張劑", "氣喘", "胸悶"],
    care: [
      "務必隨身攜帶急救型支氣管擴張劑，並依醫囑按時使用口服藥物或保養型吸入劑。",
      "遠離已知過敏原與刺激物（如二手菸、灰塵、冷空氣、香水、寵物毛屑），外出可配戴口罩保暖呼吸道。",
      "使用含類固醇吸入劑後請務必漱口並吐掉，避免口腔念珠菌感染。"
    ],
    note: "使用支氣管擴張劑後可能短暫出現輕微手抖或心跳加快，通常休息一會兒即會緩解。",
    redFlags: [
      "使用急救吸入劑後，喘鳴或胸悶仍未改善，或每 4 小時內需反覆使用。",
      "呼吸困難到無法講完一句完整的話、說話斷斷續續。",
      "呼吸時肋骨下緣或鎖骨上方明顯凹陷、嘴唇或指甲發紫。"
    ],
    followUp: "請於 3–5 天內至胸腔內科或過敏免疫科門診調整長期控制用藥。"
  }
];

/* =========================================================
   頁面邏輯（渲染、搜尋、分類、展開/收合、夜間護眼切換）
   ========================================================= */
const state = {
  search: "",
  category: "全部",
  openIds: new Set()
};

const cardListEl = document.getElementById("cardList");
const filterRowEl = document.getElementById("filterRow");
const searchInputEl = document.getElementById("searchInput");
const clearSearchEl = document.getElementById("clearSearch");
const countTextEl = document.getElementById("countText");
const expandAllBtnEl = document.getElementById("expandAllBtn");
const printAllBtnEl = document.getElementById("printAllBtn");
const themeToggleEl = document.getElementById("themeToggle");
const themeIconEl = document.getElementById("themeIcon");
const themeLabelEl = document.getElementById("themeLabel");
const hospitalInfoInputEl = document.getElementById("hospitalInfoInput");
const followUpNoteInputEl = document.getElementById("followUpNoteInput");
const printMetaEl = document.getElementById("printMeta");
const printCustomBoxEl = document.getElementById("printCustomBox");
const toastEl = document.getElementById("toast");

// 載入／記憶院所電話
hospitalInfoInputEl.value = localStorage.getItem("ed_hospital_info") || "";
hospitalInfoInputEl.addEventListener("input", () => {
  localStorage.setItem("ed_hospital_info", hospitalInfoInputEl.value);
});

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function getCategories() {
  const cats = new Set(DISCHARGE_GUIDES.map((item) => item.category));
  return ["全部", ...Array.from(cats)];
}

// 權重排序搜尋：標題 > 副標/關鍵字 > 分類 > 內文
function getFilteredGuides() {
  const q = state.search.trim().toLowerCase();
  const byCategory = DISCHARGE_GUIDES.filter(
    (item) => state.category === "全部" || item.category === state.category
  );
  if (!q) return byCategory;

  return byCategory
    .map((item, idx) => {
      let score = 0;
      if ((item.title || "").toLowerCase().includes(q)) score += 100;
      if (
        (item.subtitle || "").toLowerCase().includes(q) ||
        (item.keywords || []).some((k) => k.toLowerCase().includes(q))
      ) {
        score += 50;
      }
      if ((item.category || "").toLowerCase().includes(q)) score += 20;

      const bodyText = [
        ...(item.care || []),
        item.note || "",
        ...(item.redFlags || []),
        item.followUp || ""
      ]
        .join(" ")
        .toLowerCase();
      if (bodyText.includes(q)) score += 5;

      return { item, score, idx };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .map((entry) => entry.item);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderFilters() {
  const categories = getCategories();
  filterRowEl.innerHTML = categories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-chip ${state.category === cat ? "active" : ""}"
        data-category="${escapeHtml(cat)}"
        role="tab"
        aria-selected="${state.category === cat}"
      >
        ${escapeHtml(cat)}
      </button>
    `
    )
    .join("");
}

function renderCards() {
  const filtered = getFilteredGuides();
  countTextEl.textContent = `顯示 ${filtered.length} / ${DISCHARGE_GUIDES.length} 項衛教`;

  const allFilteredOpen =
    filtered.length > 0 && filtered.every((item) => state.openIds.has(item.id));
  expandAllBtnEl.textContent = allFilteredOpen ? "全部收合" : "全部展開";
  expandAllBtnEl.style.visibility = filtered.length > 0 ? "visible" : "hidden";

  if (filtered.length === 0) {
    cardListEl.innerHTML = `
      <div class="empty-state">
        找不到符合「<strong>${escapeHtml(state.search)}</strong>」的衛教項目。<br />
        建議試試其他關鍵字，或點選上方「全部」分類。
      </div>
    `;
    return;
  }

  cardListEl.innerHTML = filtered
    .map((item) => {
      const isOpen = state.openIds.has(item.id);
      return `
        <article class="guide-card ${isOpen ? "is-open" : ""}" data-id="${escapeHtml(item.id)}">
          <button
            type="button"
            class="card-trigger"
            aria-expanded="${isOpen}"
            aria-controls="panel-${escapeHtml(item.id)}"
          >
            <div class="card-trigger-left">
              <div class="card-emoji" aria-hidden="true">${escapeHtml(item.emoji)}</div>
              <div class="card-titles">
                <h2 class="card-title">${escapeHtml(item.title)}</h2>
                <div class="card-meta">
                  <span class="cat-badge">${escapeHtml(item.category)}</span>
                  <span>${escapeHtml(item.subtitle)}</span>
                </div>
              </div>
            </div>
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          <div class="card-panel" id="panel-${escapeHtml(item.id)}">
            <div class="section-block">
              <h3 class="section-heading">居家照護重點</h3>
              <ul class="care-list">
                ${item.care.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
              </ul>
            </div>

            ${
              item.note
                ? `
              <div class="section-block">
                <div class="info-box">
                  <span class="info-box-title">常見正常現象／提醒</span>
                  ${escapeHtml(item.note)}
                </div>
              </div>
            `
                : ""
            }

            <div class="section-block">
              <div class="redflag-box">
                <h3 class="redflag-title">⚠️ 出現以下警訊請立即返診</h3>
                <ul class="redflag-list">
                  ${item.redFlags.map((flag) => `<li>${escapeHtml(flag)}</li>`).join("")}
                </ul>
              </div>
            </div>

            ${
              item.followUp
                ? `
              <div class="followup-row">
                <strong>門診追蹤：</strong>${escapeHtml(item.followUp)}
              </div>
            `
                : ""
            }

            <div class="card-print-row">
              <button type="button" class="card-copy-btn" data-copy-id="${escapeHtml(item.id)}">
                <span>📋</span>
                <span>複製文字</span>
              </button>
              <button type="button" class="card-print-btn" data-print-id="${escapeHtml(item.id)}">
                <span>🖨️</span>
                <span>列印此張衛教單</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function clearPrintState() {
  document.body.classList.remove("print-single-mode");
  document
    .querySelectorAll(".guide-card.is-print-target")
    .forEach((el) => el.classList.remove("is-print-target"));
}

function preparePrintContent() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const timeStr = `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const hosp = hospitalInfoInputEl.value.trim();
  printMetaEl.innerHTML = `
    <span>列印時間：${escapeHtml(timeStr)}</span>
    <span>${hosp ? `急診諮詢：${escapeHtml(hosp)}` : "急診諮詢電話：______________________"}</span>
  `;

  const note = followUpNoteInputEl.value.trim();
  if (note) {
    printCustomBoxEl.innerHTML = `<strong>本次出院個別醫囑／回診叮嚀：</strong>${escapeHtml(note)}`;
  } else {
    printCustomBoxEl.innerHTML = `<strong>本次出院個別醫囑：</strong>回診日期：____年____月____日　科別：__________<br>特別叮嚀／禁忌：________________________________________________`;
  }
}

function triggerPrint() {
  preparePrintContent();
  window.print();
}

window.addEventListener("afterprint", clearPrintState);
if (window.matchMedia) {
  window.matchMedia("print").addEventListener("change", (mql) => {
    if (!mql.matches) clearPrintState();
  });
}

function formatGuidePlainText(item) {
  const lines = [
    `【急診出院衛教】${item.title} (${item.subtitle})`,
    "",
    "■ 居家照護重點：",
    ...item.care.map((c, i) => `${i + 1}. ${c}`)
  ];
  if (item.note) {
    lines.push("", `■ 常見現象／提醒：${item.note}`);
  }
  lines.push(
    "",
    "■ 出現以下警訊請立即返診：",
    ...item.redFlags.map((r) => `• ${r}`)
  );
  if (item.followUp) {
    lines.push("", `■ 門診追蹤：${item.followUp}`);
  }
  const customNote = followUpNoteInputEl.value.trim();
  if (customNote) {
    lines.push(`■ 本次個別醫囑：${customNote}`);
  }
  const hosp = hospitalInfoInputEl.value.trim();
  if (hosp) {
    lines.push(`■ 急診諮詢：${hosp}`);
  }
  return lines.join("\n");
}

async function copyGuideText(id) {
  const item = DISCHARGE_GUIDES.find((g) => g.id === id);
  if (!item) return;
  const text = formatGuidePlainText(item);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast("已複製衛教文字，可直接貼上病歷或 LINE");
  } catch {
    showToast("複製失敗，請改用列印或手動選取");
  }
}

// 卡片點擊展開／收合、複製與單張列印
cardListEl.addEventListener("click", (e) => {
  const copyBtn = e.target.closest(".card-copy-btn");
  if (copyBtn) {
    copyGuideText(copyBtn.dataset.copyId);
    return;
  }

  const printBtn = e.target.closest(".card-print-btn");
  if (printBtn) {
    const card = printBtn.closest(".guide-card");
    clearPrintState();
    document.body.classList.add("print-single-mode");
    card.classList.add("is-print-target");
    triggerPrint();
    return;
  }

  const trigger = e.target.closest(".card-trigger");
  if (!trigger) return;
  const card = trigger.closest(".guide-card");
  const id = card.dataset.id;

  if (state.openIds.has(id)) {
    state.openIds.delete(id);
  } else {
    state.openIds.add(id);
  }
  renderCards();
});

// 頂部列印按鈕（列印目前篩選／顯示的所有項目）
printAllBtnEl.addEventListener("click", () => {
  clearPrintState();
  triggerPrint();
});

// 分類篩選
filterRowEl.addEventListener("click", (e) => {
  const chip = e.target.closest(".filter-chip");
  if (!chip) return;
  state.category = chip.dataset.category;
  renderFilters();
  renderCards();
});

// 搜尋輸入
searchInputEl.addEventListener("input", (e) => {
  state.search = e.target.value;
  clearSearchEl.classList.toggle("visible", state.search.length > 0);
  renderCards();
});

clearSearchEl.addEventListener("click", () => {
  state.search = "";
  searchInputEl.value = "";
  clearSearchEl.classList.remove("visible");
  searchInputEl.focus();
  renderCards();
});

// 全部展開／收合
expandAllBtnEl.addEventListener("click", () => {
  const filtered = getFilteredGuides();
  const allOpen =
    filtered.length > 0 && filtered.every((item) => state.openIds.has(item.id));
  if (allOpen) {
    filtered.forEach((item) => state.openIds.delete(item.id));
  } else {
    filtered.forEach((item) => state.openIds.add(item.id));
  }
  renderCards();
});

// 夜間護眼模式切換
function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIconEl.textContent = "☀️";
    themeLabelEl.textContent = "日間護眼";
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeIconEl.textContent = "🌙";
    themeLabelEl.textContent = "夜間護眼";
  }
}

const savedTheme = localStorage.getItem("ed_guide_theme") || "light";
applyTheme(savedTheme);

themeToggleEl.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  localStorage.setItem("ed_guide_theme", nextTheme);
  applyTheme(nextTheme);
});

// 初始化
renderFilters();
renderCards();
