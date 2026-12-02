(() => {
  "use strict";

  const gallery = document.getElementById("simulation-studies");
  const english = {
    aoiShift: "AOI mark shift",
    pixelScale: "Object-space scale (µm/px)",
    scaleNote: "Assume a fixed camera and datum. The mark moves with the free end parallel to the image plane. Divide the extension by the object-space distance per pixel. Replace the illustrative 2 µm/px with your calibrated scale.",
    scaleError: "Enter a value of at least 0.001 µm/px.",
    aoiFocus: "With AOI focus set at the rim, the center of the second disc is 4.52 µm from the focal plane. Compare this with the acceptable defocus in that direction. Clamping can change the shape of the disc.",
    heading: "Simulation and design optimization",
    deck: "Three AI-generated qualitative field plots show how a copper strip expands, a bonded wafer bows, and coolant warms along a microchannel.",
    tabDeformation: "Thermal deformation",
    tabWarpage: "Thermal warpage",
    tabOptimal: "Optimal Modeling Design",
    fullSize: "Open full-size figure",
    deformationAlt: "A meshed copper strip runs from blue at the left datum to red at the free end, illustrating increasing axial displacement.",
    deformationCaption: "Color shows displacement along the length of the strip. With the left end as the datum, each point moves farther as it approaches the right end. The deformation is exaggerated.",
    deformationVisualReference: "Visual reference · COMSOL thermal actuator, Fig. 6",
    deformationTitle: "How far does the end of a heated copper strip move?",
    deformationBody: "Use one end as a datum and let the other expand freely. Under uniform heating, the expansion coefficient, starting length and temperature rise determine the clearance the strip needs.",
    expansion: "Free expansion",
    rise: "Adjust temperature rise",
    deformationModel: "This linear example assumes a 50 mm copper strip and a constant expansion coefficient of 17 ppm/K. The change in length is ΔL = αL₀ΔT.",
    warpageAlt: "A meshed circular laminate changes from blue at its rim to red at its center, where out-of-plane displacement relative to the rim is greatest.",
    warpageCaption: "The rim defines the reference plane. Moving from the blue edge to the red center, displacement toward the silicon side increases. Curvature is exaggerated.",
    warpageVisualReference: "Visual reference · COMSOL layered heating circuit, Fig. 11",
    warpageTitle: "How flat is a bonded sample after cooldown?",
    warpageBody: "Silicon and glass contract by different amounts as they cool. Once bonded, the two layers bow together. Holding geometry and stiffness constant isolates the effect of glass expansion on center-to-edge displacement.",
    bowCaption: "Analytical prediction for a free circular coupon",
    glassCte: "Glass expansion coefficient",
    centerBow: "Center bow",
    warpageModel: "A 20 mm diameter coupon has 400 µm of silicon perfectly bonded to 300 µm of glass. It cools uniformly from a stress-free 105 °C to 25 °C. All three assumed coefficients produce center bow toward the silicon.",
    warpageReference: "Further reading on thermal stress in bonded layers",
    optimalAlt: "Three channel pitches from coarse to fine. Each has a blue inlet at the top and a red outlet at the bottom, with solid walls in gray.",
    optimalCaption: "Left to right, the channel pitch gets finer. Gray marks solid walls. Color illustrates coolant warming from inlet (blue) to outlet (red). All three use the same qualitative scale. Comparing temperatures and pressure losses requires a solution for each design.",
    optimalVisualReference: "Visual reference · COMSOL microchannel heat sink, Fig. 4",
    optimalTitle: "When is a denser channel layout worth the extra pumping pressure?",
    optimalBody: "Keep heating power, inlet temperature and coolant flow rate fixed, then vary the channel pitch. Comparing peak chip temperature and pressure drop for each plate reveals the pumping cost of better cooling.",
    designVariable: "Design variables",
    variableText: "Channel pitch and the resulting wall thickness",
    screen: "Feasibility limits",
    screenText: "Minimum machinable wall thickness and available pump pressure",
    decision: "Prototype selection",
    decisionText: "Keep feasible designs that offer a distinct temperature or pressure advantage, then measure both quantities on test coupons."
  };

  const textItems = [...gallery.querySelectorAll("[data-study-copy]")].map(element => ({
    element, chinese: element.textContent, key: element.dataset.studyCopy
  }));
  const imageItems = [...gallery.querySelectorAll("[data-study-alt]")].map(element => ({
    element, chinese: element.alt, key: element.dataset.studyAlt
  }));

  const tabs = [...gallery.querySelectorAll('[role="tab"]')];
  const linkedTab = () => tabs.find(tab => "#" + tab.id === location.hash);

  function activate(tab) {
    if (linkedTab() && location.hash !== "#" + tab.id) {
      history.replaceState(history.state, "", "#" + tab.id);
    }
    tabs.forEach(item => {
      const selected = item === tab;
      item.tabIndex = selected ? 0 : -1;
      item.setAttribute("aria-selected", String(selected));
      document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
    });
  }
  function selectLinkedTab() {
    const tab = linkedTab();
    if (tab) activate(tab);
  }
  selectLinkedTab();
  window.addEventListener("hashchange", selectLinkedTab);

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      const destinations = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      const destination = destinations[event.key];
      if (destination === undefined) return;
      event.preventDefault();
      activate(tabs[destination]);
      tabs[destination].focus();
    });
  });

  const rise = document.getElementById("temperature-rise");
  const expansion = document.getElementById("expansion-value");
  const temperature = document.getElementById("temperature-value");
  const pixelScale = document.getElementById("pixel-scale");
  const shift = document.getElementById("aoi-pixel-shift");
  const scaleError = document.getElementById("scale-error");
  const initialLengthMm = 50;
  const expansionPerKelvin = 17e-6;
  function updateExpansion() {
    const deltaT = rise.valueAsNumber;
    const micrometers = initialLengthMm * expansionPerKelvin * deltaT * 1000;
    expansion.value = Number(micrometers.toFixed(2)) + " µm";
    temperature.value = deltaT + " K";
    rise.setAttribute("aria-valuetext", temperature.value);
    const valid = pixelScale.validity.valid;
    scaleError.hidden = valid;
    pixelScale.setAttribute("aria-invalid", String(!valid));
    pixelScale.setAttribute("aria-describedby", valid ? "scale-note" : "scale-error");
    shift.value = valid ? Number((micrometers / pixelScale.valueAsNumber).toFixed(3)) + " px" : "—";
  }
  rise.addEventListener("input", updateExpansion);
  pixelScale.addEventListener("input", updateExpansion);
  window.addEventListener("pageshow", updateExpansion);
  updateExpansion();

  window.updateSimulationStudies = language => {
    textItems.forEach(({element, chinese, key}) => {element.textContent = language === "en" ? english[key] : chinese;});
    imageItems.forEach(({element, chinese, key}) => {element.alt = language === "en" ? english[key] : chinese;});
  };
})();
