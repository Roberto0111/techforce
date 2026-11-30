(() => {
  "use strict";

  const phrases = {
    zh: {
      title:"Techforce｜先進製造研究", skip:"跳到技術探索", researchNav:"技術探索", casesNav:"工程算例", casesHeading:"開源模擬算例",
      casesDeck:"四個工程模型，從流道壓降到機台彎曲應力。每張結果圖都附計算條件、開源參考和可下載的 Python 程式。", studiesNav:"模擬圖輯", studiesLink:"查看熱變形、熱翹曲與設計最佳化圖輯", labNav:"流道設計室", aboutNav:"關於 Techforce",
      heroIntro:"從晶片散熱到精密自動化，探索製造的微觀世界。", explore:"探索技術", heroCaption:"微流道散熱組件 · 概念示意",
      researchDeck:"從元件、模型到設備，走進 Techforce 的三個研究方向。", labDeck:"同樣一塊冷板，冷卻液可以走哪幾條路？切換配置，跟著流動示意比較三種設計。",
      schematic:"冷板流路示意", aboutTitle:"關於 Techforce", aboutBody:"Techforce 的先進製造研究，從晶片熱點延伸到精密接合設備。我們透過結構概念圖、物理模型與測試規劃，探討散熱設計如何在製造與組裝中實現。",
      figureNote:"研發概念圖示意設備與組件的形狀，尺寸與層厚僅供參考。工程算例的結果圖依各案例所列的模型條件計算。", top:"回到頁首",
      navLabel:"主選單", menuOpen:"開啟選單", menuClose:"收合選單", close:"關閉專題", modes:"選擇流道幾何", next:"下一個專題", question:"設計問題", approach:"研究方法", verify:"如何驗證",
      thermalAlt:"透明上蓋與微流道散熱板的分解概念圖", simulationAlt:"風冷電子機箱的表面溫度分布概念圖", automationAlt:"精密接合開發設備概念圖", pause:"暫停文字帶", play:"播放文字帶"
    },
    en: {
      title:"Techforce | Advanced Manufacturing", skip:"Skip to research", researchNav:"Research", casesNav:"Case studies", casesHeading:"Open-source simulation studies",
      casesDeck:"Four engineering models span channel pressure loss, package temperatures, post-bond warpage and frame bending. Each figure includes the model conditions, an open-source reference and a downloadable Python calculation.", studiesNav:"Simulation studies", studiesLink:"Explore thermal deformation, warpage and design optimization", labNav:"Flow design lab", aboutNav:"About Techforce",
      heroIntro:"Explore the small-scale engineering behind chip cooling and precision automation.", explore:"Explore research", heroCaption:"Exploded view · concept rendering",
      researchDeck:"Explore three lines of research, from the component and its model to the equipment that assembles it.", labDeck:"How many ways can coolant cross a cold plate? Switch layouts and follow the flow through three candidate designs.",
      schematic:"Cold plate flow paths", aboutTitle:"About Techforce", aboutBody:"Techforce explores advanced manufacturing at scales ranging from hot spots on a chip to precision bonding equipment. Structural concepts, physical models and test plans help us examine how cooling designs can be built and assembled.",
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
    header.classList.toggle("menu-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
  }
  function updateTicker() {
    ticker.classList.toggle("is-paused", tickerPaused);
    tickerButton.setAttribute("aria-label", t(tickerPaused ? "play" : "pause"));
    tickerButton.title = t(tickerPaused ? "play" : "pause");
  }

  function drawCards() {
    const container = find("#topics");
    container.replaceChildren();
    for (const topic of window.techTopics) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.dataset.topic = topic.id;
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", topic.title[language]);
      card.innerHTML = '<span class="card-image"><img alt="" loading="lazy"></span><span class="card-info"><span class="card-code"></span><span class="card-title"></span><span class="open-icon" aria-hidden="true"></span></span>';
      card.querySelector("img").src = "assets/" + topic.id + ".webp";
      card.querySelector(".card-code").textContent = topic.category.en;
      card.querySelector(".card-title").textContent = topic.title[language];
      card.addEventListener("click", () => showTopic(topic));
      container.append(card);
    }
  }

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
    drawCards();
    drawModeChoices();
    window.updateSimulationStudies(language);
    window.updateEngineeringCases(language);
  }

  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
  document.addEventListener("click", event => {
    if (!header.contains(event.target) && header.classList.contains("menu-open")) setMenu(false);
  });
  header.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && header.classList.contains("menu-open")) {setMenu(false);menu.focus();}
  });
  matchMedia("(min-width:901px)").addEventListener("change", () => setMenu(false));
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
