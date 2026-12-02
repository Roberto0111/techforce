(() => {
  "use strict";

  const copy = {
    zh: {
      details: "模型條件、參考與程式",
      conditions: "模型條件",
      scope: "適用範圍",
      reference: "開源參考算例",
      download: "下載 Python 重算程式",
      fullSize: "開啟原尺寸結果圖"
    },
    en: {
      details: "Model, reference and code",
      conditions: "Model conditions",
      scope: "Scope and limitations",
      reference: "Open-source reference case",
      download: "Download Python calculation",
      fullSize: "Open full-size result"
    }
  };

  const template = document.getElementById("engineering-case-template");
  const grid = document.getElementById("engineering-case-grid");
  const cards = window.engineeringCases.map(data => {
    const card = template.content.firstElementChild.cloneNode(true);
    const heading = card.querySelector(".case-title");
    heading.id = "case-" + data.id;
    card.setAttribute("aria-labelledby", heading.id);
    const asset = "cases/" + data.id;
    const figure = card.querySelector(".case-figure");
    figure.href = asset + ".webp";
    figure.querySelector("img").src = figure.href;
    card.querySelector(".case-reference").href = data.sourceUrl;
    card.querySelector(".case-download").href = "cases/" + (data.scriptFile || data.id + ".py");
    if (data.id === "bending") {
      const application = document.createElement("a");
      application.href = "aoi.html#aoi-simulations";
      application.className = "case-application";
      application.dataset.copy = "aoiBack";
      card.append(application);
    }
    grid.append(card);
    return {data, card};
  });

  window.updateEngineeringCases = language => {
    const labels = copy[language];
    for (const {data, card} of cards) {
      card.querySelector(".case-title").textContent = data.title[language];
      card.querySelector(".case-result").textContent = data.summary[language];
      const figure = card.querySelector(".case-figure");
      figure.setAttribute("aria-label", labels.fullSize + " · " + data.title[language]);
      figure.querySelector("img").alt = data.alt[language];
      card.querySelector("summary").textContent = labels.details;
      card.querySelector(".conditions-label").textContent = labels.conditions;
      card.querySelector(".case-conditions").textContent = data.conditions[language];
      card.querySelector(".scope-label").textContent = labels.scope;
      card.querySelector(".case-scope").textContent = data.scope[language];
      card.querySelector(".reference-label").textContent = labels.reference;
      card.querySelector(".case-reference").textContent = data.tool + " · " + (data.sourceLabel[language] ?? data.sourceLabel);
      card.querySelector(".case-download").textContent = labels.download;
    }
  };
})();
