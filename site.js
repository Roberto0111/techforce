(() => {
  "use strict";

  // Preserve links shared before the topic pages were split out.
  if (document.getElementById("research")) {
    const pages = new Map([
      ["#aoi", "aoi.html"], ["#die-bonder", "die-bonder.html"],
      ["#diamond-bonding", "diamond-bonding.html"], ["#physical-ai", "simulation.html"]
    ]);
    function followLegacyLink() {
      const hash = location.hash;
      if (pages.has(hash)) location.replace(pages.get(hash));
      else if (/^#(engineering-cases|simulation-studies|flow-lab|case-[a-z]+)$/.test(hash)) {
        location.replace("simulation.html" + hash);
      }
    }
    followLegacyLink();
    window.addEventListener("hashchange", followLegacyLink);
  }

  // Older AOI links pointed to the studies on the inspection page.
  if (document.getElementById("aoi") && location.hash === "#aoi-simulations") {
    location.replace("simulation.html#aoi-simulations");
    return;
  }

  const phrases = {
    zh: {
      aoiInputs: "建模資料",
      aoiInputsText: "依分析項目提供工件與支架尺寸、材料、裝夾方式、溫度或載荷，以及相機校正值、鏡頭景深與允許的對位誤差。",
      aoiOutputs: "分析結果",
      aoiOutputsText: "可提供變形分布圖、標記偏移量（µm 與像素）及離焦量，並標出可能超出容許範圍的位置，供設計調整與實機驗證。",
      aoiExamples: "通用算例",
      aoiSimLink: "AOI 模擬工程服務",
      aoiSimScope: "TechForce 可依您的 AOI 檢測條件建立熱與結構模型，協助比較工件固定方式或鏡頭支架設計，評估哪個方案能讓標記維持對位、檢測表面保持在景深內。",
      aoiThermal: "升溫後，標記會移動幾個像素？",
      aoiThermalDesc: "以銅片自由端的標記為例，調整溫升和每像素對應的實際長度，估算標記在影像中移動的距離。",
      aoiThermalLink: "計算熱變形與像素偏移",
      aoiBow: "邊緣對焦時，中心還清楚嗎？",
      aoiBowDesc: "矽與玻璃接合後冷卻，圓片中心與邊緣形成高度差。以邊緣對焦，將中心翹曲量與該方向的容許離焦量比較。",
      aoiBowLink: "比較三種熱翹曲結果",
      aoiBeam: "橫樑受力，鏡頭會移動多少？",
      aoiBeamDesc: "假設鏡頭固定在橫樑中央、載台靜止，可用跨中撓度估算工作距離的變化。連結採用接合機橫樑作為示例。",
      aoiBeamLink: "查看橫樑撓度與應力",
      aoiBack: "查看 AOI 模擬工程服務",
      inspectionNav: "AOI 檢測機",
      inspectionNote: "檢測與複判方法",
      inspectionTitle: "AOI 檢測機",
      inspectionIntro: "TechForce 為 AOI 檢測機提供模擬工程服務。當影像中的對位標記偏移，或工件局部失焦時，我們可依您的工件與機台條件，分析升溫、工件翹曲與機架變形的影響。",
      inspectionCaption: "概念圖 · 檢測鏡頭與晶圓載台",
      placerNav: "固晶機",
      bonderZoom: "放大整機圖",
      bonderLayout: "機構與功能",
      bonderVision: "晶片與銦片定位",
      bonderVisionText: "晶片與銦片各有一組定位光學元件。晶片定位相機設在主龍門，銦片定位組設在底座。",
      bonderStage: "取放與固定",
      bonderStageText: "吸嘴取起並放下晶片。載台上的真空吸附板固定工件，供對位與放片。",
      bonderMeasure: "檢測與量測",
      bonderMeasureText: "放片後可用光學影像檢查晶片是否偏移。機台另設測高與力感測元件，可供檢查工作高度與接觸力。",
      placerNote: "如何驗證放片位置",
      frameCase: "機架彎曲模擬（通用算例）",
      placerTitle: "固晶機",
      placerIntro: "TechForce 固晶機採雙龍門設計。主龍門上的吸嘴與相機負責晶片取放和定位，副龍門上的光學模組則用來檢查放片後的位置。",
      placerCaption: "設備概念圖。AI 依整機 CAD 預覽繪製，機身材質、內部配置與操作畫面僅供示意。",
      diamondNav: "微流道與鑽石接合",
      diamondNote: "微流道散熱研究",
      flowLink: "比較流道配置",
      bondCase: "矽與玻璃翹曲算例",
      diamondTitle: "微流道與鑽石接合",
      diamondIntro: "這個設計在鑽石板上開出平行微流道，再用上蓋封住流道。晶片接合在鑽石板底面，熱量經鑽石傳到流道壁，由流過的冷卻液帶走。設計時要一起評估接合界面熱阻、流道壓降，以及組件冷卻後的翹曲。",
      diamondCaption: "分解示意圖 · 由上而下依序為上蓋、刻有微流道的鑽石板及晶片。",
      physicalNav: "模擬 · Physical AI Modeling",
      physicalNote: "熱流建模研究",
      physicsCases: "開源模擬算例",
      physicalTitle: "工程模擬",
      physicalIntro: "能否快速預測新設計的熱點？我們規劃用幾何、功率與流量的模擬資料訓練代理模型，以能量守恆檢查預測，再用未參與訓練的工況與實測溫度驗證。下方公開算例提供物理模型基準。",
      physicalCaption: "概念圖 · 風冷機箱表面溫度分布",
      allTopics: "全部主題", inspectionShort: "AOI", placerShort: "固晶機",
      diamondShort: "微流道與鑽石接合", physicalShort: "模擬",
      aoiAlt: "晶圓載台上方的光學檢測鏡頭與環形照明",
      title:"TechForce｜先進製造研究", skip:"跳至主要內容", researchNav:"選擇技術主題", casesHeading:"開源模擬算例",
      casesDeck:"四個工程模型，從流道壓降到機台彎曲應力。每張結果圖都附計算條件、開源參考和可下載的 Python 程式。", studiesNav:"模擬圖輯", studiesLink:"查看熱變形、熱翹曲與設計最佳化圖輯", labNav:"流道設計室",
      heroIntro:"從晶粒檢測與固晶，到鑽石散熱與物理建模。", explore:"探索技術", heroCaption:"鑽石微流道散熱組件 · 概念示意",
      labDeck:"同樣一塊冷板，冷卻液可以走哪幾條路？切換配置，跟著流動示意比較三種設計。",
      schematic:"冷板流路示意", aboutTitle:"關於 TechForce", aboutBody:"TechForce 研究半導體製造中的光學檢測、固晶與接合散熱。我們從設備動作和材料界面建立物理模型，規劃如何用影像、溫度與位移量測驗證預測。",
      figureNote:"研發概念圖示意設備與組件的形狀，尺寸與層厚僅供參考。工程算例的結果圖依各案例所列的模型條件計算。", top:"回到頁首",
      navLabel:"主選單", close:"關閉專題", modes:"選擇流道幾何", question:"設計問題", approach:"研究方法", verify:"如何驗證",
      thermalAlt:"透明上蓋下方的鑽石板剖面，可見平行微流道。", simulationAlt:"風冷電子機箱的表面溫度分布概念圖", automationAlt: "TechForce 固晶機斜前方概念圖，可見前方操作面板與透明機罩內的工作區。"
    },
    en: {
      aoiInputs: "Model inputs",
      aoiInputsText: "Depending on the analysis, inputs include part and mount geometry, materials, fixtures, temperatures or loads, camera calibration, depth of field and alignment tolerance.",
      aoiOutputs: "Analysis outputs",
      aoiOutputsText: "Outputs can include deformation maps, mark shift in micrometers and pixels, and defocus. We flag locations that may fall outside tolerance to guide design changes and machine tests.",
      aoiExamples: "Illustrative studies",
      aoiSimLink: "AOI simulation services",
      aoiSimScope: "TechForce can build thermal and structural models for your AOI setup. We compare workholding or camera mount designs to assess which ones keep alignment marks in position and the inspection surface within the depth of field.",
      aoiThermal: "How many pixels does a mark shift as it warms?",
      aoiThermalDesc: "Vary the temperature rise and the calibrated distance per pixel to estimate how far a mark at the free end of a copper strip moves in the image.",
      aoiThermalLink: "Calculate thermal image shift",
      aoiBow: "Will the center stay in focus?",
      aoiBowDesc: "A bonded silicon–glass disc bows as it cools. With the rim in focus, compare the center height change with the available depth of field in that direction.",
      aoiBowLink: "Compare three warpage results",
      aoiBeam: "How far does a supported lens move?",
      aoiBeamDesc: "If the lens sits at midspan and the stage stays fixed, beam deflection estimates the change in working distance. This example uses a bonding-machine crossbeam.",
      aoiBeamLink: "View deflection and stress",
      aoiBack: "View AOI simulation services",
      inspectionNav: "AOI inspection",
      inspectionNote: "Inspection and review method",
      inspectionTitle: "Automated optical inspection (AOI)",
      inspectionIntro: "TechForce offers engineering simulation services for AOI systems. If alignment marks shift in the image or part of the inspection surface falls out of focus, we can model your setup to assess the effects of heating, part warpage and frame deflection.",
      inspectionCaption: "Concept rendering · Inspection optics and wafer stage",
      placerNav: "Die bonder",
      bonderZoom: "Enlarge machine view",
      bonderLayout: "Machine components",
      bonderVision: "Die and indium placement",
      bonderVisionText: "Separate optics locate the die and the indium preform. The die camera sits on the main gantry and the indium alignment unit sits on the base.",
      bonderStage: "Pickup and workholding",
      bonderStageText: "The nozzle picks up and places the die. A vacuum plate on the stage holds the workpiece in position during alignment and placement.",
      bonderMeasure: "Inspection and measurement",
      bonderMeasureText: "Post-placement images can reveal a shift in die position. Height and force sensors support separate checks of working height and contact force.",
      placerNote: "Checking placement accuracy",
      frameCase: "Frame bending simulation (generic example)",
      placerTitle: "Die bonder",
      placerIntro: "The TechForce die bonder uses two gantries. A pickup nozzle and alignment camera on the main gantry position the die. An optical module on the second gantry checks its position after placement.",
      placerCaption: "Equipment concept rendering based on a CAD preview. AI-generated finishes, internal layout and screen graphics are illustrative.",
      diamondNav: "Microchannels & diamond bonding",
      diamondNote: "Cooling research",
      flowLink: "Compare flow paths",
      bondCase: "Silicon–glass warpage study",
      diamondTitle: "Microchannels & diamond bonding",
      diamondIntro: "In this design, a lid seals parallel microchannels cut into the diamond plate. Heat from the die bonded to the underside travels through the diamond to the channel walls, where the coolant carries it away. The design must account for thermal resistance at the bond, channel pressure loss and warpage after cooldown.",
      diamondCaption: "Exploded concept view · From top to bottom, a lid, a diamond plate with etched microchannels and a die.",
      physicalNav: "Simulation",
      physicalNote: "Thermal modeling",
      physicsCases: "Simulation cases",
      physicalTitle: "Engineering simulation",
      physicalIntro: "Could a model predict hot spots in a new design? We propose training a surrogate on simulations that vary geometry, power and flow. We would check energy balance and test predictions against held-out conditions and measured temperatures. The public studies provide physics-based baselines.",
      physicalCaption: "Concept rendering · Surface temperatures in a fan-cooled enclosure",
      allTopics: "All topics", inspectionShort: "AOI", placerShort: "Die bonder",
      diamondShort: "Bonding", physicalShort: "Simulation",
      aoiAlt: "Inspection lens and ring illumination above a wafer stage",
      title:"TechForce | Advanced Manufacturing", skip:"Skip to content", researchNav:"Choose a research area", casesHeading:"Open-source simulation studies",
      casesDeck:"Four engineering models span channel pressure loss, package temperatures, post-bond warpage and frame bending. Each figure includes the model conditions, an open-source reference and a downloadable Python calculation.", studiesNav:"Simulation studies", studiesLink:"Explore thermal deformation, warpage and design optimization", labNav:"Flow design lab",
      heroIntro:"Explore die inspection and bonding, diamond cooling and physical modeling.", explore:"Explore research", heroCaption:"Exploded view · concept rendering",
      labDeck:"How many ways can coolant cross a cold plate? Switch layouts and follow the flow through three candidate designs.",
      schematic:"Cold plate flow paths", aboutTitle:"About TechForce", aboutBody:"TechForce studies optical inspection, die bonding and heat transfer across bonded interfaces. We model machine motion and material layers, then plan tests using images, temperatures and displacement measurements.",
      figureNote:"Concept renderings illustrate equipment and component geometry. The engineering case figures use the model conditions specified for each calculation.", top:"Back to top",
      navLabel:"Main navigation", close:"Close research note", modes:"Choose a channel layout", question:"Design question", approach:"Research approach", verify:"How to test it",
      thermalAlt:"A cutaway of parallel microchannels in a diamond plate beneath a transparent lid.", simulationAlt:"Conceptual surface temperature distribution inside a fan-cooled electronics enclosure", automationAlt: "Concept view of the TechForce die bonder, showing the front console and enclosed work area."
    }
  };

  const modes = [
    {id:"parallel", name:{zh:"平行流道",en:"Parallel channels"}, code:"Parallel", detail:{zh:"入口集流管把冷卻液分送到多條直通道，再於另一側匯流。各支路能否分到足夠流量，是設計時要檢查的問題。",en:"An inlet manifold distributes coolant across straight passages before an outlet collects it. The design question is how evenly the flow splits between them."}},
    {id:"serpentine",name:{zh:"蛇形流道",en:"Serpentine channel"}, code:"Serpentine", detail:{zh:"冷卻液沿單一路線來回折返，依序通過冷板不同區域。路徑長度與彎道會影響泵浦需要克服的壓降。",en:"A single passage folds back across the plate. Its length and turns affect the pressure drop that the pump must overcome."}},
    {id:"branching",name:{zh:"分歧流道",en:"Branching network"}, code:"Branching", detail:{zh:"主流道逐級分岔，將冷卻液送到不同區域後再匯合。分岔角度與各分支寬度，都會改變流量分配。",en:"The main passage splits into smaller branches and rejoins downstream. Branch angles and widths influence how the available flow is shared."}}
  ];

  const find = (selector) => document.querySelector(selector);
  const dialog = find("#topic-dialog");
  const area = find(".area");
  const simulation = find("#engineering-cases");
  let language = "zh";
  try { if (localStorage.getItem("techforce-language") === "en") language = "en"; } catch {}
  let selectedMode = modes[0];
  const t = (key) => phrases[language][key];

  document.querySelectorAll("[data-topic]").forEach(button => {
    const topic = window.techTopics.find(item => item.id === button.dataset.topic);
    button.addEventListener("click", () => showTopic(topic));
  });

  function showTopic(topic) {
    find("#detail-image").src = topic.image || "assets/" + topic.id + ".webp";
    find("#detail-image").alt = t(topic.id + "Alt");
    find("#detail-category").textContent = topic.category[language];
    find("#detail-title").textContent = topic.title[language];
    find("#detail-intro").textContent = topic.intro[language];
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
    document.querySelectorAll("[data-copy]").forEach(el => {el.textContent = t(el.dataset.copy);});
    document.querySelectorAll("[data-lang]").forEach(el => {
      el.setAttribute("aria-pressed", String(el.dataset.lang === language));
    });
    find("#nav").setAttribute("aria-label", t("navLabel"));
    document.title = area ? area.querySelector("h1").textContent + " | TechForce" : t("title");
    find('meta[name="description"]').content = area ? area.querySelector(".area-intro").textContent : t("heroIntro");
    if (dialog) find(".close").setAttribute("aria-label", t("close"));
    if (simulation) {
      drawModeChoices();
      window.updateSimulationStudies(language);
      window.updateEngineeringCases(language);
    }
  }

  document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
    language = button.dataset.lang;
    try {localStorage.setItem("techforce-language", language);} catch {}
    updateLanguage();
  }));
  find(".study-entry")?.addEventListener("click", () => {
    dialog.close();
    find('.study-tabs [aria-selected="true"]').focus({preventScroll:true});
  });
  find(".close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  window.addEventListener("pageshow", event => {
    // A restored scroll position can precede font layout and hide a linked
    // simulation heading or tab behind the sticky header on narrow screens.
    if (simulation && /^#(case-|tab-)/.test(location.hash)) {
      document.fonts.ready.then(() => requestAnimationFrame(() => {
        const target = document.getElementById(location.hash.slice(1));
        if (!target) return;
        const top = target.getBoundingClientRect().top;
        const headerHeight = find(".header").offsetHeight;
        if (top > -headerHeight && top < headerHeight) {
          target.scrollIntoView({behavior: "instant", block: "start"});
        }
      }));
    }
    if (!event.persisted) return;
    try {
      const saved = localStorage.getItem("techforce-language");
      if (saved && saved !== language) {
        language = saved === "en" ? "en" : "zh";
        updateLanguage();
      }
    } catch {}
  });
  updateLanguage();
})();
