window.LESSONS = window.LESSONS || {};

// 12/28 (一) 數學 第 1～5 單元
window.LESSONS["12-28"] = {
  date: "12/28 (一)",
  subj: "數學",
  unit: "第 1～5 單元",
  intro: "第 1～2 冊基礎運算與直角坐標細節整理。重點抓穩「負號陷阱、科學記號範圍、標準分解式求公因倍數、解與無解條件」。",
  sections: [
    {
      id: "m1",
      badge: "單元 1",
      title: "數線、絕對值、指數律與科學記號",
      boxes: [
        {
          title: "絕對值與數線距離細節",
          lines: [
            "兩點 A(a)、B(b) 的距離 ＝ <span class='cloze' onclick='reveal(this)'>|a - b|</span>；中點坐標 ＝ <span class='cloze' onclick='reveal(this)'>(a + b) / 2</span>。",
            "若 |x - k| = d (d &gt; 0)，代表 x 到 k 的距離為 d，故 x = <span class='cloze' onclick='reveal(this)'>k + d 或 k - d</span>。",
            "易錯細節：|a| ≥ 0，若 |a| + |b| = 0，則必有 <span class='cloze' onclick='reveal(this)'>a = 0 且 b = 0</span>。"
          ]
        },
        {
          title: "指數律與科學記號陷阱",
          lines: [
            "(-2)⁴ = 16，但 -2⁴ = <span class='cloze' onclick='reveal(this)'>-16</span>（負號不在括號內不參與偶數次方）。",
            "任何非 0 的數 a⁰ = <span class='cloze' onclick='reveal(this)'>1</span>（0⁰ 無意義）；負指數 a⁻ⁿ = <span class='cloze' onclick='reveal(this)'>1 / aⁿ</span>。",
            "科學記號 a × 10ⁿ 規定：<span class='cloze' onclick='reveal(this)'>1 ≤ a &lt; 10</span>；例如 0.0035 = 3.5 × 10⁻³（小數點右移 3 位，指數 -3）。",
            "分數四則細節：帶分數加減可「整數與分數分開算」，但乘除一定要先化成 <span class='cloze' onclick='reveal(this)'>假分數</span>；去括號遇負號裡面全變號！"
          ]
        }
      ],
      diagrams: [
        {
          title: "數線兩點距離、中點與直角坐標四象限符號圖",
          caption: "記憶口訣：點 (x, y) 到 x 軸看 |y|，到 y 軸看 |x|；象限正負號逆時針一(+ +)、二(- +)、三(- -)、四(+ -)。",
          svg: `<svg viewBox="0 0 640 175" width="620" height="175" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="10" width="320" height="155" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="24" y="34" font-size="13" font-weight="bold" fill="#1e293b">數線距離與中點</text>
            <line x1="28" y1="95" x2="308" y2="95" stroke="#475569" stroke-width="2"/>
            <polygon points="308,95 300,90 300,100" fill="#475569"/>
            <circle cx="80" cy="95" r="5" fill="#ef4444"/><text x="72" y="118" font-size="12" fill="#ef4444" font-weight="bold">A(-3)</text>
            <circle cx="170" cy="95" r="4" fill="#3b82f6"/><text x="148" y="118" font-size="12" fill="#3b82f6" font-weight="bold">中點(0.5)</text>
            <circle cx="260" cy="95" r="5" fill="#16a34a"/><text x="248" y="118" font-size="12" fill="#16a34a" font-weight="bold">B(4)</text>
            <path d="M80,75 Q170,45 260,75" fill="none" stroke="#3b66f5" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="122" y="56" font-size="12" font-weight="bold" fill="#3b66f5">距離 = |4 - (-3)| = 7</text>

            <rect x="342" y="10" width="290" height="155" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="358" y="32" font-size="13" font-weight="bold" fill="#1e293b">直角坐標四象限</text>
            <line x1="365" y1="95" x2="610" y2="95" stroke="#475569" stroke-width="1.8"/>
            <line x1="487" y1="25" x2="487" y2="158" stroke="#475569" stroke-width="1.8"/>
            <text x="530" y="65" font-size="12" font-weight="bold" fill="#16a34a">一 (+, +)</text>
            <text x="395" y="65" font-size="12" font-weight="bold" fill="#3b82f6">二 (-, +)</text>
            <text x="395" y="135" font-size="12" font-weight="bold" fill="#d97706">三 (-, -)</text>
            <text x="530" y="135" font-size="12" font-weight="bold" fill="#ef4444">四 (+, -)</text>
          </svg>`
        }
      ],
      tables: [
        {
          title: "科學記號位數與大小比較速查表",
          headers: ["題型", "判斷規則", "易錯提醒"],
          rows: [
            ["比較 a×10ⁿ 與 b×10ᵐ", "先比指數 n 與 m，指數大者大", "指數相同時才比前面的 a"],
            ["a×10ⁿ (n&gt;0) 是幾位數", "整數部分共有 n + 1 位", "例：3.2×10⁵ 是 6 位數，不是 5 位數"],
            ["a×10⁻ⁿ (n&gt;0) 小數第幾位非0", "小數點後第 n 位開始出現非 0 數字", "例：5×10⁻⁴ = 0.0005（第 4 位）"]
          ]
        }
      ]
    },
    {
      id: "m2",
      badge: "單元 2～3",
      title: "因倍數、分數四則與一元一次方程式",
      boxes: [
        {
          title: "質數、標準分解式與公因倍數",
          lines: [
            "最小質數為 <span class='cloze' onclick='reveal(this)'>2</span>（唯一偶質數）；<span class='cloze' onclick='reveal(this)'>1</span> 不是質數也不是合數。",
            "最大公因數 (a, b)：取「共有」質因數之 <span class='cloze' onclick='reveal(this)'>較小</span> 次方；最小公倍數 [a, b]：取「所有」質因數之 <span class='cloze' onclick='reveal(this)'>較大</span> 次方。",
            "重要性質：兩正整數乘積 a × b = <span class='cloze' onclick='reveal(this)'>(a, b) × [a, b]</span>；若兩數互質，則 (a, b) = 1。"
          ]
        },
        {
          title: "一元一次：化簡 vs. 解方程式",
          lines: [
            "<strong>化簡代數式（無等號）</strong>：只能通分合併，絕對 <span class='cloze' onclick='reveal(this)'>不能</span> 同乘分母把分母消掉！",
            "<strong>解方程式（有等號）</strong>：等號兩邊可同乘最小公倍數去分母。",
            "應用題：打 x 折 ＝ × 0.x；加兩成 ＝ × <span class='cloze' onclick='reveal(this)'>1.2</span>；順流＝船＋水，逆流＝船－水。"
          ]
        }
      ]
    },
    {
      id: "m3",
      badge: "單元 4～5",
      title: "二元一次聯立方程式與直角坐標圖形",
      boxes: [
        {
          title: "聯立方程式解的幾何意義",
          lines: [
            "a₁/a₂ ≠ b₁/b₂ → 兩線相交於一點 → <span class='cloze' onclick='reveal(this)'>恰有一組解</span>。",
            "a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → 兩線平行 → <span class='cloze' onclick='reveal(this)'>無解</span>。",
            "a₁/a₂ = b₁/b₂ = c₁/c₂ → 兩線重合 → <span class='cloze' onclick='reveal(this)'>無限多組解</span>。"
          ]
        },
        {
          title: "直角坐標與距離細節",
          lines: [
            "點 P(x, y) 到 x 軸的距離 ＝ <span class='cloze' onclick='reveal(this)'>|y|</span>，到 y 軸的距離 ＝ <span class='cloze' onclick='reveal(this)'>|x|</span>（最常寫反！）。",
            "鉛直線 x = k 平行 <span class='cloze' onclick='reveal(this)'>y 軸</span>；水平線 y = k 平行 <span class='cloze' onclick='reveal(this)'>x 軸</span>。",
            "不通過第幾象限：直接代 x = 0 與 y = 0 畫出兩軸交點連線即秒殺。"
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "下列哪一個數轉換成科學記號的寫法完全正確？",
      options: [
        { prefix: "A", text: "0.00042 = 42 × 10⁻⁵", correct: false, explanation: "前面的數字 a 必須滿足 1 ≤ a < 10，42 超過 10 了。" },
        { prefix: "B", text: "350000 = 3.5 × 10⁵", correct: true, explanation: "3.5 介於 1 與 10 之間，小數點往左移 5 位，故為 3.5 × 10⁵。" },
        { prefix: "C", text: "0.007 = 7 × 10⁻²", correct: false, explanation: "小數點右移 3 位才到 7，指數應為 -3。" },
        { prefix: "D", text: "100000 = 10 × 10⁴", correct: false, explanation: "10 不滿足 a < 10，應寫成 1 × 10⁵。" }
      ]
    },
    {
      question: "已知點 P(－4, 7) 在直角坐標平面上，則點 P 到 x 軸與 y 軸的距離分別為何？",
      options: [
        { prefix: "A", text: "到 x 軸距離 4，到 y 軸距離 7", correct: false, explanation: "點到 x 軸的距離看縱坐標 |y|，到 y 軸的距離看橫坐標 |x|，剛好寫反了。" },
        { prefix: "B", text: "到 x 軸距離 7，到 y 軸距離 －4", correct: false, explanation: "距離恆為非負數，不能是負的。" },
        { prefix: "C", text: "到 x 軸距離 7，到 y 軸距離 4", correct: true, explanation: "到 x 軸距離 = |7| = 7，到 y 軸距離 = |-4| = 4。" },
        { prefix: "D", text: "到 x 軸距離 －7，到 y 軸距離 4", correct: false, explanation: "距離必須取絕對值，不能為負。" }
      ]
    },
    {
      question: "若聯立方程式 { 3x + ky = 8 , 6x - 4y = 5 } 無解，則 k 的值為何？",
      options: [
        { prefix: "A", text: "2", correct: false, explanation: "代入 k=2 得 3/6 ≠ 2/(-4)，此時兩線相交恰有一解。" },
        { prefix: "B", text: "-2", correct: true, explanation: "無解需滿足 3/6 = k/(-4) ≠ 8/5，由 1/2 = k/(-4) 得 k = -2。" },
        { prefix: "C", text: "-8", correct: false, explanation: "k=-8 時比值不相等，為恰有一解。" },
        { prefix: "D", text: "4", correct: false, explanation: "k=4 時 3/6 ≠ 4/(-4)，為恰有一解。" }
      ]
    }
  ],
  hanlin: [
    "整數運算與科學記號",
    "因數倍數與分數運算",
    "一元一次方程式",
    "二元一次方程式",
    "二元一次方程式的圖形"
  ]
};

// 12/29 (二) 英文 第 1～4 單元
window.LESSONS["12-29"] = {
  date: "12/29 (二)",
  subj: "英文",
  unit: "第 1～4 單元",
  intro: "第 1～2 冊基礎文法易錯細節總整理：時間介系詞、現在簡單式三單、There is/are 與可數/不可數名詞數量詞。",
  sections: [
    {
      id: "e1",
      badge: "單元 1～2",
      title: "be動詞、現在式、時間介系詞與 There is/are",
      boxes: [
        {
          title: "時間介系詞 in / on / at 細節",
          lines: [
            "<strong>at</strong>：精確時刻（at 7:30, at noon, at night）。",
            "<strong>on</strong>：特定一天／星期／節日當天（on Sunday, on May 1, <span class='cloze' onclick='reveal(this)'>on a cold morning</span>）。",
            "<strong>in</strong>：年、月、季節、世紀、早中晚（in 2026, in summer, in the morning）。",
            "陷阱：遇到 <span class='cloze' onclick='reveal(this)'>this / that / next / last / every</span> 時，前面不加介系詞！"
          ]
        },
        {
          title: "There is / There are 陷阱",
          lines: [
            "「有」某物存在於某地用 There is/are，絕不能寫成 <span class='cloze' onclick='reveal(this)'>There have</span>！",
            "單複數看離它<strong>最近</strong>的名詞（就近原則）：There <span class='cloze' onclick='reveal(this)'>is</span> a pen and two books on the desk.",
            "祈使句肯定用原形動詞開頭；否定用 <span class='cloze' onclick='reveal(this)'>Don't</span> + 原V。"
          ]
        }
      ],
      tables: [
        {
          title: "序數與現在進行式拼字細節",
          headers: ["項目", "變化規則", "常考例字"],
          rows: [
            ["序數特殊拼法", "1, 2, 3, 5, 8, 9, 12 必背", "first, second, third, fifth, eighth, ninth, twelfth"],
            ["V-ing 去 e 加 ing", "字尾為不發音 e", "make → making, write → writing"],
            ["V-ing 重複字尾", "短母音 + 單子音結尾", "sit → sitting, swim → swimming, shop → shopping"]
          ]
        }
      ]
    },
    {
      id: "e2",
      badge: "單元 3～4",
      title: "頻率副詞、倒裝句與可數/不可數名詞",
      boxes: [
        {
          title: "頻率副詞位置與倒裝句",
          lines: [
            "位置口訣：<strong>be 動詞／助動詞之後，一般動詞之前</strong>（He is always late. / He always gets up early.）。",
            "簡答句時頻率副詞放 be/助動詞<strong>前</strong>：Yes, he <span class='cloze' onclick='reveal(this)'>always is</span>.",
            "Here/There 倒裝：名詞主詞要倒裝（Here <span class='cloze' onclick='reveal(this)'>comes the bus</span>.），代名詞不倒裝（Here <span class='cloze' onclick='reveal(this)'>it comes</span>.）。"
          ]
        },
        {
          title: "可數 vs. 不可數與數量詞",
          lines: [
            "How <span class='cloze' onclick='reveal(this)'>many</span> + 複數可數名詞；How <span class='cloze' onclick='reveal(this)'>much</span> + 不可數名詞。",
            "單位量詞單複數看單位：two <span class='cloze' onclick='reveal(this)'>cups</span> of coffee / a <span class='cloze' onclick='reveal(this)'>bag</span> of rice。",
            "不可數名詞（water, money, homework, news, fruit）永遠視作 <span class='cloze' onclick='reveal(this)'>單數</span>。"
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "Look! Here ____. Let's get on it right away!",
      options: [
        { prefix: "A", text: "comes it", correct: false, explanation: "代名詞當主詞時不可倒裝在動詞後面。" },
        { prefix: "B", text: "the bus come", correct: false, explanation: "the bus 為第三人稱單數，動詞需加 s。" },
        { prefix: "C", text: "is coming it", correct: false, explanation: "代名詞 it 不可倒裝在動詞後面。" },
        { prefix: "D", text: "it comes", correct: true, explanation: "當主詞是代名詞（如 it）時，不可倒裝，要維持 Here it comes." }
      ]
    },
    {
      question: "My brother ____ late for school because he gets up early every day.",
      options: [
        { prefix: "A", text: "never is", correct: false, explanation: "在肯定句或一般直述句中，頻率副詞要放在 be 動詞「之後」。" },
        { prefix: "B", text: "is never", correct: true, explanation: "頻率副詞 never 放在 be 動詞 is 之後，且句意符合早起不遲到。" },
        { prefix: "C", text: "always is", correct: false, explanation: "位置放錯，且早起不會總是遲到。" },
        { prefix: "D", text: "doesn't never", correct: false, explanation: "late 是形容詞，不能用助動詞 doesn't，且不可雙重否定。" }
      ]
    },
    {
      question: "The party will start ____ 7:00 ____ a rainy Friday evening.",
      options: [
        { prefix: "A", text: "at; in", correct: false, explanation: "evening 雖然平常用 in，但前面有特定星期幾或形容詞修飾（a rainy Friday evening）時要用 on。" },
        { prefix: "B", text: "on; at", correct: false, explanation: "7:00 是精確時刻，要用 at。" },
        { prefix: "C", text: "at; on", correct: true, explanation: "時刻用 at，特定某天的早中晚（a rainy Friday evening）用 on。" },
        { prefix: "D", text: "in; on", correct: false, explanation: "時刻不能用 in。" }
      ]
    }
  ],
  hanlin: [
    "Level 1：會考必備單字",
    "Level 1：文法單元 1～4（時態、名詞與代名詞、祈使句/存在句型、形容詞）"
  ]
};

// 12/30 (三) 生物 第 1～5 單元
window.LESSONS["12-30"] = {
  date: "12/30 (三)",
  subj: "生物",
  unit: "第 1～5 單元",
  intro: "第一冊生物全細節：顯微鏡操作、細胞構造、酵素與消化、動植物運輸、神經內分泌與恆定性。",
  sections: [
    {
      id: "b1",
      badge: "單元 1～2",
      title: "顯微鏡、細胞構造、酵素與養分",
      boxes: [
        {
          title: "複式顯微鏡細節",
          lines: [
            "成像為 <span class='cloze' onclick='reveal(this)'>上下顛倒、左右相反</span>（若物像在右上方，玻片要往 <span class='cloze' onclick='reveal(this)'>右上方</span> 移回中央）。",
            "高倍鏡換低倍鏡：視野變 <span class='cloze' onclick='reveal(this)'>亮</span>、細胞數目變 <span class='cloze' onclick='reveal(this)'>多</span>；高倍下只能轉 <span class='cloze' onclick='reveal(this)'>細調節輪</span>。",
            "植物特有：<span class='cloze' onclick='reveal(this)'>細胞壁</span>（保護支持）、大型液胞、葉綠體（僅綠色細胞有，表皮細胞無）。",
            "實驗探究細節：本氏液隔水加熱測糖（顏色依濃度低→高：<span class='cloze' onclick='reveal(this)'>藍→綠→黃→橙→紅</span>）；氣孔由兩個半月形 <span class='cloze' onclick='reveal(this)'>保衛細胞</span> 圍成（內有葉綠體！）。"
          ]
        },
        {
          title: "酵素特性與消化作用",
          lines: [
            "酵素主要成分為 <span class='cloze' onclick='reveal(this)'>蛋白質</span>，具專一性、可重複使用；高溫會使其永久失去活性。",
            "澱粉：口腔唾液初步分解 → 小腸完全分解為 <span class='cloze' onclick='reveal(this)'>葡萄糖</span>（檢驗澱粉用碘液變藍黑；檢驗糖用本氏液加熱變紅橙黃綠）。",
            "膽汁由 <span class='cloze' onclick='reveal(this)'>肝臟</span> 分泌、儲存於膽囊，<strong>不含酵素</strong>，只負責乳化脂質。"
          ]
        }
      ],
      tables: [
        {
          title: "物質進出細胞與消化道對照表",
          headers: ["項目", "方式 / 分泌處", "關鍵細節"],
          rows: [
            ["水、氧氣、二氧化碳", "擴散作用（水稱滲透）", "小分子直接通過細胞膜，不需耗能"],
            ["葡萄糖、胺基酸、礦物質", "特殊蛋白質通道", "需膜上蛋白質協助"],
            ["植物細胞置於清水中", "膨脹但不破裂", "因有細胞壁保護（紅血球會脹破）"]
          ]
        }
      ]
    },
    {
      id: "b2",
      badge: "單元 3～5",
      title: "運輸、協調作用與恆定性",
      boxes: [
        {
          title: "植物運輸與人體血液循環",
          lines: [
            "木質部（內側）：運輸 <span class='cloze' onclick='reveal(this)'>水分與礦物質</span>（單向由下往上，動力為蒸散作用）；韌皮部（外側）：雙向運輸養分。",
            "血管比較：動脈管壁最厚、血壓最大；<span class='cloze' onclick='reveal(this)'>微血管</span> 單層細胞最薄，唯一能進行物質交換；靜脈有 <span class='cloze' onclick='reveal(this)'>瓣膜</span> 防止血液逆流。",
            "肺動脈流 <span class='cloze' onclick='reveal(this)'>缺氧血</span>，肺靜脈流 <span class='cloze' onclick='reveal(this)'>充氧血</span>（易錯考點！）。"
          ]
        },
        {
          title: "神經、內分泌與恆定細節",
          lines: [
            "中樞神經：大腦（意識/記憶）、小腦（協調平衡）、<span class='cloze' onclick='reveal(this)'>腦幹</span>（呼吸心跳吞嚥，生命中樞）、脊髓（軀幹四肢反射）。",
            "血糖恆定：胰島素使血糖 <span class='cloze' onclick='reveal(this)'>下降</span>；升糖素與腎上腺素使血糖 <span class='cloze' onclick='reveal(this)'>上升</span>。",
            "含氮廢物：氨（魚類，毒性最高）→ 尿素（<span class='cloze' onclick='reveal(this)'>肝臟</span> 合成、腎臟排出）→ 尿酸（昆蟲鳥類爬蟲，最省水）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "動植物細胞構造對比 ＆ 心臟體肺循環方向圖",
          caption: "注意觀察方向！題目考「心臟圖」是面對病人，所以圖的左邊其實是「右心房、右心室（缺氧血）」，圖的右邊才是「左心房、左心室（充氧血）」！",
          svg: `<svg viewBox="0 0 640 205" width="620" height="205" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="305" height="188" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="20" y="30" font-size="13" font-weight="bold" fill="#1e293b">動物 vs. 植物細胞構造</text>
            <ellipse cx="90" cy="115" rx="60" ry="50" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
            <circle cx="90" cy="115" r="16" fill="#fca5a5" stroke="#dc2626"/>
            <text x="68" y="182" font-size="11" font-weight="bold" fill="#dc2626">動物(無壁/無葉綠體)</text>
            <rect x="178" y="62" width="116" height="102" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="4"/>
            <rect x="188" y="72" width="96" height="82" rx="10" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
            <ellipse cx="222" cy="116" rx="22" ry="30" fill="#bae6fd" stroke="#0284c7"/>
            <text x="204" y="120" font-size="10" fill="#0369a1" font-weight="bold">大液胞</text>
            <circle cx="264" cy="96" r="12" fill="#86efac" stroke="#15803d"/>
            <ellipse cx="264" cy="134" rx="11" ry="7" fill="#16a34a"/>
            <text x="185" y="182" font-size="11" font-weight="bold" fill="#15803d">植物(細胞壁+大液胞+葉綠體)</text>

            <rect x="325" y="8" width="307" height="188" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="338" y="30" font-size="13" font-weight="bold" fill="#1e293b">心臟四腔室（面對圖：左缺氧、右充氧）</text>
            <rect x="365" y="52" width="105" height="58" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
            <text x="386" y="85" font-size="12" font-weight="bold" fill="#1e40af">右心房(缺氧)</text>
            <rect x="365" y="116" width="105" height="62" rx="6" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
            <text x="386" y="150" font-size="12" font-weight="bold" fill="#1e40af">右心室→肺動脈</text>
            <rect x="480" y="52" width="105" height="58" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="501" y="85" font-size="12" font-weight="bold" fill="#991b1b">左心房(充氧)</text>
            <rect x="480" y="116" width="105" height="62" rx="6" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
            <text x="498" y="150" font-size="12" font-weight="bold" fill="#991b1b">左心室→主動脈</text>
          </svg>`
        }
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
      question: "關於人體血液循環與血管的敘述，下列何者正確？",
      options: [
        { prefix: "A", text: "所有動脈裡面流動的都是充氧血", correct: false, explanation: "肺動脈是離開心室前往肺部換氣的血管，裡面流的是缺氧血。" },
        { prefix: "B", text: "動脈內有瓣膜可防止血液逆流", correct: false, explanation: "防止血液逆流的瓣膜位於靜脈與心臟內，動脈沒有。" },
        { prefix: "C", text: "微血管管壁僅由一層細胞構成，是物質交換的場所", correct: true, explanation: "微血管管壁最薄、血流最慢，利於氧氣與養分進出細胞。" },
        { prefix: "D", text: "紅血球具有細胞核，能協助吞噬細菌", correct: false, explanation: "成熟紅血球沒有細胞核；吞噬細菌是白血球的功能。" }
      ]
    },
    {
      question: "人體代謝蛋白質產生的「氨」毒性很強，會在哪一個器官轉換成毒性較低的「尿素」，再由哪一個器官過濾形成尿液排出？",
      options: [
        { prefix: "A", text: "腎臟轉換；膀胱排出", correct: false, explanation: "腎臟是過濾尿素形成尿液，不是轉換氨的地方。" },
        { prefix: "B", text: "肝臟轉換；腎臟過濾", correct: true, explanation: "肝臟將氨轉為尿素，血液送到腎臟過濾形成尿液。" },
        { prefix: "C", text: "胰臟轉換；腎臟過濾", correct: false, explanation: "胰臟分泌胰液與胰島素/升糖素，不負責轉換氨。" },
        { prefix: "D", text: "肝臟轉換；大腸排出", correct: false, explanation: "尿素是經由腎臟隨尿液排出，大腸排的是糞便（未消化殘渣）。" }
      ]
    }
  ],
  hanlin: [
    "生物第一冊：第 1 章 生命世界與科學方法 ～ 第 6 章 生物體的恆定（全勾）"
  ]
};

// 12/31 (四) 歷史 第 1～3 單元
window.LESSONS["12-31"] = {
  date: "12/31 (四)",
  subj: "歷史",
  unit: "第 1～3 單元",
  intro: "臺灣史前～戰後與中國近代晚清變遷細節整理。重點抓穩「各時期原住民互動、清領治臺政策轉折、日治三大階段、戰後民主化」。",
  sections: [
    {
      id: "h1",
      badge: "單元 1",
      title: "史前文化、荷西鄭氏與清朝統治",
      boxes: [
        {
          title: "史前文化與國際競逐時期",
          lines: [
            "舊石器（長濱文化，已知用火）；新石器（大坌坑、圓山、卑南文化，磨製石器與農耕）；金屬器（<span class='cloze' onclick='reveal(this)'>十三行文化</span>，煉鐵與玻璃器皿）。",
            "荷蘭在南（熱蘭遮城/普羅民遮城，引進黃牛/豌豆/新港文書）；西班牙在北（聖薩爾瓦多城）。",
            "鄭氏時期：陳永華推行「<span class='cloze' onclick='reveal(this)'>寓兵於農</span>」屯田，建全臺首學（臺南孔廟）。"
          ]
        },
        {
          title: "清領前期 vs. 清領後期",
          lines: [
            "前期：施琅建議留臺，採消極治臺（<span class='cloze' onclick='reveal(this)'>渡臺禁令</span>、畫界封山）；開港通商後（淡水、基隆、安平、打狗）茶、糖、樟腦成為三大出口品。",
            "後期轉折：1874 年 <span class='cloze' onclick='reveal(this)'>牡丹社事件</span> 後派沈葆楨來臺「開山撫番」、廢渡臺禁令；劉銘傳推行自強新政（鐵路、郵政、電報、設臺灣省）。",
            "細節補充：清法戰爭（1884）後於 <span class='cloze' onclick='reveal(this)'>1885 年</span> 臺灣正式建省，首任巡撫為 <span class='cloze' onclick='reveal(this)'>劉銘傳</span>。"
          ]
        }
      ],
      diagrams: [
        {
          title: "臺灣歷史治臺階段時間軸（荷西 → 鄭氏 → 清領 → 日治）",
          caption: "必考年份分界：1684 納清版圖、1860 開港通商、1874 牡丹社事件、1895 馬關條約割臺、1919 內地延長、1937 皇民化。",
          svg: `<svg viewBox="0 0 640 120" width="620" height="120" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="8" width="628" height="104" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <line x1="30" y1="62" x2="610" y2="62" stroke="#64748b" stroke-width="3"/>
            <circle cx="65" cy="62" r="6" fill="#d97706"/><text x="38" y="45" font-size="11" font-weight="bold" fill="#92400e">1624 荷西</text><text x="36" y="86" font-size="10" fill="#475569">熱蘭遮/聖薩爾瓦多</text>
            <circle cx="170" cy="62" r="6" fill="#16a34a"/><text x="143" y="45" font-size="11" font-weight="bold" fill="#166534">1661 鄭氏</text><text x="138" y="86" font-size="10" fill="#475569">寓兵於農/孔廟</text>
            <circle cx="285" cy="62" r="6" fill="#2563eb"/><text x="252" y="45" font-size="11" font-weight="bold" fill="#1e40af">1684 清領前</text><text x="245" y="86" font-size="10" fill="#475569">渡臺禁令/開港</text>
            <circle cx="405" cy="62" r="6" fill="#7c3aed"/><text x="372" y="45" font-size="11" font-weight="bold" fill="#5b21b6">1874 清領後</text><text x="365" y="86" font-size="10" fill="#475569">沈葆楨/劉銘傳建省</text>
            <circle cx="535" cy="62" r="6" fill="#dc2626"/><text x="502" y="45" font-size="11" font-weight="bold" fill="#991b1b">1895～1945</text><text x="492" y="86" font-size="10" fill="#475569">無方針→內地→皇民</text>
          </svg>`
        }
      ]
    },
    {
      id: "h2",
      badge: "單元 2～3",
      title: "日治與戰後臺灣、中國晚清變遷",
      boxes: [
        {
          title: "日治時期三大階段與建設",
          lines: [
            "① 無方針主義（1895～1919）：《六三法》、總督集權、林獻堂臺灣議會請願、西來庵事件。",
            "② 內地延長主義（1919～1937）：一戰民族自決思潮影響，採同化政策（文官總督、蔣渭水臺灣文化協會）。",
            "③ <span class='cloze' onclick='reveal(this)'>皇民化運動</span>（1937～1945）：中日戰爭爆發，改日本姓氏、說日語、工業化（日月潭水力發電）。"
          ]
        },
        {
          title: "中國晚清三大改革細節",
          lines: [
            "<strong>自強運動</strong>（器物層面，船堅砲利）：敗於 <span class='cloze' onclick='reveal(this)'>甲午戰爭</span>。",
            "<strong>戊戌變法</strong>（制度層面，康有為/梁啟超）：慈禧發動政變失敗（百日維新）。",
            "<strong>八國聯軍後立憲運動</strong>：預備立憲卻設「皇族內閣」，促使革命派推翻滿清。"
          ]
        }
      ],
      tables: [
        {
          title: "戰後臺灣重大政治與經濟轉折表",
          headers: ["時期", "重大事件與政策", "關鍵意義"],
          rows: [
            ["1947～1949", "二二八事件、頒布《戒嚴令》", "長期威權統治開始"],
            ["1950～1960年代", "三七五減租、公地放領、耕者有其田、加工出口區", "農業扶植工業，進口替代轉出口導向"],
            ["1987～1996", "解嚴、廢除動員戡亂時期臨時條款、總統直選", "臺灣走向自由民主憲政"]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "清廷對臺灣的治理政策從「消極防範（畫界封山、渡臺禁令）」轉變為「積極建設（開山撫番、廢除渡臺禁令）」，其最關鍵的歷史轉折事件為何？",
      options: [
        { prefix: "A", text: "鴉片戰爭", correct: false, explanation: "鴉片戰爭後尚未積極治臺，直到第二次英法聯軍開港通商與牡丹社事件才徹底轉向。" },
        { prefix: "B", text: "牡丹社事件", correct: true, explanation: "1874 年日本藉口牡丹社事件出兵臺灣，促使清廷派沈葆楨來臺積極經營。" },
        { prefix: "C", text: "清法戰爭", correct: false, explanation: "清法戰爭後臺灣才正式建省（1885年），但政策由消極轉積極的起點是牡丹社事件。" },
        { prefix: "D", text: "甲午戰爭", correct: false, explanation: "甲午戰爭戰敗後臺灣割讓給日本。" }
      ]
    },
    {
      question: "關於臺灣日治時期三大統治方針與代表事件的配對，下列何者正確？",
      options: [
        { prefix: "A", text: "無方針主義時期：推動皇民化運動，鼓勵改日本姓氏", correct: false, explanation: "皇民化運動是 1937 年中日戰爭爆發後的政策。" },
        { prefix: "B", text: "內地延長主義時期：蔣渭水成立臺灣文化協會", correct: true, explanation: "1920 年代受一戰後民族自決思潮影響，日本改採文官總督與同化政策，臺灣知識分子透過文化協會啟迪民智。" },
        { prefix: "C", text: "皇民化運動時期：八田與一興建嘉南大圳", correct: false, explanation: "嘉南大圳建於 1920～1930 年代（內地延長主義時期），當時經濟口號是「工業日本、農業臺灣」。" },
        { prefix: "D", text: "無方針主義時期：廢除《六三法》改行民主自治", correct: false, explanation: "無方針主義時期總督依《六三法》集大權於一身，並未實施民主自治。" }
      ]
    },
    {
      question: "清末「自強運動」與「戊戌變法」在改革方向上的最大差異為何？",
      options: [
        { prefix: "A", text: "前者主張推翻滿清；後者主張君主立憲", correct: false, explanation: "兩者都是體制內改革，皆未主張推翻滿清。" },
        { prefix: "B", text: "前者偏重軍事與器物現代化；後者進一步涉及政治與教育制度改革", correct: true, explanation: "自強運動停留在「師夷長技以制夷」（器物），甲午戰敗後戊戌變法才推進到制度層面。" },
        { prefix: "C", text: "前者由慈禧太后全力支持；後者由李鴻章主導", correct: false, explanation: "李鴻章是自強運動代表；戊戌變法由光緒帝與康有為、梁啟超推動，遭慈禧反對。" },
        { prefix: "D", text: "兩者皆獲得徹底成功並使中國富強", correct: false, explanation: "自強運動敗於甲午戰爭，戊戌變法僅維持百日即失敗。" }
      ]
    }
  ],
  hanlin: [
    "歷史：第 1 回 臺灣史（上）",
    "歷史：第 2 回 臺灣史（下）"
  ]
};

// 1/1 (五) 國文 第 1～3 單元
window.LESSONS["01-01"] = {
  date: "1/1 (五)",
  subj: "國文",
  unit: "第 1～3 單元",
  intro: "標點符號細節、六書造字法則與漢字書法演變、語法（詞性、構詞與四大基本句型）一次抓穩！",
  sections: [
    {
      id: "c1",
      badge: "單元 1～2",
      title: "標點符號細節、六書造字與書法演變",
      boxes: [
        {
          title: "最容易考錯的標點符號",
          lines: [
            "<strong>分號（；）</strong>：用於並列複句之間（例如對偶句、或句中已有逗號的並列分句）。",
            "<strong>書名號</strong>：書名/篇名/報刊/戲劇用《 》或〈 〉；注意「<span class='cloze' onclick='reveal(this)'>大書名用《》，小篇名用〈〉</span>」（如《孟子》〈生於憂患〉）。",
            "<strong>破折號（——）</strong>：表語意轉變、聲音延長或補充說明；刪節號（……）占兩格六點。"
          ]
        },
        {
          title: "六書造字法則與書法字體",
          lines: [
            "<strong>四種造字法</strong>：象形（獨體，畫物形：日、月、山）、指事（獨體，抽象符號：上、下、本、末）、會意（合體，意義相加：休、信、武）、形聲（合體，形符＋聲符，占漢字 <span class='cloze' onclick='reveal(this)'>80%以上</span>：江、河、悶）。",
            "<strong>字體演變順序</strong>：甲骨文 → 金文（鐘鼎文）→ 小篆 → <span class='cloze' onclick='reveal(this)'>隸書</span>（漢字古今分水嶺，蠶頭燕尾）→ 楷書（今通行正體）→ 草書、行書。",
            "辨認口訣：先有 <span class='cloze' onclick='reveal(this)'>草書</span> 再有楷書與行書（隸書→草書→楷書/行書）。"
          ]
        }
      ]
    },
    {
      id: "c2",
      badge: "單元 3",
      title: "語法：詞性、構詞法與四大句型",
      boxes: [
        {
          title: "詞性與構詞法細節",
          lines: [
            "<strong>轉品</strong>：詞性改變（例：「春風又『綠』江南岸」的綠，由形容詞轉為 <span class='cloze' onclick='reveal(this)'>動詞</span>）。",
            "<strong>同義複詞 vs. 偏義複詞</strong>：同義（朋友、道路）；偏義複詞只取其中一字意義，例如「國家」（偏 <span class='cloze' onclick='reveal(this)'>國</span>）、「忘懷」（偏 <span class='cloze' onclick='reveal(this)'>忘</span>）、「窗戶」（偏 <span class='cloze' onclick='reveal(this)'>窗</span>）。"
          ]
        }
      ],
      tables: [
        {
          title: "中文四大基本句型速查表",
          headers: ["句型", "結構公式", "代表例句"],
          rows: [
            ["敘事句", "主語 + 述語（及物動詞） + 賓語", "我（主）喜歡（述）看書（賓）。"],
            ["有無句", "主語 + 「有 / 無（沒有）」 + 賓語", "天下（主）無（述）不是的父母（賓）。"],
            ["表態句", "主語 + 表語（形容詞，無動詞）", "天空（主）真藍（表）。"],
            ["判斷句", "主語 + 繫詞（是/為/乃） + 斷語", "失敗（主）為（繫）成功之母（斷）。"]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "下列各組漢字中，哪一組全部屬於「會意字」？",
      options: [
        { prefix: "A", text: "日、月、山、水", correct: false, explanation: "這四個字皆為獨體描摹實物形狀的「象形字」。" },
        { prefix: "B", text: "休、信、武、看", correct: true, explanation: "休（人依木）、信（人言）、武（止戈）、看（手目），皆為兩字意義相加的合體「會意字」。" },
        { prefix: "C", text: "江、河、湖、海", correct: false, explanation: "這四個字皆為左形（水）右聲的「形聲字」。" },
        { prefix: "D", text: "上、下、本、末", correct: false, explanation: "這四個字皆為在象形基礎上加抽象符號的「指事字」。" }
      ]
    },
    {
      question: "下列哪一個句子屬於「表態句」？",
      options: [
        { prefix: "A", text: "老師是我們學習的榜樣。", correct: false, explanation: "句中有繫詞「是」，屬於「判斷句」。" },
        { prefix: "B", text: "桌上有三本國文筆記。", correct: false, explanation: "句中有述語「有」，屬於「有無句」。" },
        { prefix: "C", text: "秋天的夜晚涼爽又寧靜。", correct: true, explanation: "「涼爽又寧靜」是形容詞當表語，用來描寫主語性質且沒有動詞，屬於「表態句」。" },
        { prefix: "D", text: "小麥每天認真複習功課。", correct: false, explanation: "句中有及物動詞「複習」與賓語「功課」，屬於「敘事句」。" }
      ]
    },
    {
      question: "關於書法字體與偏義複詞的敘述，下列何者正確？",
      options: [
        { prefix: "A", text: "「隸書」出現於「楷書」之後", correct: false, explanation: "隸書出現於漢代，早於魏晉南北朝的楷書，且是古今漢字的分水嶺。" },
        { prefix: "B", text: "「忘懷」是同義複詞，「忘」與「懷」意思相同", correct: false, explanation: "忘是忘記，懷是掛念，合起來只取「忘」的意思，屬於偏義複詞。" },
        { prefix: "C", text: "「甲骨文」是商代刻在龜甲獸骨上的文字，為目前所見最早的成熟漢字", correct: true, explanation: "甲骨文為商代占卜文字，結構已具備六書特徵。" },
        { prefix: "D", text: "形聲字在現代漢字中所占的比例最少", correct: false, explanation: "形聲字占現代漢字 80% 以上，比例最高。" }
      ]
    }
  ],
  hanlin: [
    "語文常識：標點符號、工具書（第一冊）",
    "語文常識：漢字的結構與流變（第二冊）",
    "語文常識：詞句總說（第三冊）、句型（第三冊）"
  ]
};
