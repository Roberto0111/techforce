window.engineeringCases = [
  {
    id: "microchannel",
    tool: "FEniCSx",
    sourceUrl: "https://jsdokken.com/dolfinx-tutorial/stable/chapter2/ns_code1.html#visualization-of-vectors",
    sourceLabel: {zh: "壓力驅動流道的速度場", en: "Pressure-driven channel flow"},
    title: {zh: "微流道優化｜壓降與濕壁面積", en: "Microchannel optimization"},
    summary: {
      zh: "在 8 kPa 的直管壓降上限下，10 條流道是三個候選中接觸水面積最大的可行配置。壓降為 5.93 kPa，濕壁面積為 160 mm²。增加至 15 條時，壓降升至 19.44 kPa。",
      en: "Of the three layouts, 10 channels offer the most wetted area within the 8 kPa pressure budget. The straight passages provide 160 mm² at 5.93 kPa. With 15 channels, pressure loss rises to 19.44 kPa."
    },
    conditions: {
      zh: "固定陣列寬 3 mm、流道深 200 µm、長 20 mm，總水流量為 10 mL/min。用 SciPy 有限差分求解充分發展的矩形管層流；6、10、15 條流道對應的單道寬度為 400、200、100 µm。三圖共用軸向速度色標。",
      en: "The array is 3 mm wide. Passages are 200 µm deep and 20 mm long, sharing 10 mL/min of water equally. A SciPy finite-difference solution gives the fully developed velocity field for widths of 400, 200 and 100 µm. All three plots share a velocity scale."
    },
    scope: {
      zh: "以矩形管解析解核對，三組壓降誤差均小於 0.03%。選型只比較直管壓降與濕壁面積。整塊冷板的溫度、入口損失與集流器分流仍需另行分析。",
      en: "All three pressure losses agree with the rectangular-duct series solution within 0.03%. The objective is wetted area under a straight-passage pressure budget. Plate temperature, entrance losses and manifold distribution require separate analysis."
    },
    alt: {
      zh: "三種流道截面速度場共用 m/s 色標。6、10、15 條配置的直管壓降依序為 3.04、5.93、19.44 kPa。",
      en: "Three channel cross-sections on one axial-speed scale. Straight-passage losses for 6, 10 and 15 channels are 3.04, 5.93 and 19.44 kPa."
    }
  },
  {
    id: "packaging",
    scriptFile: "package_thermal.py",
    tool: "HotSpot",
    sourceUrl: "https://github.com/uvahotspot/HotSpot/wiki/Example-Simulations#example-2",
    sourceLabel: {zh: "官方晶片網格熱模型 Example 2", en: "Example 2 grid thermal model"},
    title: {zh: "半導體封裝｜導熱介面層厚度", en: "Semiconductor package thermal analysis"},
    summary: {
      zh: "晶片平均功耗維持在 40.21 W。導熱介面層（TIM）厚度為 20、50、100 µm 時，HotSpot 預測的矽晶片最高溫依序為 72.4、85.2、101.6 °C。",
      en: "With the same 40.21 W mean power input, peak silicon temperature reaches 72.4, 85.2 and 101.6 °C for thermal interface material (TIM) thicknesses of 20, 50 and 100 µm."
    },
    conditions: {
      zh: "實際執行 HotSpot 官方 Example 2 的穩態網格熱模型。沿用 16 × 16 mm 晶片配置、相同功耗分布、鋁均熱片與散熱器。環境 45 °C、TIM 導熱係數 4 W/(m·K)，只改變 TIM 厚度。圖中三個 64 × 64 溫度場共用 °C 色標。",
      en: "HotSpot’s Example 2 steady-state grid solver uses the same 16 × 16 mm die layout, power trace, aluminum spreader and sink in each run. Ambient is 45 °C and TIM conductivity is 4 W/(m·K). Only TIM thickness changes. The 64 × 64 die maps share one temperature scale."
    },
    scope: {
      zh: "採用晶片經 TIM 到散熱器的主要熱路，未啟用往封裝基板的次要熱路。50 µm 案例加密至 128 × 128 網格，峰值升高 0.19 °C。用於比較本算例的厚度效應；實際封裝還需量測材料、功耗與散熱邊界。",
      en: "The active heat path runs from silicon through the TIM to the sink. The secondary substrate path is disabled. At 50 µm, refining to 128 × 128 raises the peak by 0.19 °C. Product predictions require measured material, power and cooling inputs."
    },
    alt: {
      zh: "三張疊加晶片平面配置的溫度圖，從 20 到 100 µm 的介面層，晶片上緣熱點升溫。",
      en: "Three silicon temperature maps with floorplan outlines show the hot spot at the upper edge warming as TIM thickness increases."
    }
  },
  {
    id: "bonding",
    tool: "FEniCS-Shells",
    sourceUrl: "https://fenics-shells.readthedocs.io/en/latest/demo/nonlinear-vonkarman-composite/demo_von-karman-composite.py.html",
    sourceLabel: {zh: "自由複合層板的熱致曲率", en: "Thermal curvature of a free laminate"},
    title: {zh: "接合熱翹曲｜矽與玻璃冷卻後的板形", en: "Post-bond thermal warpage"},
    summary: {
      zh: "直徑 20 mm 的矽玻璃接合圓片從 105 °C 冷卻到 25 °C。三種玻璃膨脹係數對應 1.51、4.52、8.28 µm 的中心翹曲；只有第一種符合本例設定的 3 µm 上限。",
      en: "A 20 mm silicon–glass coupon cools from 105 to 25 °C. The three glass expansion coefficients yield center bow of 1.51, 4.52 and 8.28 µm. Only the first meets this example’s 3 µm limit."
    },
    conditions: {
      zh: "400 µm 矽與 300 µm 玻璃完全接合，圓片自由、無夾持，105 °C 為無應力狀態。以 NumPy 解雙層板的力與彎矩平衡。矽的膨脹係數為 2.9 ppm/K，三種假設玻璃為 3.1、3.5、4.0 ppm/K。位移以邊緣為零，朝矽側為正。",
      en: "A free coupon has 400 µm silicon perfectly bonded to 300 µm glass, stress-free at 105 °C. NumPy solves force and moment equilibrium. Silicon CTE is 2.9 ppm/K and the glass candidates are 3.1, 3.5 and 4.0 ppm/K. Positive bow is toward silicon from the rim plane."
    },
    scope: {
      zh: "採小斜率、均勻降溫的線性層板模型。色圖與曲線顯示同一模型的實算位移。膠層固化收縮、界面脫層和原始殘留應力需另建模型。",
      en: "This small-slope linear laminate model assumes uniform cooldown. The plan view and profiles plot the calculated displacement. Adhesive cure shrinkage, delamination and initial residual stresses require additional models."
    },
    alt: {
      zh: "圓片俯視翹曲分布和三條直徑剖面曲線，色標為 µm，中等膨脹係數下中心翹曲 4.52 µm。",
      en: "Plan-view bow field and three diameter profiles in micrometers. The middle glass candidate bows 4.52 µm at the center."
    }
  },
  {
    id: "bending",
    tool: "CALFEM for Python",
    sourceUrl: "https://calfem-python-manual.readthedocs.io/en/latest/examples.html#exs-beam1",
    sourceLabel: {zh: "簡支梁與集中載荷 exs_beam1", en: "Simply supported beam, exs_beam1"},
    title: {zh: "機台彎曲應力｜接合機橫樑", en: "Bending stress in a bonding-machine crossbeam"},
    summary: {
      zh: "跨度 1 m 的鋼箱形橫樑在中央承受 500 N。跨中頂面承受 −2.55 MPa 壓應力，底面承受 +2.55 MPa 拉應力；中央向下撓 26.56 µm。",
      en: "A 500 N center load bends a 1 m steel box beam. Midspan stress reaches −2.55 MPa in the top wall and +2.55 MPa in the bottom wall. The center moves down 26.56 µm."
    },
    conditions: {
      zh: "用 CALFEM 的 20 個 Euler–Bernoulli 梁元素求解。箱形截面寬 100 mm、高 80 mm、壁厚 6 mm，鋼材彈性模數 200 GPa。採鉸支與滾支兩端簡支，中央彎矩 125 N·m，兩端反力各 250 N。",
      en: "CALFEM solves 20 Euler–Bernoulli elements for a 100 mm wide, 80 mm deep box section with 6 mm walls and E = 200 GPa. The pin and roller each react with 250 N. Peak bending moment is 125 N·m at midspan."
    },
    scope: {
      zh: "以簡支梁解析解核對彎矩與撓度。色階為計算應力，圖中撓度放大 800 倍。模型只包含橫樑本體；整機剛性還取決於導軌、接點和支承。",
      en: "The moment and displacement profiles were checked against the closed-form beam solution. Colors show calculated stress and deflection is drawn at 800×. The model covers the beam alone. Guides, joints and supports also contribute to machine compliance."
    },
    alt: {
      zh: "橫樑側壁與中空截面的拉壓應力分布，下方彎矩圖在跨中達到 125 N·m。",
      en: "Signed bending stress on the beam wall and hollow midspan section, with a bending-moment diagram peaking at 125 N·m."
    }
  }
];
