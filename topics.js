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
    category: { zh: "接合設備", en: "PRECISION BONDING" },
    title: { zh: "精密自動化", en: "Precision Automation" },
    intro: {
      zh: "以精密接合設備為例，探索兩片材料從光學對位到接觸施壓的過程。",
      en: "Explore how a precision bonding station might align two parts optically, bring them into contact and apply a controlled load."
    },
    question: {
      zh: "兩片試片在鏡頭下對準後，接合頭下壓時還能保持對位嗎？如何在接觸瞬間辨認位置偏移或施力過大？",
      en: "Two samples line up under the camera. Will they stay aligned when the bonding head descends, and how could the station detect a shift or excessive force at contact?"
    },
    approach: {
      zh: "概念設備先用相機比對試片上的對位標記，再以位置控制讓接合頭接近工件。接觸後讀取荷重元訊號，調整下壓力並同步記錄位移。",
      en: "The concept uses a camera to compare alignment marks and position control to guide the bonding head toward the sample. After contact, a load cell would guide force adjustments while the station records travel."
    },
    verify: {
      zh: "可用同一組試片條件反覆接合，比較施壓前後的標記偏移、力與位移曲線，再檢查接合界面，評估動作的重複性與接合品質。",
      en: "Repeat the operation on comparable samples, measure alignment shifts before and after loading, and compare force–travel curves. Inspect the bonded interfaces to assess repeatability and bond quality."
    }
  }
];
