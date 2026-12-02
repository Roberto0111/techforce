window.techTopics = [
  {
    id: "aoi",
    category: { zh: "機器視覺", en: "MACHINE VISION" },
    title: { zh: "晶粒外觀檢測", en: "Die surface inspection" },
    intro: {
      zh: "以晶粒邊緣為例，設計能把崩邊和表面反光分開辨識的光學檢測流程。",
      en: "Use the edge of a die to study how optical inspection can distinguish a chip from a surface reflection."
    },
    question: {
      zh: "哪些缺陷會在正面照明下被反光遮住？改變光源角度後，完整的邊緣又會不會被誤判？",
      en: "Which defects does glare hide under direct lighting? Could a different angle cause an intact edge to be flagged?"
    },
    approach: {
      zh: "規劃在正面與斜向照明下拍攝同一顆晶粒，利用標記對齊影像。比對邊緣輪廓，保留異常區域的座標與原圖，供複判時回查。",
      en: "Capture the same die under direct and oblique light and register the images using fiducials. Compare edge profiles and retain the coordinates and source image of each suspect area for review."
    },
    verify: {
      zh: "用另一批晶粒測試，對判定正常與異常的樣本都做顯微鏡複查。按崩邊尺寸統計漏檢率，並記錄完整晶粒的誤報率與每顆檢測時間。",
      en: "Test a separate batch and review both accepted and flagged samples under a microscope. Report the miss rate by chip size, the false alarm rate for intact dies and the inspection time per die."
    }
  },
  {
    id: "thermal",
    category: { zh: "熱管理", en: "THERMAL ENGINEERING" },
    title: { zh: "微流道散熱", en: "Microchannel Cooling" },
    intro: {
      zh: "剖面示意圖將上蓋畫成透明，方便看清鑽石板上的平行微流道。冷卻液流過這些通道，帶走晶片傳到鑽石板的熱量。",
      en: "The cutaway shows the lid as transparent to reveal the parallel channels in the diamond plate. Coolant flowing through them removes heat conducted from the die into the diamond."
    },
    question: {
      zh: "流道變窄，冷卻液也更難通過。在泵浦能提供的壓力下，怎樣的流道配置能照顧到晶片上最熱的位置？",
      en: "Narrower channels resist flow. With a given pump pressure, which layout can carry enough coolant to the hottest part of a chip?"
    },
    approach: {
      zh: "以相同的晶片尺寸和熱源分布，比較流道排列、進出水位置，以及晶片與鑽石板之間的接合方式，追蹤熱從晶片傳到液體的路徑。",
      en: "Hold chip size and heat load constant while varying channel layout, inlet and outlet positions, and the bond to the diamond plate. Trace how heat travels from the chip into the liquid."
    },
    verify: {
      zh: "在測試片上逐步調整流量，記錄熱點溫度和流道兩端的壓差，再檢查接合與密封處，確認各種設計的取捨。",
      en: "Vary the flow through a test coupon, record the hot-spot temperature and pressure drop, then inspect the bond and seals to compare the designs."
    }
  },
  {
    id: "simulation",
    category: { zh: "熱流模擬", en: "THERMAL-FLUID SIMULATION" },
    title: { zh: "多物理模擬", en: "Multiphysics Simulation" },
    intro: {
      zh: "從發熱元件、散熱鰭片到機箱出風口，追蹤熱如何隨氣流離開機箱。",
      en: "Follow heat from an electronic component through the heat sink fins and into the air leaving the enclosure."
    },
    question: {
      zh: "鰭片排得愈密，散熱面積愈大，但空氣也愈難通過。裝上機箱後，什麼樣的間距能讓足夠的冷空氣流經最熱的元件？",
      en: "Closer fins add surface area but also restrict airflow. Once the heat sink is inside the enclosure, what spacing lets enough cool air reach the hottest component?"
    },
    approach: {
      zh: "在同一個模型中計算固體導熱與機箱內的氣流，逐一調整鰭片間距、風扇位置和進出風口，觀察元件溫度與氣流路徑如何改變。",
      en: "Couple conduction in the solids with airflow through the enclosure. Vary fin spacing, fan position or vent layout one at a time and compare component temperatures and flow paths."
    },
    verify: {
      zh: "驗證時可固定熱源功率與風扇轉速，在樣機上量測元件表面和進出風口溫度，再對照預測的熱點位置與實際風量。",
      en: "A prototype test would hold heating power and fan speed steady. Surface and vent temperatures, together with measured airflow, would show how closely the model predicts hot spots."
    }
  },
  {
    id: "automation",
    image: "assets/automation.webp?v=bonder",
    category: { zh: "固晶機", en: "Die bonder" },
    title: { zh: "放片位置的驗證", en: "Verifying die placement" },
    intro: {
      zh: "可用以下試驗，檢查晶片落在載板上的位置與角度。",
      en: "This proposed test checks where the die lands on the carrier and how it is oriented."
    },
    question: {
      zh: "在相同條件下重複放片，晶片會固定偏向一側，還是每次偏移的方向和距離都不同？",
      en: "Does the die consistently shift to one side, or do the direction and distance vary from one placement to the next?"
    },
    approach: {
      zh: "以載板上的標記為基準，從放片後的影像找出晶片中心與邊緣方向，再與目標位置和角度比較。",
      en: "Use reference marks on the carrier to locate the die center and edge orientation in a post-placement image. Compare both with the intended position and angle."
    },
    verify: {
      zh: "重複放片並記錄水平、垂直與角度偏差。抽樣用獨立顯微鏡複測，比較平均偏移與各次量測的分散程度。",
      en: "Repeat the placement and record deviations along both axes and in rotation. Cross-check a sample under an independent microscope and compare the average offset and spread."
    }
  }
];
