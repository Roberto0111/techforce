(() => {
  "use strict";

  const phrases = {
    zh: {
      inspectionNav: "AOI 檢測機",
      inspectionNote: "檢測與複判方法",
      inspectionTitle: "AOI 檢測機",
      inspectionIntro: "晶粒邊角的暗區，是崩邊還是反光？比較不同照明角度下的影像，標出疑似缺陷的位置，再用顯微鏡複查，統計漏檢與誤報。",
      inspectionCaption: "概念圖 · 檢測鏡頭與晶圓載台",
      placerNav: "植片機",
      placerNote: "對位與施壓研究",
      frameCase: "機架彎曲算例",
      placerTitle: "植片機",
      placerIntro: "吸嘴從晶圓取起晶粒，相機比對晶粒與基板的標記，修正平移與旋轉角度後再放片。比較接觸前後的標記位置，檢查下壓時機架撓曲是否影響對位。",
      placerCaption: "概念圖 · 對位相機、接合頭與載台",
      diamondNav: "微流道與鑽石接合",
      diamondNote: "微流道散熱研究",
      flowLink: "比較流道配置",
      bondCase: "矽與玻璃翹曲算例",
      diamondTitle: "微流道與鑽石接合",
      diamondIntro: "這個散熱構想讓晶片熱點的熱量先沿鑽石均熱片擴散，再由微流道內的冷卻液帶走。設計時要一起評估接合界面熱阻、流道壓降，以及組件冷卻後的翹曲。",
      diamondCaption: "概念圖 · 晶片、鑽石均熱片與微流道冷板",
      physicalNav: "Physical AI Modeling",
      physicalNote: "熱流建模研究",
      physicsCases: "開源模擬算例",
      studyLink: "模擬與設計最佳化",
      physicalTitle: "Physical AI Modeling",
      physicalIntro: "能否快速預測新設計的熱點？我們規劃用幾何、功率與流量的模擬資料訓練代理模型，以能量守恆檢查預測，再用未參與訓練的工況與實測溫度驗證。下方公開算例提供物理模型基準。",
      physicalCaption: "概念圖 · 風冷機箱表面溫度分布",
      moreNav: "更多",
      aoiAlt: "晶圓載台上方的光學檢測鏡頭與環形照明",
      title:"Techforce｜先進製造研究", skip:"跳到技術探索", researchNav:"技術探索", casesNav:"工程算例", casesHeading:"開源模擬算例",
      casesDeck:"四個工程模型，從流道壓降到機台彎曲應力。每張結果圖都附計算條件、開源參考和可下載的 Python 程式。", studiesNav:"模擬圖輯", studiesLink:"查看熱變形、熱翹曲與設計最佳化圖輯", labNav:"流道設計室", aboutNav:"關於 Techforce",
      heroIntro:"從晶粒檢測與植片，到鑽石散熱與物理建模。", explore:"探索技術", heroCaption:"微流道散熱組件 · 概念示意",
      labDeck:"同樣一塊冷板，冷卻液可以走哪幾條路？切換配置，跟著流動示意比較三種設計。",
      schematic:"冷板流路示意", aboutTitle:"關於 Techforce", aboutBody:"Techforce 研究半導體製造中的光學檢測、晶粒定位與接合散熱。我們從設備動作和材料界面建立物理模型，規劃如何用影像、溫度與位移量測驗證預測。",
      figureNote:"研發概念圖示意設備與組件的形狀，尺寸與層厚僅供參考。工程算例的結果圖依各案例所列的模型條件計算。", top:"回到頁首",
      navLabel:"主選單", menuOpen:"開啟選單", menuClose:"收合選單", close:"關閉專題", modes:"選擇流道幾何", next:"下一個專題", question:"設計問題", approach:"研究方法", verify:"如何驗證",
      thermalAlt:"透明上蓋與微流道散熱板的分解概念圖", simulationAlt:"風冷電子機箱的表面溫度分布概念圖", automationAlt:"精密接合開發設備概念圖", pause:"暫停文字帶", play:"播放文字帶"
    },
    en: {
      inspectionNav: "AOI inspection",
      inspectionNote: "Inspection and review method",
      inspectionTitle: "Automated optical inspection (AOI)",
      inspectionIntro: "Is a dark corner a chip in the die or a reflection? Compare images taken under different lighting angles, flag suspect locations and use microscope review to count missed defects and false alarms.",
      inspectionCaption: "Concept rendering · Inspection optics and wafer stage",
      placerNav: "Die bonder",
      placerNote: "Alignment and loading",
      frameCase: "Frame bending study",
      placerTitle: "Die bonder",
      placerIntro: "A vacuum tool picks up a die. Cameras locate marks on the die and substrate to correct position and rotation before placement. Comparing the marks before and after contact helps test whether frame deflection affects alignment.",
      placerCaption: "Concept rendering · Alignment camera, bonding head and stage",
      diamondNav: "Microchannels & diamond bonding",
      diamondNote: "Cooling research",
      flowLink: "Compare flow paths",
      bondCase: "Silicon–glass warpage study",
      diamondTitle: "Microchannels & diamond bonding",
      diamondIntro: "In this cooling concept, a diamond layer spreads heat from a die hot spot before coolant in the microchannels carries it away. The design must account for thermal resistance at the bond, channel pressure loss and warpage after cooldown.",
      diamondCaption: "Concept rendering · Die, diamond heat spreader and microchannel cold plate",
      physicalNav: "Physical AI Modeling",
      physicalNote: "Thermal modeling",
      physicsCases: "Simulation cases",
      studyLink: "Design optimization",
      physicalTitle: "Physical AI Modeling",
      physicalIntro: "Could a model predict hot spots in a new design? We propose training a surrogate on simulations that vary geometry, power and flow. We would check energy balance and test predictions against held-out conditions and measured temperatures. The public studies provide physics-based baselines.",
      physicalCaption: "Concept rendering · Surface temperatures in a fan-cooled enclosure",
      moreNav: "More",
      aoiAlt: "Inspection lens and ring illumination above a wafer stage",
      title:"Techforce | Advanced Manufacturing", skip:"Skip to research", researchNav:"Research", casesNav:"Case studies", casesHeading:"Open-source simulation studies",
      casesDeck:"Four engineering models span channel pressure loss, package temperatures, post-bond warpage and frame bending. Each figure includes the model conditions, an open-source reference and a downloadable Python calculation.", studiesNav:"Simulation studies", studiesLink:"Explore thermal deformation, warpage and design optimization", labNav:"Flow design lab", aboutNav:"About Techforce",
      heroIntro:"Explore die inspection and placement, diamond cooling and physical modeling.", explore:"Explore research", heroCaption:"Exploded view · concept rendering",
      labDeck:"How many ways can coolant cross a cold plate? Switch layouts and follow the flow through three candidate designs.",
      schematic:"Cold plate flow paths", aboutTitle:"About Techforce", aboutBody:"Techforce studies optical inspection, die placement and heat transfer across bonded interfaces. We model machine motion and material layers, then plan tests using images, temperatures and displacement measurements.",
      figureNote:"Concept renderings illustrate equipment and component geometry. The engineering case figures use the model conditions specified for each calculation.", top:"Back to top",
      navLabel:"Main navigation", menuOpen:"Open menu", menuClose:"Close menu", close:"Close research note", modes:"Choose a channel layout", next:"Next research note", question:"Design question", approach:"Research approach", verify:"How to test it",
      thermalAlt:"Exploded concept of a microchannel plate with a transparent cover", simulationAlt:"Conceptual surface temperature distribution inside a fan-cooled electronics enclosure", automationAlt:"Proposed precision bonding development station", pause:"Pause the ticker", play:"Play the ticker"
    }
  };

  const modes = [
    {id:"parallel", name:{zh:"平行流道",en:"Parallel channels"}, code:"Parallel", detail:{zh:"入口集流管把冷卻液分送到多條直通道，再於另一側匯流。各支路能否分到足夠流量，是設計時要檢查的問題。",en:"An inlet manifold distributes coolant across straight passages before an outlet collects it. The design question is how evenly the flow splits between them."}},
    {id:"serpentine",name:{zh:"蛇形流道",en:"Serpentine channel"}, code:"Serpentine", detail:{zh:"冷卻液沿單一路線來回折返，依序通過冷板不同區域。路徑長度與彎道會影響泵浦需要克服的壓降。",en:"A single passage folds back across the plate. Its length and turns affect the pressure drop that the pump must overcome."}},
    {id:"branching",name:{zh:"分歧流道",en:"Branching network"}, code:"Branching", detail:{zh:"主流道逐級分岔，將冷卻液送到不同區域後再匯合。分岔角度與各分支寬度，都會改變流量分配。",en:"The main passage splits into smaller branches and rejoins downstream. Branch angles and widths influence how the available flow is shared."}}
  ];

  const find = (selector) => document.querySelector(selector);
  const header = find(".header");
  const more = find(".nav-more");
  const menu = find(".menu-toggle");
  const dialog = find("#topic-dialog");
  const ticker = find(".ticker");
  const tickerButton = document.createElement("button");
  tickerButton.type = "button";
  tickerButton.className = "ticker-control";
  ticker.append(tickerButton);
  let language = "zh";
  try { if (localStorage.getItem("techforce-language") === "en") language = "en"; } catch {}
  let selectedMode = modes[0];
  let selectedTopic = null;
  let tickerPaused = false;
  const t = (key) => phrases[language][key];

  function setMenu(open) {
    if (!open) more.open = false;
    header.classList.toggle("menu-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
  }
  function updateTicker() {
    ticker.classList.toggle("is-paused", tickerPaused);
    tickerButton.setAttribute("aria-label", t(tickerPaused ? "play" : "pause"));
    tickerButton.title = t(tickerPaused ? "play" : "pause");
  }

  document.querySelectorAll("[data-topic]").forEach(button => {
    const topic = window.techTopics.find(item => item.id === button.dataset.topic);
    button.addEventListener("click", () => showTopic(topic));
  });

  function showTopic(topic) {
    selectedTopic = topic;
    find("#detail-image").src = "assets/" + topic.id + ".webp";
    find("#detail-image").alt = t(topic.id + "Alt");
    find("#detail-category").textContent = topic.category[language];
    find("#detail-title").textContent = topic.title[language];
    find("#detail-intro").textContent = topic.intro[language];
    find(".study-entry").hidden = topic.id !== "simulation";
    const sections = find("#detail-sections");
    sections.replaceChildren();
    for (const key of ["question", "approach", "verify"]) {
      const section = document.createElement("section");
      const heading = document.createElement("h3");
      const text = document.createElement("p");
      heading.textContent = t(key);
      text.textContent = topic[key][language];
      section.append(heading, text);
      sections.append(section);
    }
    const next = window.techTopics[(window.techTopics.indexOf(topic) + 1) % window.techTopics.length];
    find(".next-topic").textContent = t("next") + " · " + next.title[language];
    if (!dialog.open) dialog.showModal();
    find(".dialog-body").scrollTop = 0;
    find(".close").focus({preventScroll:true});
  }

  function drawModeChoices() {
    const list = find(".mode-list");
    list.setAttribute("aria-label", t("modes"));
    list.replaceChildren();
    for (const mode of modes) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "mode-btn";
      button.dataset.mode = mode.id;
      button.innerHTML = '<span class="mode-radio" aria-hidden="true"></span><span class="mode-name"></span><span class="mode-code" aria-hidden="true"></span>';
      button.querySelector(".mode-name").textContent = mode.name[language];
      button.querySelector(".mode-code").textContent = language === "zh" ? mode.code : "";
      button.addEventListener("click", () => selectMode(mode));
      list.append(button);
    }
    selectMode(selectedMode);
  }
  function selectMode(mode) {
    selectedMode = mode;
    document.querySelectorAll(".mode-btn").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode.id));
    });
    find("#mode-title").textContent = mode.name[language];
    find("#mode-detail").textContent = mode.detail[language];
    const canvas = find("#flow-canvas");
    canvas.setAttribute("aria-label", mode.name[language] + " · " + t("schematic"));
    window.renderFlowDiagram(canvas, mode.id);
  }

  function updateLanguage() {
    document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
    document.title = t("title");
    document.querySelector('meta[name="description"]').content = t("heroIntro");
    document.querySelectorAll("[data-copy]").forEach(el => {el.textContent = t(el.dataset.copy);});
    document.querySelectorAll("[data-lang]").forEach(el => {
      el.setAttribute("aria-pressed", String(el.dataset.lang === language));
    });
    find("#nav").setAttribute("aria-label", t("navLabel"));
    find(".close").setAttribute("aria-label", t("close"));
    setMenu(false);
    updateTicker();
    drawModeChoices();
    window.updateSimulationStudies(language);
    window.updateEngineeringCases(language);
  }

  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
  document.addEventListener("click", event => {
    if (!more.contains(event.target)) more.open = false;
    if (!header.contains(event.target) && header.classList.contains("menu-open")) setMenu(false);
  });
  header.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (more.open) {
      more.open = false;
      more.querySelector("summary").focus();
    } else if (header.classList.contains("menu-open")) {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia("(min-width:1101px)").addEventListener("change", () => setMenu(false));
  tickerButton.addEventListener("click", () => {tickerPaused = !tickerPaused;updateTicker();});
  document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
    language = button.dataset.lang;
    try {localStorage.setItem("techforce-language", language);} catch {}
    updateLanguage();
  }));
  find(".study-entry").addEventListener("click", () => {
    dialog.close();
    find('.study-tabs [aria-selected="true"]').focus({preventScroll:true});
  });
  find(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  find(".next-topic").addEventListener("click", () => {
    const nextIndex = (window.techTopics.indexOf(selectedTopic) + 1) % window.techTopics.length;
    showTopic(window.techTopics[nextIndex]);
  });
  updateLanguage();
})();
