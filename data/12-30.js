window.LESSONS = window.LESSONS || {};

// 12/30 (三) 生物 第 1～5 單元（2,000+ 字超詳細示範版・含 15 張圖解與卡通插圖）
window.LESSONS["12-30"] = {
  date: "12/30 (三)",
  subj: "生物",
  unit: "第 1～5 單元",
  intro: "第一冊（七上）生物全細節深度總複習！完整涵蓋科學方法、生命現象與生物圈、細胞構造與物質進出、組成層次、顯微鏡、養分與酵素、光合與消化、植物運輸與心血管淋巴防禦、神經內分泌與植物感應、以及呼吸/血糖/排泄/水分/體溫五大恆定性。會的細節可直接略過，專攻模考易漏掉的小地方！",
  sections: [
    {
      id: "b1",
      badge: "單元 1",
      title: "科學方法、生物圈、細胞構造、物質進出與顯微鏡",
      boxes: [
        {
          title: "1-1 科學方法與生命現象・生物圈",
          lines: [
            "<strong>科學方法步驟</strong>：觀察 → 提出問題 → 參考文獻 → <span class='cloze' onclick='reveal(this)'>提出假說</span> → 設計實驗 → 整理分析結果 → 提出結論。",
            "<strong>實驗設計三大變因</strong>：<span class='cloze' onclick='reveal(this)'>操縱變因</span>（唯一人為改變的條件，只能有 1 個）、控制變因（其餘保持完全相同的條件）、應變變因（隨操縱變因改變而測得的結果）；實驗需同時設立實驗組與對照組。",
            "<strong>四大生命現象</strong>：生長發育、繁殖、感應（向光性/縮手）、<span class='cloze' onclick='reveal(this)'>代謝</span>（包含合成與分解，例如光合作用與呼吸作用；注意：鐘乳石變大、機器人會動皆無生命現象）。",
            "<strong>生物圈範圍</strong>：海平面上下各約 <span class='cloze' onclick='reveal(this)'>10 公里</span>（共約 20 公里），涵蓋大氣層下層、水域全部及地殼表面（高空氧少溫低、深海無光壓力大，生物極少；目前大多數生物仍分布於海平面上下數百公尺內）。",
            "<strong>課本實驗探究舉例</strong>：探究「影響黴菌生長的因素」時，若假設「水分多寡會影響吐司發霉」，則兩片吐司一乾一溼（<span class='cloze' onclick='reveal(this)'>操縱變因</span>＝水分），其餘擺放溫度、光照、吐司大小與密封時間皆必須完全相同（控制變因），最後觀察菌絲覆蓋面積（應變變因）。"
          ]
        },
        {
          title: "1-2 細胞的發現、構造形態與生物組成層次",
          lines: [
            "<strong>細胞學說</strong>：1665 年 <span class='cloze' onclick='reveal(this)'>虎克</span> 觀察軟木栓薄片發現「細胞壁」（死細胞空腔）並命名細胞；十九世紀許萊登與許旺歸納出「細胞學說」：所有生物體皆由細胞構成，細胞是生物體構造與功能的基本單位。",
            "<strong>細胞形態與功能配合</strong>：神經細胞有許多 <span class='cloze' onclick='reveal(this)'>突起</span>（利於傳遞訊息）；紅血球呈 <span class='cloze' onclick='reveal(this)'>雙凹圓盤狀</span>（無細胞核，利於增加表面積攜帶氧氣）；肌肉細胞細長（利於收縮）；植物表皮細胞扁平緊密（無葉綠體，具保護功能）。",
            "<strong>課本細胞觀察與染色細節</strong>：觀察口腔皮膜細胞用 <span class='cloze' onclick='reveal(this)'>亞甲藍液</span>（使細胞核染成深藍色）；觀察洋蔥表皮細胞用 <span class='cloze' onclick='reveal(this)'>碘液</span>（細胞核呈黃褐色，若葉片有澱粉則呈藍黑色）。蓋玻片需以 45 度角緩慢蓋下，避免產生氣泡。",
            "<strong>植物細胞三大特有構造</strong>：<span class='cloze' onclick='reveal(this)'>細胞壁</span>（纖維素構成，支持保護不具選擇性）、大型液胞（儲存水分廢物）、葉綠體（僅綠色細胞有，表皮細胞無，但 <span class='cloze' onclick='reveal(this)'>保衛細胞</span> 有）。",
            "<strong>生物體組成層次</strong>：細胞 → 組織 → 器官 → <span class='cloze' onclick='reveal(this)'>器官系統</span>（植物沒有！）→ 個體；注意：單細胞生物（草履蟲、變形蟲、矽藻）一個細胞即代表個體；一片葉子、一朵花、一顆種子皆屬於植物的「器官」。"
          ]
        },
        {
          title: "1-3 物質進出細胞的方式與滲透作用",
          lines: [
            "<strong>擴散作用</strong>：物質由高濃度往低濃度移動，不需消耗能量，直到內外濃度均等達成動態平衡；氣體（O₂、CO₂）直接通過細胞膜磷脂質雙層。",
            "<strong>滲透作用</strong>：指「水分子」通過半透膜（細胞膜）的擴散現象；課本常考：將紅血球與洋蔥表皮細胞分別滴加「生理食鹽水（等張）」、「清水（低張）」與「濃食鹽水（高張）」觀察體積變化。",
            "<strong>特殊蛋白質通道</strong>：葡萄糖、胺基酸、礦物質等水溶性分子，無法直接穿過脂質層，必須透過細胞膜上的 <span class='cloze' onclick='reveal(this)'>特殊蛋白質通道</span> 才能進出（因此細胞膜具有選擇通透性）。",
            "<strong>高張 vs. 低張溶液細節</strong>：紅血球放清水中會 <span class='cloze' onclick='reveal(this)'>脹破</span>，植物細胞有細胞壁保護只會膨脹不破；放濃食鹽水中兩者皆會萎縮（植物細胞質離壁）。醃製蜜餞或菜葉加鹽會出水，正是細胞內水分向外滲透的結果。"
          ]
        },
        {
          title: "1-4 複式顯微鏡 vs. 解剖顯微鏡操作細節",
          lines: [
            "<strong>放大倍率</strong> ＝ 目鏡倍率 × 物鏡倍率（目鏡越長倍率越 <span class='cloze' onclick='reveal(this)'>小</span>；物鏡越長倍率越 <span class='cloze' onclick='reveal(this)'>大</span>）。若使用 10× 目鏡搭配 40× 物鏡，總放大倍率為 400 倍。",
            "<strong>複式顯微鏡成像</strong>：<span class='cloze' onclick='reveal(this)'>上下顛倒、左右相反</span>（平面旋轉 180°），例如玻片寫著字母「b」，視野中會看到「q」；若水蚤往視野右上方游去，代表實際往左下方游，玻片要往 <span class='cloze' onclick='reveal(this)'>右上方</span> 移才能追回中央。",
            "<strong>低倍換高倍步驟</strong>：先移目標至中央 → 轉旋轉盤換高倍物鏡 → 調大光圈或改用凹面鏡增亮 → 只轉 <span class='cloze' onclick='reveal(this)'>細調節輪</span>（禁轉粗調節輪以免壓破玻片）。",
            "<strong>解剖顯微鏡</strong>：雙眼立體正像（同方向移動），放大倍率較低，適合觀察昆蟲、花朵表面立體構造；使用前需先調整兩目鏡的「眼距」合乎雙眼位置，再轉動「眼焦調整器」使雙眼影像同樣清晰。"
          ]
        }
      ],
      diagrams: [
        {
          title: "複式顯微鏡構造與「上下顛倒左右相反」卡通插圖",
          caption: "記憶口訣：高倍鏡下「視野變暗、細胞變大、細胞數目變少」，且只能轉細調節輪；移動玻片時「往哪裡偏就往哪裡移」。",
          img: "./assets/bio-microscope.jpg"
        },
        {
          title: "動物細胞 vs. 植物細胞立體構造卡通插圖",
          caption: "共同構造：細胞膜、細胞質、細胞核、粒線體（呼吸作用產生能量）。植物特有：細胞壁、大液胞、葉綠體。",
          img: "./assets/bio-cells.jpg"
        },
        {
          title: "紅血球 vs. 植物細胞在清水與濃食鹽水中的變化",
          caption: "清水中水分進入細胞；濃食鹽水中細胞內水分流出（植物細胞壁不變形，但細胞膜會向內萎縮分離）。",
          img: "./assets/bio-osmosis.jpg"
        }
      ],
      tables: [
        {
          title: "複式顯微鏡：低倍鏡 vs. 高倍鏡視野變化對照表",
          headers: ["比較項目", "低倍鏡 (如 100×)", "高倍鏡 (如 400×)"],
          rows: [
            ["物鏡長度", "較短", "較長（離玻片很近）"],
            ["視野亮度", "較亮", "較暗（需調大光圈/凹面鏡）"],
            ["觀察到的細胞大小", "較小", "較大"],
            ["視野內細胞數目", "較多", "較少"],
            ["使用的調節輪", "先粗調節輪，再細調節輪", "只能用細調節輪"]
          ]
        }
      ]
    },
    {
      id: "b2",
      badge: "單元 2",
      title: "養分能量、酵素、光合作用與人體消化系統",
      boxes: [
        {
          title: "2-1 食物中的養分與能量（三大產能 vs. 三大不產能）",
          lines: [
            "<strong>提供能量的養分</strong>：醣類（4 大卡/克，最快能量來源）、蛋白質（4 大卡/克，構成肌肉酵素）、脂質（<span class='cloze' onclick='reveal(this)'>9 大卡/克</span>，熱量最高）。",
            "<strong>不提供能量的養分</strong>：水、礦物質（鈣建骨骼、鐵構成血紅素）、維生素（維生素 A 防夜盲、C 防壞血病、D 助鈣吸收）。",
            "<strong>實驗檢驗口訣</strong>：澱粉遇 <span class='cloze' onclick='reveal(this)'>碘液</span> 變藍黑色（原本黃褐色）；葡萄糖遇 <span class='cloze' onclick='reveal(this)'>本氏液</span> <strong>隔水加熱</strong>由藍變綠→黃→橙→紅（濃度越高越偏紅，蔗糖與澱粉不會變色！）。"
          ]
        },
        {
          title: "2-2 酵素（酶）的成分、特性與活性條件",
          lines: [
            "<strong>主要成分</strong>：<span class='cloze' onclick='reveal(this)'>蛋白質</span>（由細胞核控制製造），具有「專一性」（一種酵素只催化特定一種反應，如同鑰匙配鎖頭）及「可重複使用性」。",
            "<strong>溫度對酵素的影響</strong>：低溫時酵素活性暫時降低（未破壞，回溫可恢復）；高溫（如煮沸）會使蛋白質變性，酵素 <span class='cloze' onclick='reveal(this)'>永久失去活性</span>。",
            "<strong>酸鹼度 (pH) 偏好</strong>：口腔唾液澱粉酶偏 <span class='cloze' onclick='reveal(this)'>中性</span>、胃蛋白酶需在 <span class='cloze' onclick='reveal(this)'>強酸性</span>（胃酸）環境、小腸內胰液與腸液酵素偏弱鹼性。"
          ]
        },
        {
          title: "2-3 植物光合作用（光反應 vs. 碳反應細節）",
          lines: [
            "<strong>總反應式</strong>：水 ＋ 二氧化碳 —(光能、葉綠體)→ 葡萄糖 ＋ 氧氣 ＋ 水。",
            "<strong>光反應</strong>（葉綠體內葉綠素進行）：吸收太陽能將 <span class='cloze' onclick='reveal(this)'>水</span> 分解，釋出 <span class='cloze' onclick='reveal(this)'>氧氣</span>（由氣孔排出），並產生能量供給碳反應。",
            "<strong>碳反應</strong>（不需直接照光，但需光反應產物）：利用能量將 <span class='cloze' onclick='reveal(this)'>二氧化碳</span> 合成 <span class='cloze' onclick='reveal(this)'>葡萄糖</span>（部分轉成澱粉暫存葉片，或轉成蔗糖由韌皮部運走）。",
            "<strong>葉片實驗細節</strong>：鋁箔包覆對照組 → 沸水煮軟（破壞角質層與細胞膜）→ <strong>隔水加熱酒精</strong>（溶出葉綠素，防酒精起火）→ 熱水漂洗 → 滴加碘液（未遮光處變藍黑色）。"
          ]
        },
        {
          title: "2-4 人類消化系統（消化道 vs. 消化腺細節）",
          lines: [
            "<strong>消化道順序</strong>：口腔 → 咽 → 食道 → 胃 → <span class='cloze' onclick='reveal(this)'>小腸</span>（主要消化與吸收場所）→ <span class='cloze' onclick='reveal(this)'>大腸</span>（吸收剩餘水分與礦物質，無消化酵素）→ 肛門。",
            "<strong>三大消化陷阱</strong>：① <span class='cloze' onclick='reveal(this)'>肝臟</span> 分泌的膽汁（儲於膽囊）<strong>完全不含酵素</strong>，只負責把大油滴乳化成小油滴（物理消化）；② 胰液與膽汁皆注入小腸前段（十二指腸）；③ 小腸內壁有環狀皺褶與 <span class='cloze' onclick='reveal(this)'>絨毛</span>，大幅增加吸收表面積。",
            "<strong>吸收路徑細節</strong>：水溶性養分（葡萄糖、胺基酸）進入絨毛內 <span class='cloze' onclick='reveal(this)'>微血管</span>；脂溶性養分（脂肪酸、甘油）進入 <span class='cloze' onclick='reveal(this)'>乳糜管（淋巴管）</span>。"
          ]
        }
      ],
      diagrams: [
        {
          title: "酵素專一性（鎖鑰理論）與溫度活性曲線卡通插圖",
          caption: "注意高溫煮沸後酵素結構被破壞，降溫後活性也回不來；低溫冷凍只是活性暫時變慢，解凍後仍可作用。",
          img: "./assets/bio-enzyme.jpg"
        },
        {
          title: "植物葉片橫切面與光合作用（光/碳反應）卡通插圖",
          caption: "保衛細胞兩兩成對圍成氣孔，是表皮細胞中唯一「具有葉綠體」能行光合作用的細胞！",
          img: "./assets/bio-photosynth.jpg"
        },
        {
          title: "人體消化系統與小腸絨毛放大卡通插圖",
          caption: "澱粉→口腔開始消化；蛋白質→胃開始消化；脂質→直到小腸才開始乳化與分解。",
          img: "./assets/bio-digestion.jpg"
        }
      ],
      tables: [
        {
          title: "三大養分消化部位、酵素與最終產物大表",
          headers: ["養分種類", "開始消化部位", "參與的消化液", "最終分解產物（可吸收）"],
          rows: [
            ["澱粉（醣類）", "口腔（唾液）", "唾液、胰液、腸液", "葡萄糖"],
            ["蛋白質", "胃（胃液）", "胃液、胰液、腸液", "胺基酸"],
            ["脂質", "小腸（無胃/口消化）", "膽汁（先乳化，無酵素）＋ 胰液", "脂肪酸 ＋ 甘油"]
          ]
        }
      ]
    },
    {
      id: "b3",
      badge: "單元 3",
      title: "植物運輸、人體心血管循環與淋巴防禦系統",
      boxes: [
        {
          title: "3-1 植物體內的運輸（木質部 vs. 韌皮部）",
          lines: [
            "<strong>維管束排列</strong>：雙子葉木本/草本莖為 <span class='cloze' onclick='reveal(this)'>環狀排列</span>（內側木質部、中間形成層、外側韌皮部）；單子葉植物（玉米、水稻）無形成層，維管束為 <span class='cloze' onclick='reveal(this)'>散生排列</span>。",
            "<strong>年輪形成</strong>：木質部細胞受季節影響，春夏生長快細胞大顏色淺（早材），秋冬生長慢細胞小顏色深（晚材）；樹皮剝除環狀（含韌皮部）會導致根部無法獲得養分而死亡。",
            "<strong>水分上升三大動力</strong>：<span class='cloze' onclick='reveal(this)'>蒸散作用</span>（最主要拉力，由氣孔散失水蒸氣）、毛細現象、根壓。"
          ]
        },
        {
          title: "3-2 人體心血管系統與體肺循環細節",
          lines: [
            "<strong>心臟四腔室與瓣膜</strong>：左心室肌肉壁最厚（要將血液打向全身）；心房與心室間、心室與動脈間皆有 <span class='cloze' onclick='reveal(this)'>瓣膜</span> 防止血液逆流。",
            "<strong>血管與血壓</strong>：動脈（離開心臟、管壁最厚彈性佳、無瓣膜）→ 微血管（單層細胞、物質交換、血流最慢）→ 靜脈（流回心臟、管壁薄、有 <span class='cloze' onclick='reveal(this)'>瓣膜</span> 抗逆流）。",
            "<strong>體循環 vs. 肺循環</strong>：肺循環為「右心室 → <span class='cloze' onclick='reveal(this)'>肺動脈（缺氧血）</span> → 肺部微血管（換氣變充氧） → 肺靜脈（充氧血） → 左心房」；體循環為「左心室 → 主動脈 → 全身組織微血管 → 上下大靜脈 → 右心房」。",
            "<strong>小魚尾鰭觀察</strong>：用濕棉花包住魚鰓維持呼吸，在複式顯微鏡下看血流方向，由「小動脈（分支出去）→ 微血管（紅血球單行道排隊）→ 小靜脈（匯集起來）」判斷！"
          ]
        },
        {
          title: "3-3 淋巴系統與人體三道防禦作用",
          lines: [
            "<strong>血漿 → 組織液 → 淋巴</strong>：部分血漿自微血管滲出形成組織液，進入盲管狀的淋巴管後稱為 <span class='cloze' onclick='reveal(this)'>淋巴</span>，最後經靜脈送回血液循環。",
            "<strong>淋巴結</strong>：內部有許多白血球聚集，能過濾病原體，發炎感染時會腫大。",
            "<strong>三道防線</strong>：第一道（皮膚、黏膜、胃酸阻隔，非專一性）→ 第二道（白血球吞噬病原體與 <span class='cloze' onclick='reveal(this)'>發炎反應</span> 紅腫熱痛，非專一性）→ 第三道（專一性免疫：白血球產生 <span class='cloze' onclick='reveal(this)'>抗體</span> 消滅特定病原體，並產生記憶性，施打疫苗即是利用此原理）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "植物莖部維管束與蒸散作用拉力卡通插圖",
          caption: "木質部由下往上單向運輸水分與礦物質（動力主要為蒸散作用）；韌皮部則可雙向運輸光合作用養分。",
          img: "./assets/bio-xylem.jpg"
        },
        {
          title: "雙子葉 vs. 單子葉植物莖部維管束排列插圖",
          caption: "必考圖題：木質部永遠在內側（靠近中心），韌皮部永遠在外側（靠近表皮）；只有雙子葉中間有形成層能逐年加粗。",
          img: "./assets/bio-vascular.jpg"
        },
        {
          title: "人體心臟四腔室與體／肺循環方向卡通插圖",
          caption: "血量與氧氣陷阱：左心房、左心室、主動脈、肺靜脈流的是「充氧血」；右心房、右心室、上下大靜脈、肺動脈流的是「缺氧血」。",
          img: "./assets/bio-heart.jpg"
        },
        {
          title: "三種血管（動脈/微血管/靜脈）與三種血球卡通插圖",
          caption: "血球比較：紅血球數量最多（無核，攜氧）、白血球體積最大（有核，可變形穿出微血管吞噬病菌）、血小板最小（無核，助血液凝固）。",
          img: "./assets/bio-vessels.jpg"
        },
        {
          title: "人體免疫防禦三道防線卡通插圖",
          caption: "第一、二道防線對所有病原體都有效（非專一性）；第三道抗體只針對特定病原體（專一性），且有記憶功能。",
          img: "./assets/bio-immunity.jpg"
        }
      ],
      tables: [
        {
          title: "人體三種血球特徵與功能對照表",
          headers: ["血球名稱", "有無細胞核", "大小與數量", "主要功能"],
          rows: [
            ["紅血球", "❌ 成熟後無核", "數量最多、雙凹圓盤狀", "含血紅素（鐵），負責運輸氧氣"],
            ["白血球", "✅ 有細胞核", "體積最大、數量最少", "吞噬病原體、產生抗體防禦疾病"],
            ["血小板", "❌ 無核（細胞碎片）", "體積最小", "破裂釋出物質促進血液凝固止血"]
          ]
        }
      ]
    },
    {
      id: "b4",
      badge: "單元 4",
      title: "神經系統、內分泌系統與植物的感應",
      boxes: [
        {
          title: "4-1 受器、動器與神經系統（中樞 vs. 周圍）",
          lines: [
            "<strong>訊息傳遞方向</strong>：刺激 → 受器（眼耳鼻舌皮） → <span class='cloze' onclick='reveal(this)'>感覺神經元</span> → 中樞神經（腦/脊髓） → <span class='cloze' onclick='reveal(this)'>運動神經元</span> → 動器（肌肉或腺體）。",
            "<strong>腦部三大分區</strong>：① <span class='cloze' onclick='reveal(this)'>大腦</span>（主管意識、思考、記憶、語言與感覺產生）；② <span class='cloze' onclick='reveal(this)'>小腦</span>（協調全身肌肉活動與維持身體平衡）；③ <span class='cloze' onclick='reveal(this)'>腦幹</span>（控制呼吸、心跳、體溫、吞嚥、咳嗽、眨眼反射，稱「生命中樞」）。",
            "<strong>意識行為 vs. 反射動作</strong>：接尺反應（看尺落下→接住）須經過大腦判斷，屬於 <span class='cloze' onclick='reveal(this)'>意識行為</span>；手碰到燙熱茶壺立刻縮回由 <span class='cloze' onclick='reveal(this)'>脊髓</span> 直接命令動器（先縮手後大腦才感覺痛，保護身體免於嚴重傷害）。",
            "<strong>感覺疲勞</strong>：「入芝蘭之室，久而不聞其香」與「兩手分別泡冷熱水再放溫水感覺不同」皆為皮膚／嗅覺受器產生 <span class='cloze' onclick='reveal(this)'>感覺疲勞</span> 或對比錯覺。"
          ]
        },
        {
          title: "4-2 人體六大內分泌腺體（無管腺，靠血液運輸）",
          lines: [
            "<strong>① 腦垂腺</strong>（內分泌總指揮）：分泌生長激素（過多變巨人症、過少變侏儒症）及多種促進其他腺體分泌的激素。",
            "<strong>② 甲狀腺</strong>：分泌甲狀腺素促進細胞 <span class='cloze' onclick='reveal(this)'>代謝速率</span>（幼年過少會發展成「呆小症」影響智力；成年過多則消瘦、焦躁、眼球突出）。",
            "<strong>③ 副甲狀腺</strong>：調節血液中 <span class='cloze' onclick='reveal(this)'>鈣</span> 濃度（過少會抽搐）。",
            "<strong>④ 腎上腺</strong>：緊急緊張時分泌腎上腺素，使心跳加快、血壓上升、肌肉血管擴張、肝糖分解使 <span class='cloze' onclick='reveal(this)'>血糖上升</span>。",
            "<strong>⑤ 胰島</strong>：分泌胰島素（降血糖）與升糖素（升血糖）；⑥ <strong>性腺</strong>（卵巢/睪丸）：分泌性激素促進第二性徵。"
          ]
        },
        {
          title: "4-3 植物的感應（向性 vs. 傾性／膨壓變化）",
          lines: [
            "<strong>向性（與生長素分布不均有關，速度較慢、不可逆）</strong>：莖具有 <span class='cloze' onclick='reveal(this)'>正向光性</span>（背光側生長素較多、細胞伸長較快）與負向地性；根具有 <span class='cloze' onclick='reveal(this)'>正向地性</span> 與負向光性；葡萄捲鬚接觸竹竿繞上去為「向觸性」。",
            "<strong>傾性／膨壓變化（與生長無關，速度較快、可恢復）</strong>：含羞草小葉受觸碰閉合（<span class='cloze' onclick='reveal(this)'>觸發運動</span>）、酢漿草夜晚葉片下垂（睡眠運動）、捕蠅草捕蟲、氣孔開閉皆由細胞 <span class='cloze' onclick='reveal(this)'>膨壓</span> 改變引起。"
          ]
        }
      ],
      diagrams: [
        {
          title: "人體中樞神經（大腦/小腦/腦幹/脊髓）與縮手反射路徑卡通插圖",
          caption: "必考路徑：手燙傷縮回＝「受器→感覺神經→脊髓→運動神經→肌肉」；感覺到痛＝訊息再由脊髓上傳至「大腦」。",
          img: "./assets/bio-nervous.jpg"
        },
        {
          title: "植物向光性（生長素） vs. 含羞草觸發運動（膨壓）卡通插圖",
          caption: "向光性是因為「照不到光的那一側生長素多、長得快」，所以才往有光那側彎；傾性則與水流進出改變膨壓有關。",
          img: "./assets/bio-tropism.jpg"
        }
      ],
      tables: [
        {
          title: "神經系統 vs. 內分泌系統差異對照表",
          headers: ["比較項目", "神經系統", "內分泌系統"],
          rows: [
            ["傳遞媒介", "神經細胞（神經元）電訊號", "血液運輸激素（荷爾蒙）"],
            ["傳遞速度", "極快", "較慢"],
            ["作用範圍", "局部特定部位", "較廣泛（有目標細胞才反應）"],
            ["作用時間", "短暫", "較持久"]
          ]
        }
      ]
    },
    {
      id: "b5",
      badge: "單元 5",
      title: "呼吸氣體、血糖、排泄、水分與體溫五大恆定性",
      boxes: [
        {
          title: "5-1 呼吸運動與呼吸作用細節",
          lines: [
            "<strong>吸氣運動</strong>：肋骨 <span class='cloze' onclick='reveal(this)'>上舉</span>、橫膈 <span class='cloze' onclick='reveal(this)'>收縮下降</span> → 胸腔體積變大、肺內壓力小於大氣壓 → 空氣流入肺部（肺部無肌肉，不能自行脹縮！）。",
            "<strong>呼氣運動</strong>：肋骨下降、橫膈舒張上升 → 胸腔體積變小、壓力變大 → 氣體排出。",
            "<strong>呼吸作用場所與目的</strong>：所有活細胞的 <span class='cloze' onclick='reveal(this)'>粒線體</span> 分解葡萄糖產生能量（並產生 CO₂ 與水）；血液中 <span class='cloze' onclick='reveal(this)'>二氧化碳</span> 濃度升高會刺激腦幹加快呼吸！",
            "<strong>檢驗實驗</strong>：萌芽綠豆進行呼吸作用放熱使溫度上升，且產生 CO₂ 使 <span class='cloze' onclick='reveal(this)'>澄清石灰水</span> 變混濁。"
          ]
        },
        {
          title: "5-2 血糖的恆定（胰島素・升糖素・腎上腺素）",
          lines: [
            "<strong>進食後血糖升高</strong>：胰島分泌 <span class='cloze' onclick='reveal(this)'>胰島素</span> → 促進細胞利用血糖，並將多餘血糖轉為 <span class='cloze' onclick='reveal(this)'>肝糖</span> 儲存在肝臟與肌肉中 → 血糖下降。",
            "<strong>飢餓時血糖降低</strong>：胰島分泌 <span class='cloze' onclick='reveal(this)'>升糖素</span> → 促進肝臟內肝糖分解成葡萄糖釋入血液 → 血糖上升。",
            "<strong>緊急狀況</strong>：腎上腺素亦會使肝糖加速分解成葡萄糖，瞬間提升血糖供應肌肉能量。"
          ]
        },
        {
          title: "5-3 含氮廢物排泄、水分與體溫調節",
          lines: [
            "<strong>代謝廢物來源</strong>：醣類與脂質代謝產生 CO₂＋水；唯有 <span class='cloze' onclick='reveal(this)'>蛋白質</span> 分解才會產生劇毒的「氨」。",
            "<strong>泌尿系統順序</strong>：腎動脈（含最多尿素） → <span class='cloze' onclick='reveal(this)'>腎臟</span>（過濾形成尿液） → 輸尿管 → 膀胱（暫存） → 尿道；注意：排泄是排出代謝廢物（尿液、汗、CO₂），排便（未消化食物殘渣）稱為「<span class='cloze' onclick='reveal(this)'>排遺</span>」而非排泄！",
            "<strong>水分恆定</strong>：植物透過角質層/樹皮防散失，動物透過外骨骼/鱗片/皮膚；人體水分不足時腦垂腺分泌激素促進腎臟再吸收水分，尿量減少。",
            "<strong>體溫恆定（內溫動物：鳥類、哺乳類）</strong>：天冷時血管 <span class='cloze' onclick='reveal(this)'>收縮</span> 減少散熱、肌肉顫抖與食慾增進增加產熱；外溫動物（魚、兩生、爬蟲）靠曬太陽或躲陰涼處調節體溫。"
          ]
        }
      ],
      diagrams: [
        {
          title: "人體吸氣 vs. 呼氣（肋骨・橫膈・胸腔壓力）卡通插圖",
          caption: "記憶口訣：「吸」氣時橫膈「下」降（想像吸東西往下拉）；「呼」氣時橫膈「上」升！",
          img: "./assets/bio-breathing.jpg"
        },
        {
          title: "血糖恆定雙向調節 ＆ 含氮廢物排泄路徑卡通插圖",
          caption: "注意：腎臟只負責「過濾尿素」，把有毒的氨轉成尿素的是「肝臟」！而尿素濃度最高的血管是「腎動脈」（剛進腎臟前）。",
          img: "./assets/bio-homeostasis.jpg"
        }
      ],
      tables: [
        {
          title: "內溫動物（人類）天冷 vs. 天熱體溫調節對照表",
          headers: ["環境溫度", "皮膚微血管", "汗腺與排汗", "肌肉與食慾（產熱）"],
          rows: [
            ["天氣寒冷", "收縮（血流減少，減少散熱）", "不排汗", "肌肉顫抖、食慾增加（增加產熱）"],
            ["天氣炎熱", "擴張（血流增加，加速散熱）", "大量排汗（蒸發吸熱）", "食慾減退、活動減少（減少產熱）"]
          ]
        }
      ]
    }
  ],
  interactives: [
    {
      type: "slider_sim",
      mode: "bio_microscope",
      title: "複式顯微鏡倍率、視野亮度與成像 (b → q) 模擬器",
      tag: "互動模擬",
      sliders: [
        { key: "eye", label: "目鏡倍率", min: 10, max: 15, step: 5, init: 10, unit: "×" },
        { key: "obj", label: "物鏡倍率", min: 4, max: 40, step: 6, init: 10, unit: "×" }
      ]
    },
    {
      type: "slider_sim",
      mode: "bio_osmosis",
      title: "細胞滲透壓實驗室：清水 vs. 生理食鹽水 vs. 濃食鹽水",
      tag: "點擊切換",
      btnKey: "sol",
      buttons: [
        { label: "生理食鹽水 (等張)", val: "iso" },
        { label: "清水 (低張)", val: "hypo" },
        { label: "濃食鹽水 (高張)", val: "hyper" }
      ]
    },
    {
      type: "sorter",
      title: "生物體組成層次由小到大排序（動物體）",
      tag: "階層排序",
      items: [
        "① 細胞（基本構造與功能單位）",
        "② 組織（形態功能相似的細胞群）",
        "③ 器官（多種組織構成，如葉片、胃）",
        "④ 器官系統（植物沒有此層次！）",
        "⑤ 個體（完整生物體）"
      ]
    },
    {
      type: "classifier",
      title: "人類心血管循環系統：動脈 vs. 靜脈 vs. 微血管",
      tag: "點擊分類",
      buckets: ["動脈 (離心)", "靜脈 (回心)", "微血管 (交換)"],
      items: [
        { label: "管壁最厚、彈性最佳、脈搏明顯", bucket: 0, note: "承受心室收縮高壓" },
        { label: "管壁只有一層細胞、紅血球單行通過", bucket: 2, note: "負責養分氣體物質交換" },
        { label: "管內有瓣膜防止血液逆流", bucket: 1, note: "血壓低，靠瓣膜防逆流" },
        { label: "肺動脈將血液送往肺部進行氣體交換", bucket: 0, note: "離心就是動脈（含缺氧血！）" },
        { label: "一般抽血打點滴常紮的血管", bucket: 1, note: "血壓低且較靠近體表" }
      ]
    },
    {
      type: "builder",
      title: "五大恆定性（血糖、呼吸、排泄、神經內分泌）快篩",
      tag: "情境判斷",
      prompts: [
        { stem: "運動後呼吸急促，主要是血液中哪一種氣體濃度升高刺激腦幹？", choices: ["氧氣增加", "二氧化碳增加", "氮氣增加"], ans: 1, exp: "CO₂ 溶於血呈酸性刺激腦幹呼吸中樞加快呼吸。" },
        { stem: "人體將毒性高的「氨」轉變成毒性低的「尿素」是在哪個器官？", choices: ["腎臟", "肝臟", "膀胱"], ans: 1, exp: "肝臟負責將氨轉為尿素，再由腎臟過濾形成尿液排出。" },
        { stem: "手碰到滾燙熱水立刻縮回，此反射的中樞在哪裡？", choices: ["大腦", "脊髓", "腦幹"], ans: 1, exp: "頸部以下四肢縮手反射中樞位於脊髓（不經大腦）。" }
      ]
    }
  ],
  quiz: [
    {
      question: "在複式顯微鏡下觀察水蘊草葉片時，發現葉綠體位於視野的左下方且逆時針流動。若想將該目標移至視野中央，玻片應往哪個方向移動？",
      options: [
        { prefix: "A", text: "右上方", correct: false, explanation: "因為顯微鏡成像上下顛倒左右相反，往反方向移反而會跑出視野外。" },
        { prefix: "B", text: "左下方", correct: true, explanation: "口訣：物像在哪裡，玻片就往哪裡移！在左下方就往左下方移。" },
        { prefix: "C", text: "右下方", correct: false, explanation: "方向不對，物像會偏離中央。" },
        { prefix: "D", text: "左上方", correct: false, explanation: "方向不對，無法移至正中央。" }
      ]
    },
    {
      question: "進行「光與葉片光合作用」實驗時，將摘下的葉片放入酒精中隔水加熱，其最主要的目的為何？",
      options: [
        { prefix: "A", text: "軟化葉片角質層與破壞細胞膜", correct: false, explanation: "軟化葉片與破壞細胞膜是先用「沸水」煮軟時的目的。" },
        { prefix: "B", text: "溶出葉綠素，避免綠色干擾後續碘液變色觀察", correct: true, explanation: "葉綠素只溶於酒精而不溶於水，隔水加熱可安全溶出葉綠素使葉片褪色。" },
        { prefix: "C", text: "直接檢測葉片內是否含有葡萄糖", correct: false, explanation: "檢測葡萄糖須用本氏液隔水加熱；本實驗是用碘液測澱粉。" },
        { prefix: "D", text: "促進葉片繼續進行光合作用產生氧氣", correct: false, explanation: "高溫加熱已經使酵素與細胞死亡，無法再進行光合作用。" }
      ]
    },
    {
      question: "關於人體血液循環與血管的敘述，下列何者正確？",
      options: [
        { prefix: "A", text: "所有動脈裡面流動的都是充氧血", correct: false, explanation: "肺動脈是離開心室前往肺部換氣的血管，裡面流的是缺氧血。" },
        { prefix: "B", text: "動脈內有瓣膜可防止血液逆流", correct: false, explanation: "防止血液逆流的瓣膜位於靜脈與心臟內，動脈沒有。" },
        { prefix: "C", text: "微血管管壁僅由一層細胞構成，是物質交換的場所", correct: true, explanation: "微血管管壁最薄、血流最慢，利於氧氣與養分進出細胞。" },
        { prefix: "D", text: "紅血球具有細胞核，能協助吞噬細菌", correct: false, explanation: "成熟紅血球沒有細胞核；吞噬細菌是白血球的功能。" }
      ]
    },
    {
      question: "小麥吃進一塊炸雞排後，其中的脂質成分在哪一個器官中首次被乳化，並最終分解為脂肪酸與甘油？",
      options: [
        { prefix: "A", text: "口腔", correct: false, explanation: "口腔只有唾液澱粉酶，只初步分解澱粉。" },
        { prefix: "B", text: "胃", correct: false, explanation: "胃液主要初步分解蛋白質，不消化脂質。" },
        { prefix: "C", text: "小腸", correct: true, explanation: "膽汁（肝臟分泌）與胰液皆注入小腸，脂質直到小腸才開始被膽汁乳化並由胰液分解。" },
        { prefix: "D", text: "大腸", correct: false, explanation: "大腸沒有消化酵素，只吸收水分與礦物質。" }
      ]
    },
    {
      question: "人體代謝蛋白質產生的「氨」毒性很強，會在哪一個器官轉換成毒性較低的「尿素」，再由哪一個器官過濾形成尿液排出？",
      options: [
        { prefix: "A", text: "腎臟轉換；膀胱排出", correct: false, explanation: "腎臟是過濾尿素形成尿液，不是轉換氨的地方。" },
        { prefix: "B", text: "肝臟轉換；腎臟過濾", correct: true, explanation: "肝臟將氨轉為尿素，血液送到腎臟過濾形成尿液。" },
        { prefix: "C", text: "胰臟轉換；腎臟過濾", correct: false, explanation: "胰臟分泌胰液與胰島素/升糖素，不負責轉換氨。" },
        { prefix: "D", text: "肝臟轉換；大腸排出", correct: false, explanation: "尿素是經由腎臟隨尿液排出，大腸排的是糞便（排遺）。" }
      ]
    }
  ],
  hanlin: [
    "生物第一冊：第 1 章 生命世界與科學方法",
    "生物第一冊：第 2 章 生物體的組成",
    "生物第一冊：第 3 章 生物體的營養",
    "生物第一冊：第 4 章 生物體的運輸作用",
    "生物第一冊：第 5 章 生物體的協調作用",
    "生物第一冊：第 6 章 生物體的恆定"
  ]
};
