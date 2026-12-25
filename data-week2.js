window.LESSONS = window.LESSONS || {};

// ============================================================================
// 1/4 (一) 數學 第 6～11 單元（超詳細深度複習版＋4 張插圖）
// ============================================================================
window.LESSONS["01-04"] = {
  date: "1/4 (一)",
  subj: "數學",
  unit: "第 6～11 單元",
  intro: "第 2～3 冊數學核心深度總複習！完整涵蓋比例式與連比前導、正比與反比、一元一次不等式變號陷阱、扇形弧長面積與線對稱/三視圖、統計圖表與累積相對次數、乘法公式與多項式四則、平方根與畢氏定理特殊三角形。",
  sections: [
    {
      id: "m6",
      badge: "單元 6～7",
      title: "比例式、正反比與一元一次不等式",
      boxes: [
        {
          title: "6-1 比、比例式與正反比細節",
          lines: [
            "<strong>比與比值</strong>：a : b 的比值為 a / b（b ≠ 0）；最簡整數比各項必須互質（不能有分數或小數）。",
            "<strong>比例式性質</strong>：若 a : b = c : d，則內項乘積＝外項乘積：<span class='cloze' onclick='reveal(this)'>bc = ad</span>。設比例常數 k：若 x : y = 3 : 5，可設 x = 3k, y = 5k (k ≠ 0)；若 2x = 3y，則 x : y = <span class='cloze' onclick='reveal(this)'>3 : 2</span>（反過來！）。",
            "<strong>正比</strong>：兩變數滿足 y = kx（k ≠ 0），y/x 為定值；圖形為「通過原點但不與兩軸重合的直線」。當 x 變為 2 倍時，y 也變為 2 倍。",
            "<strong>反比</strong>：兩變數滿足 xy = k（k ≠ 0），乘積為定值；圖形為雙曲線。注意陷阱：<strong>x + y = 10 既不是正比也不是反比！</strong>（如圓面積 A = πr² 與 r 也不是正比，A 與 r² 才是正比）。"
          ]
        },
        {
          title: "7-1 一元一次不等式變號與應用陷阱",
          lines: [
            "<strong>變號鐵律</strong>：不等號兩邊同加、同減任意數，或同乘除「正數」，方向不變；同乘或同除以「<span class='cloze' onclick='reveal(this)'>負數</span>」，不等號方向必須 <span class='cloze' onclick='reveal(this)'>顛倒</span>！",
            "<strong>數線圖示</strong>：包含等號（≤, ≥）畫 <span class='cloze' onclick='reveal(this)'>實心點</span>；不包含等號（&lt;, &gt;）畫 <span class='cloze' onclick='reveal(this)'>空心點</span>。",
            "<strong>中文翻譯成不等號</strong>：「至少、不小於、以上（含）」用 ≥；「至多、不超過、以下（含）」用 ≤；「超過、大於」用 &gt;；「未滿、低於、不足」用 &lt;。",
            "<strong>整數解檢查</strong>：買門票團體優惠題，常問「至少幾人買團體票比較划算」，算出 x &gt; 12.4 時，取最小整數 <span class='cloze' onclick='reveal(this)'>13</span> 人！"
          ]
        }
      ]
    },
    {
      id: "m8",
      badge: "單元 8～9",
      title: "扇形、線對稱、三視圖與統計圖表",
      boxes: [
        {
          title: "8-1 扇形弧長面積、線對稱與三視圖",
          lines: [
            "<strong>扇形公式</strong>（半徑 r、圓心角 θ）：弧長 ＝ 2πr × (θ/360)；扇形周長 ＝ <span class='cloze' onclick='reveal(this)'>弧長 ＋ 2r</span>（最常忘記加兩條半徑！）；扇形面積 ＝ πr² × (θ/360) ＝ <span class='cloze' onclick='reveal(this)'>½ × r × 弧長</span>。",
            "<strong>對稱軸數量必背</strong>：正 n 邊形有 <span class='cloze' onclick='reveal(this)'>n</span> 條對稱軸；正方形 4 條、長方形 2 條、菱形 2 條、箏形 1 條、等腰梯形 1 條、圓形無限多條、一般平行四邊形 <span class='cloze' onclick='reveal(this)'>0</span> 條！",
            "<strong>垂直平分線（中垂線）與角平分線</strong>：對稱軸必為對應點連線段的垂直平分線。",
            "<strong>三視圖</strong>：前視圖（由前往後看寬與高）、右視圖（由右往左看深與高）、上視圖（由上往下看寬與深）。"
          ]
        },
        {
          title: "9-1 統計圖表與數據（平均數・中位數・眾數）",
          lines: [
            "<strong>算術平均數</strong>：總和 ÷ 總個數（易受極端值影響）。",
            "<strong>中位數</strong>：資料必先 <span class='cloze' onclick='reveal(this)'>由小到大排列</span>！總數 N 為奇數取第 (N+1)/2 個；偶數取中間兩數平均（不易受極端值影響）。",
            "<strong>眾數</strong>：出現次數最多的資料（可能不只一個，也可能沒有）。",
            "<strong>相對與累積相對次數</strong>：相對次數 ＝ 該組次數 ÷ 總次數 × 100%；累積相對次數最後一組必等於 <span class='cloze' onclick='reveal(this)'>100%</span>；折線圖由每組「上限」對上去畫。"
          ]
        }
      ],
      diagrams: [
        {
          title: "扇形弧長公式圖解",
          caption: "計算扇形「周長」時，一定要把弧長再加上「兩條半徑 2r」，切勿只算弧長！",
          img: "./assets/math-sector-arc.png"
        },
        {
          title: "扇形面積公式圖解",
          caption: "扇形面積有兩招：已知圓心角用 πr²×(θ/360)；已知弧長時直接用 ½×r×弧長（像三角形 ½×高×底）更快！",
          img: "./assets/math-sector-area.png"
        }
      ]
    },
    {
      id: "m10",
      badge: "單元 10～11",
      title: "乘法公式、多項式四則、平方根與畢氏定理",
      boxes: [
        {
          title: "10-1 四大乘法公式與多項式四則細節",
          lines: [
            "<strong>乘法公式</strong>：(a + b)² = a² + 2ab + b²；(a - b)² = a² - 2ab + b²；(a + b)(a - b) = <span class='cloze' onclick='reveal(this)'>a² - b²</span>。",
            "<strong>變形公式秒殺</strong>：a² + b² = (a + b)² - 2ab = (a - b)² + 2ab；(a - b)² = (a + b)² - 4ab。",
            "<strong>多項式判斷禁區</strong>：未知數 x 絕對不能出現在 <span class='cloze' onclick='reveal(this)'>分母</span>（如 3/x）、<span class='cloze' onclick='reveal(this)'>根號內</span>（如 √x）或 <span class='cloze' onclick='reveal(this)'>絕對值內</span>（如 |x|）。",
            "<strong>多項式除法</strong>：缺項記得 <span class='cloze' onclick='reveal(this)'>補 0</span>；被除式 ＝ 除式 × 商式 ＋ 餘式（餘式次數必小於除式次數）。"
          ]
        },
        {
          title: "11-1 平方根與畢氏定理（商高定理）細節",
          lines: [
            "<strong>平方根雙重陷阱</strong>：① 「a 的平方根」有正負兩個 ±√a（例：16 的平方根是 ±4）；「√a」只代表 <span class='cloze' onclick='reveal(this)'>正平方根</span>（√16 = 4）。② √(a²) = <span class='cloze' onclick='reveal(this)'>|a|</span>（例：√((-5)²) = 5）。",
            "<strong>根式運算與有理化</strong>：同類方根才能相加減；分母有理化乘共軛根式，例 1/(√3 - √2) 上下同乘 <span class='cloze' onclick='reveal(this)'>(√3 + √2)</span>。",
            "<strong>畢氏定理與特殊直角三角形</strong>：兩股² 和 ＝ 斜邊²。必背畢氏數：(3,4,5)、(5,12,13)、(7,24,25)、(8,15,17)；斜邊上的高 ＝ <span class='cloze' onclick='reveal(this)'>兩股乘積 ÷ 斜邊</span>。",
            "<strong>坐標平面兩點距離</strong>：A(x₁, y₁)、B(x₂, y₂) 距離 ＝ <span class='cloze' onclick='reveal(this)'>√[(x₁-x₂)² + (y₁-y₂)²]</span>。"
          ]
        }
      ],
      diagrams: [
        {
          title: "正三角形（30°-60°-90°）高與面積公式插圖",
          caption: "邊長為 a 的正三角形：高 ＝ (√3/2)a，面積 ＝ (√3/4)a²，邊長比 1 : √3 : 2！",
          img: "./assets/math-equitri.png"
        },
        {
          title: "等腰直角三角形（45°-45°-90°）邊長比例插圖",
          caption: "45°-45°-90° 三角形三邊長比固定為 1 : 1 : √2（正方形對角線就是邊長的 √2 倍）。",
          img: "./assets/math-454590.png"
        }
      ]
    }
  ],
  quiz: [
    {
      question: "下列哪一個四邊形「不是」線對稱圖形（對稱軸數量為 0）？",
      options: [
        { prefix: "A", text: "長方形", correct: false, explanation: "長方形有 2 條對稱軸（兩組對邊中點連線）。" },
        { prefix: "B", text: "菱形", correct: false, explanation: "菱形有 2 條對稱軸（兩條對角線）。" },
        { prefix: "C", text: "等腰梯形", correct: false, explanation: "等腰梯形有 1 條對稱軸（上底與下底中點連線）。" },
        { prefix: "D", text: "一般平行四邊形", correct: true, explanation: "一般平行四邊形只是「點對稱」圖形，沒有對稱軸（0 條）。" }
      ]
    },
    {
      question: "已知一直角三角形的兩股長分別為 6 與 8，則此直角三角形「斜邊上的高」為何？",
      options: [
        { prefix: "A", text: "10", correct: false, explanation: "10 是斜邊長（6²+8²=10²），不是斜邊上的高。" },
        { prefix: "B", text: "4.8", correct: true, explanation: "面積相等：½ × 6 × 8 = ½ × 10 × h ⇒ h = 48 ÷ 10 = 4.8。" },
        { prefix: "C", text: "2.4", correct: false, explanation: "忘記乘以 2 或多除以 2 了。" },
        { prefix: "D", text: "7", correct: false, explanation: "無法直接取兩股平均。" }
      ]
    },
    {
      question: "若 a = -7，則單純計算 √(a²) 的結果為何？",
      options: [
        { prefix: "A", text: "-7", correct: false, explanation: "根號開出來恆為非負數，不可為 -7。" },
        { prefix: "B", text: "±7", correct: false, explanation: "「49 的平方根」才是 ±7；符號 √49 只代表正平方根。" },
        { prefix: "C", text: "7", correct: true, explanation: "√((-7)²) = |-7| = 7。" },
        { prefix: "D", text: "49", correct: false, explanation: "忘記開根號了，√49 = 7。" }
      ]
    },
    {
      question: "解不等式 -3x + 5 ≤ 14，下列哪一個步驟正確？",
      options: [
        { prefix: "A", text: "x ≤ -3", correct: false, explanation: "兩邊同除以 -3 時，不等號方向忘記顛倒！" },
        { prefix: "B", text: "x ≥ -3", correct: true, explanation: "-3x ≤ 9，同除以負數 -3 要變號，得 x ≥ -3。" },
        { prefix: "C", text: "x ≥ 3", correct: false, explanation: "9 ÷ (-3) = -3，正負號算錯。" },
        { prefix: "D", text: "x ≤ 3", correct: false, explanation: "負號與變號都出錯。" }
      ]
    }
  ],
  hanlin: [
    "比與比例式、一元一次不等式",
    "線對稱與三視圖、統計圖表與統計數據＋統計資料處理",
    "乘法公式與多項式、平方根與畢氏定理"
  ]
};

// ============================================================================
// 1/5 (二) 英文 第 5～8 單元（超詳細深度複習版）
// ============================================================================
window.LESSONS["01-05"] = {
  date: "1/5 (二)",
  subj: "英文",
  unit: "第 5～8 單元",
  intro: "第 2～3 冊英文進階文法深度總複習！完整涵蓋過去簡單式與複合不定代名詞、感官/連綴動詞與從屬連接詞、過去進行式、不定詞 vs. 動名詞（含意義不同必背動詞）、虛主詞/虛受詞 it、指示方位與四大「花費」動詞、未來式（will vs. be going to）。",
  sections: [
    {
      id: "e5",
      badge: "單元 5～6",
      title: "過去式、連接詞、複合不定代名詞、感官與連綴動詞",
      boxes: [
        {
          title: "5-1 過去式與複合不定代名詞細節",
          lines: [
            "<strong>過去式關鍵時間副詞</strong>：yesterday, last night/week, ... ago, in 2020, this morning（若已過去）。不規則變化必背：read-read-read、cost-cost-cost、put-put-put、teach-taught、catch-caught、buy-bought、bring-brought。",
            "<strong>複合不定代名詞（everyone, someone, anyone, nobody, everything, nothing）</strong>：當主詞時動詞永遠用 <span class='cloze' onclick='reveal(this)'>單數</span>（Everyone is here.）；形容詞修飾它們必須放 <span class='cloze' onclick='reveal(this)'>後面</span>（something <span class='cloze' onclick='reveal(this)'>special</span>、nothing wrong）！",
            "<strong>交通工具寫法對比</strong>：take a bus / ride a bike / drive a car（動詞片語）vs. <span class='cloze' onclick='reveal(this)'>by bus / by bike / on foot</span>（介系詞片語，注意 by 後面不加 a/the！）；in a car / on a bus（有加冠詞時用 in/on）。"
          ]
        },
        {
          title: "6-1 天氣問答、從屬連接詞、both/and 與感官/連綴動詞",
          lines: [
            "<strong>問天氣</strong>：How is the weather? = What is the weather <span class='cloze' onclick='reveal(this)'>like</span>?；rain/snow 可當動詞或不可數名詞（It rains a lot. = There is a lot of rain. = It is rainy.）。",
            "<strong>連接詞禁忌</strong>：<span class='cloze' onclick='reveal(this)'>because 和 so</span> 絕不同時出現在同一句；when / before / after 引導時間副詞子句若表未來，子句用 <span class='cloze' onclick='reveal(this)'>現在式</span> 代替未來式。",
            "<strong>感官動詞</strong>（see, watch, look at, hear, listen to, feel）＋ 受詞 ＋ <span class='cloze' onclick='reveal(this)'>原形 V（事實）或 V-ing（正在進行）</span>。",
            "<strong>連綴動詞</strong>（look, sound, smell, taste, feel, become, get）＋ <span class='cloze' onclick='reveal(this)'>形容詞</span>（不可用副詞！）；接名詞要加 <span class='cloze' onclick='reveal(this)'>like</span>（It tastes like chicken.）。"
          ]
        }
      ]
    },
    {
      id: "e7",
      badge: "單元 7～8",
      title: "過去進行式、不定詞與動名詞、虛受詞、花費與未來式",
      boxes: [
        {
          title: "7-1 過去進行式、不定詞 vs. 動名詞 & 虛受詞 it",
          lines: [
            "<strong>過去進行式（was/were + V-ing）</strong>：表過去「某一特定時間點正在進行」的動作（At 8:00 last night, I was studying.），常與 when 引導的過去式短動作連用。",
            "<strong>只接 V-ing 的動詞</strong>：enjoy, <span class='cloze' onclick='reveal(this)'>practice</span>, finish, mind, keep, avoid, give up, feel like, look forward to（這裡的 to 是介系詞，後必接 V-ing！）。",
            "<strong>接 to V 與 V-ing 意義不同（必考！）</strong>：stop + V-ing（停止做某事）vs. stop + to V（停下來去做另一件事）；remember/forget + V-ing（記得/忘記做過）vs. + to V（記得/忘記要去做）；try + V-ing（試試看）vs. try + to V（努力嘗試）。",
            "<strong>虛主詞與虛受詞 it</strong>：It is + adj. + (for/of 人) + to V（個性形容詞如 kind, nice, smart 用 <span class='cloze' onclick='reveal(this)'>of</span>，事物形容詞如 easy, hard 用 <span class='cloze' onclick='reveal(this)'>for</span>）；find / think / make + <span class='cloze' onclick='reveal(this)'>it</span> + adj. + to V。"
          ]
        },
        {
          title: "8-1 指示方位、四大「花費」動詞與未來式",
          lines: [
            "<strong>指示方位</strong>：go straight（直走）、turn left/right（左/右轉）、on the corner of A and B（在A與B轉角）、across from（在對面）、between A and B（在兩者之間）。",
            "<strong>未來式細節</strong>：will + 原V（臨時決定/推測）vs. be going to + 原V（事先計畫/有跡象）。來去動詞（go, come, leave, arrive）可用「現在進行式」表即將發生的未來（I am leaving tomorrow.）。",
            "<strong>There will be / There is going to be</strong>：表示「未來將會有…」，同樣絕不可用 There will have！"
          ]
        }
      ],
      tables: [
        {
          title: "四大「花費（時間/金錢）」動詞比較總表（必考！）",
          headers: ["動詞", "主詞", "後方接法與必考介系詞", "例句"],
          rows: [
            ["spend (spent)", "人", "人 + spend + 時間/金錢 + (in) V-ing / on N", "I spent two hours (in) reading it."],
            ["take (took)", "It / 事物", "It + takes + 人 + 時間 + to V", "It took me 2 hours to finish it."],
            ["cost (cost)", "It / 事物", "事物 + costs + 人 + 金錢（絕不能花時間！）", "The bike cost him NT$5,000."],
            ["pay (paid)", "人", "人 + pay + (金錢) + for + 物品", "She paid 200 dollars for the book."]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "It ____ me two hours to finish my math homework last night.",
      options: [
        { prefix: "A", text: "spent", correct: false, explanation: "spend 的主詞必須是「人」，不能用虛主詞 It。" },
        { prefix: "B", text: "cost", correct: false, explanation: "cost 只能用來花「金錢」，不能花「時間（two hours）」。" },
        { prefix: "C", text: "paid", correct: false, explanation: "pay 主詞是人，且後接金錢 + for 物品。" },
        { prefix: "D", text: "took", correct: true, explanation: "句型 It took + 人 + 時間 + to V，完全正確！" }
      ]
    },
    {
      question: "Is there ____ in today's newspaper? You look so surprised.",
      options: [
        { prefix: "A", text: "special anything", correct: false, explanation: "修飾複合不定代名詞時，形容詞必須放在「後面」。" },
        { prefix: "B", text: "anything special", correct: true, explanation: "疑問句用 anything，且形容詞 special 置於不定代名詞之後。" },
        { prefix: "C", text: "special something", correct: false, explanation: "位置顛倒，且一般疑問句常用 anything。" },
        { prefix: "D", text: "nothing special", correct: false, explanation: "語意是問「有什麼特別的嗎」，且與 surprised 語境不合。" }
      ]
    },
    {
      question: "When I walked into the classroom, I saw Kevin ____ a comic book.",
      options: [
        { prefix: "A", text: "to read", correct: false, explanation: "主動語態下，感官動詞 see 後面不能接不定詞 to V。" },
        { prefix: "B", text: "reading", correct: true, explanation: "感官動詞 see + 受詞 + V-ing，強調「看見正在進行的動作」。" },
        { prefix: "C", text: "reads", correct: false, explanation: "受詞補語不能使用第三人稱單數現在式。" },
        { prefix: "D", text: "was reading", correct: false, explanation: "前面已有動詞 saw，後面受詞補語不能再出現 be 動詞 was。" }
      ]
    },
    {
      question: "It is very kind ____ you to help the old man cross the busy street.",
      options: [
        { prefix: "A", text: "for", correct: false, explanation: "kind 是形容「人的性格特質」，應用介系詞 of。" },
        { prefix: "B", text: "of", correct: true, explanation: "虛主詞句型中，形容人品格（kind, nice, smart, foolish）固定搭配 of。" },
        { prefix: "C", text: "to", correct: false, explanation: "此句型不用 to you。" },
        { prefix: "D", text: "with", correct: false, explanation: "介系詞搭配錯誤。" }
      ]
    }
  ],
  hanlin: [
    "Level 1：其他生活常用文法／題組",
    "Level 2：文法單元 5（介系詞）",
    "Level 3：文法單元 9（動名詞與不定詞）"
  ]
};

// ============================================================================
// 1/6 (三) 生物 第 6～9 單元（超詳細深度複習版＋3 張插圖＋2 張圖解）
// ============================================================================
window.LESSONS["01-06"] = {
  date: "1/6 (三)",
  subj: "生物",
  unit: "第 6～9 單元",
  intro: "第二冊（七下）生物全細節深度總複習！完整涵蓋染色體與細胞/減數分裂、無性與有性生殖、人類與開花植物生殖、孟德爾遺傳法則與人類性聯遺傳、突變與生技、生物分類五界特徵與化石演替、以及生態系交互作用與能量/物質循環。",
  sections: [
    {
      id: "b6",
      badge: "單元 6～7",
      title: "細胞分裂與減數分裂、生殖、遺傳法則與生物技術",
      boxes: [
        {
          title: "6-1 染色體、細胞分裂 vs. 減數分裂",
          lines: [
            "<strong>染色體與同源染色體</strong>：體細胞染色體成對（2n，人類 46 條＝23 對），成對且大小形狀相同的稱「同源染色體」（一條來自父、一條來自母）；配子染色體不成對（n，人類 23 條）。",
            "<strong>無性生殖（經細胞分裂，保留親代特徵）</strong>：分裂生殖（草履蟲、細菌）、出芽生殖（酵母菌、水螅）、斷裂生殖（渦蟲、海星）、孢子繁殖（黴菌、蕈類、蕨類）、營養器官繁殖（馬鈴薯塊莖、甘藷塊根、落地生根葉）。"
          ]
        },
        {
          title: "6-2 人類與開花植物的有性生殖細節",
          lines: [
            "<strong>動物生殖比較</strong>：體外受精多為卵生（魚類、兩生類，卵數多）；體內受精卵生（爬蟲類、鳥類，有卵殼保護與 <span class='cloze' onclick='reveal(this)'>卵白/卵黃</span> 提供養分）；胎生（多數哺乳類，胚胎在子宮透過 <span class='cloze' onclick='reveal(this)'>胎盤</span> 與臍帶從母體獲得養分，母子血液不直接相通！）。",
            "<strong>開花植物有性生殖</strong>：雄蕊花藥產生花粉（內含精細胞）；落於雌蕊柱頭後長出 <span class='cloze' onclick='reveal(this)'>花粉管</span> 送精細胞進入胚珠受精（不需水為媒介！）。受精後，<span class='cloze' onclick='reveal(this)'>胚珠</span> 發育成種子，<span class='cloze' onclick='reveal(this)'>子房</span> 發育成果實（故 1 顆桃子有 1 顆種子＝子房內只有 1 個胚珠）。"
          ]
        },
        {
          title: "7-1 孟德爾遺傳法則、血型與人類性聯遺傳",
          lines: [
            "<strong>顯性與隱性</strong>：TT × tt 子代全為 Tt（表現顯性）；Tt × Tt 子代基因型比例為 <span class='cloze' onclick='reveal(this)'>1 : 2 : 1</span>（TT:Tt:tt），表現型比例為 <span class='cloze' onclick='reveal(this)'>3 : 1</span>（顯:隱）。",
            "<strong>ABO 血型（複等位基因）</strong>：Iᴬ = Iᴮ &gt; i。A 型（IᴬIᴬ 或 Iᴬi）、B 型（IᴮIᴮ 或 Iᴮi）、AB 型（IᴬIᴮ）、O 型（ii）。若父母為 A 型(Iᴬi) 與 B 型(Iᴮi)，生出 O 型小孩的機率為 <span class='cloze' onclick='reveal(this)'>1/4</span>！",
            "<strong>性別決定</strong>：男性性染色體 <span class='cloze' onclick='reveal(this)'>XY</span>、女性 <span class='cloze' onclick='reveal(this)'>XX</span>；生男生女機率永遠各 1/2，由父親精子帶 X 或 Y 決定。",
            "<strong>性聯遺傳（紅綠色盲、血友病）</strong>：隱性致病基因位於 <span class='cloze' onclick='reveal(this)'>X 染色體</span> 上（Y 上無對應基因），男性只要唯一一條 X 異常即發病，故男性患病率遠高於女性；若媽媽色盲（XᵃXᵃ），兒子 <span class='cloze' onclick='reveal(this)'>100%</span> 患病！"
          ]
        },
        {
          title: "7-2 突變與現代生物技術",
          lines: [
            "<strong>突變性質</strong>：體細胞突變不會遺傳給子代，唯有 <span class='cloze' onclick='reveal(this)'>生殖細胞</span>（精子/卵）突變才會遺傳；突變大多有害，極少數有利（提供演化材料）。",
            "<strong>生物技術區分</strong>：① <strong>複製動物（如桃莉羊）</strong>：無性生殖，取體細胞核植入去核卵細胞，基因與「提供細胞核者」完全相同；② <strong>基因轉殖</strong>：將特定基因（如人類胰島素基因）殖入細菌中大量生產胰島素。"
          ]
        }
      ],
      tables: [
        {
          title: "細胞分裂 vs. 減數分裂終極對照表（必考！）",
          headers: ["比較項目", "細胞分裂（體細胞）", "減數分裂（產生配子）"],
          rows: [
            ["染色體複製次數", "1 次", "1 次（絕不是 2 次！）"],
            ["細胞分裂次數", "1 次", "2 次（同源染色體分離→姊妹染色分體分離）"],
            ["產生子細胞數目", "2 個", "4 個"],
            ["子細胞染色體數", "維持 2n（與母細胞相同）", "減半為 n（不成對）"],
            ["功能", "生長、修補、無性生殖", "產生精子和卵（有性生殖）"]
          ]
        }
      ]
    },
    {
      id: "b8",
      badge: "單元 8～9",
      title: "生物分類五界、古生物化石與生態系物質循環",
      boxes: [
        {
          title: "8-1 生物命名與分類階層",
          lines: [
            "<strong>二名法（林奈，拉丁文斜體）</strong>：<span class='cloze' onclick='reveal(this)'>屬名</span>（首字大寫名詞）＋ <span class='cloze' onclick='reveal(this)'>種小名</span>（全小寫形容詞）。例：<i>Homo sapiens</i>；同種定義：自然狀況下能交配並產生「具生殖能力後代」（馬與驢交配生的騾不具生殖能力，故馬驢不同種）。",
            "<strong>七大分類階層</strong>：界 → 門 → 綱 → 目 → 科 → 屬 → 種（越往下親緣越近、共同特徵越多；同「屬」必同「科、目、綱、門、界」）。"
          ]
        },
        {
          title: "8-2 五界分類核心特徵（最愛考！）",
          lines: [
            "<strong>① 原核生物界</strong>（細菌、藍綠菌）：唯一 <span class='cloze' onclick='reveal(this)'>無細胞核膜</span>（遺傳物質散在細胞質），多為單細胞，藍綠菌可行光合作用。",
            "<strong>② 原生生物界</strong>（藻類、原生動物如草履蟲/變形蟲、黏菌）：真核，構造簡單（含單細胞及多細胞海帶/昆布，注意海帶不是植物！）。",
            "<strong>③ 真菌界</strong>（酵母菌、黴菌、蕈類）：真核、有細胞壁（幾丁質）、<strong>無葉綠體</strong>、行異營吸收（生態系分解者）；注意：<span class='cloze' onclick='reveal(this)'>酵母菌</span> 為單細胞、無菌絲、行出芽生殖。",
            "<strong>④ 植物界</strong>：蘚苔（無維管束、無根莖葉分化，靠擴散）→ 蕨類（有維管束、羽狀複葉、背面孢子囊堆）→ 裸子（有毬果、無花與果實，種子裸露：松杉柏蘇鐵銀杏）→ 被子（開花結果，單子葉平行脈/3倍數花瓣 vs. 雙子葉網狀脈/4或5倍數）。",
            "<strong>⑤ 動物界</strong>：無脊椎（刺絲胞/扁形/軟體/環節/節肢動物如昆蟲蜘蛛螃蟹，數量最多！）vs. 脊椎動物（魚類→兩生類→爬蟲類→鳥類→哺乳類；內溫動物僅 <span class='cloze' onclick='reveal(this)'>鳥類與哺乳類</span>）。"
          ]
        },
        {
          title: "9-1 生態系交互作用、能量金字塔與碳/氮循環",
          lines: [
            "<strong>生物間交互作用</strong>：互利共生（豆科根瘤菌、海葵與小丑魚）、寄生（菟絲子、跳蚤）、競爭（同種或不同種搶資源）、捕食。",
            "<strong>能量流動（單向不循環）</strong>：太陽能是最終來源；每往上一層只傳遞約 <span class='cloze' onclick='reveal(this)'>10%</span>，90% 以熱能散失，故食物鏈通常不超過 4～5 階；但重金屬／戴奧辛「生物放大作用」越高級消費者濃度越 <span class='cloze' onclick='reveal(this)'>高</span>！",
            "<strong>碳與氮循環</strong>：碳靠 <span class='cloze' onclick='reveal(this)'>光合作用</span> 固定進生物體，靠呼吸與燃燒釋回大氣；空氣中氮氣 (N₂) 須靠 <span class='cloze' onclick='reveal(this)'>固氮細菌</span>（如根瘤菌）與閃電轉成含氮物質才能被植物吸收。"
          ]
        }
      ],
      diagrams: [
        {
          title: "植物界四大類群演化順序插圖",
          caption: "演化順序：蘚苔（無維管束）→ 蕨類（有維管束、孢子）→ 裸子（種子無果實）→ 被子（開花有果實，現今最繁盛）。",
          img: "./assets/bio-plants.jpg"
        },
        {
          title: "裸子植物（蘇鐵與毬果）特徵插圖",
          caption: "裸子植物不開花、也沒有子房包覆，因此沒有果實，種子直接裸露在毬果的鱗片上。",
          img: "./assets/bio-gymnosperm.png"
        },
        {
          title: "脊椎動物五大綱分類與特徵插圖",
          caption: "兩生類（蛙/蠑螈）皮膚濕潤無鱗片、體外受精；爬蟲類（龜/蛇/蜥蜴）有鱗片或骨板防失水、體內受精。",
          img: "./assets/bio-vertebrates.jpg"
        },
        {
          title: "開花植物受精發育圖 ＆ 生態系能量金字塔",
          caption: "必考：1 個子房 → 1 個果實；子房內有 N 個受精胚珠 → N 顆種子。能量逐層散失（約剩 10%），但重金屬毒素逐層累積變濃！",
          svg: `<svg viewBox="0 0 640 165" width="620" height="165" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="305" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="20" y="28" font-size="13" font-weight="bold" fill="#1e293b">花的構造與受精後發育</text>
            <path d="M105,135 Q70,135 72,95 Q75,70 95,62 L95,42 L115,42 L115,62 Q135,70 138,95 Q140,135 105,135 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <circle cx="105" cy="95" r="10" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
            <circle cx="105" cy="117" r="10" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
            <text x="152" y="65" font-size="11" fill="#475569">柱頭（接花粉→長花粉管）</text>
            <text x="152" y="95" font-size="11" font-weight="bold" fill="#d97706">子房壁 → 發育成「果實」</text>
            <text x="152" y="122" font-size="11" font-weight="bold" fill="#16a34a">胚珠 → 發育成「種子」</text>

            <rect x="325" y="8" width="307" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="338" y="28" font-size="13" font-weight="bold" fill="#1e293b">能量金字塔（每層遞減為 10%）</text>
            <polygon points="440,42 405,72 475,72" fill="#fee2e2" stroke="#dc2626"/>
            <text x="415" y="65" font-size="10" font-weight="bold" fill="#991b1b">三級 (0.1%)</text>
            <polygon points="405,74 375,104 505,104 475,74" fill="#ffedd5" stroke="#ea580c"/>
            <text x="405" y="95" font-size="10" font-weight="bold" fill="#9a3412">初/次級消費者 (1%～10%)</text>
            <polygon points="375,106 345,136 535,136 505,106" fill="#dcfce7" stroke="#16a34a"/>
            <text x="398" y="127" font-size="11" font-weight="bold" fill="#166534">生產者（總能量最多 100%）</text>
            <text x="542" y="70" font-size="10" fill="#dc2626" font-weight="bold">毒素濃度</text>
            <text x="542" y="84" font-size="10" fill="#dc2626" font-weight="bold">越往上越高↑</text>
          </svg>`
        }
      ]
    }
  ],
  quiz: [
    {
      question: "果農在品嚐一顆水蜜桃時，發現裡面只有 1 顆種子；而吃番茄時裡面有許多種子。這代表水蜜桃與番茄的差異為何？",
      options: [
        { prefix: "A", text: "水蜜桃的子房內只有 1 個胚珠；番茄的子房內有許多胚珠", correct: true, explanation: "胚珠發育成種子、子房發育成果實，所以種子數量＝受精後的胚珠數量。" },
        { prefix: "B", text: "水蜜桃是由 1 個子房發育；番茄是由許多子房聚生而成", correct: false, explanation: "番茄是單一子房內含多個胚珠。" },
        { prefix: "C", text: "水蜜桃屬於裸子植物；番茄屬於被子植物", correct: false, explanation: "兩者皆有果實包覆種子，都是被子植物。" },
        { prefix: "D", text: "水蜜桃行無性生殖；番茄行有性生殖", correct: false, explanation: "有種子代表兩者皆經過受精（有性生殖）。" }
      ]
    },
    {
      question: "一對夫婦的血型分別為 A 型與 B 型，且兩人皆帶有隱性基因 i（基因型為 Iᴬi 與 Iᴮi）。他們生下一個 O 型血型男孩的機率為何？",
      options: [
        { prefix: "A", text: "1/4", correct: false, explanation: "生出 O 型（ii）的機率是 1/4，但題目還要求是「男孩」（機率 1/2），必須相乘！" },
        { prefix: "B", text: "1/8", correct: true, explanation: "生出 O 型（ii）機率 1/4 × 生出男孩機率 1/2 = 1/8。" },
        { prefix: "C", text: "1/2", correct: false, explanation: "機率計算錯誤。" },
        { prefix: "D", text: "0", correct: false, explanation: "兩人都帶有 i 基因，是有可能生出 O 型（ii）小孩的。" }
      ]
    },
    {
      question: "下列哪一種生物的細胞內「沒有細胞核膜」（屬於原核生物界）？",
      options: [
        { prefix: "A", text: "酵母菌", correct: false, explanation: "酵母菌屬於真菌界，是真核生物（有核膜）。" },
        { prefix: "B", text: "草履蟲", correct: false, explanation: "草履蟲屬於原生生物界，是真核生物。" },
        { prefix: "C", text: "大腸桿菌", correct: true, explanation: "細菌與藍綠菌屬於原核生物界，遺傳物質直接散在細胞質中，沒有核膜。" },
        { prefix: "D", text: "青黴菌", correct: false, explanation: "青黴菌屬於真菌界，有細胞核。" }
      ]
    },
    {
      question: "關於細胞分裂與減數分裂的比較，下列何者正確？",
      options: [
        { prefix: "A", text: "細胞分裂複製 1 次，減數分裂複製 2 次", correct: false, explanation: "兩者染色體都只「複製 1 次」，差別在分裂次數（1 次 vs. 2 次）。" },
        { prefix: "B", text: "減數分裂產生的子細胞染色體為不成對（n）", correct: true, explanation: "減數分裂複製 1 次卻分裂 2 次，最後形成 4 個染色體減半（不成對）的配子。" },
        { prefix: "C", text: "人類受傷時傷口癒合是透過減數分裂", correct: false, explanation: "體細胞修補與生長是靠「細胞分裂」。" },
        { prefix: "D", text: "植物產生孢子與花粉都是透過細胞分裂", correct: false, explanation: "配子或減數孢子的形成需透過減數分裂使染色體減半。" }
      ]
    }
  ],
  hanlin: [
    "生物第二冊：第 7 章 生殖 ～ 第 12 章 環境保護與生態平衡（全勾）"
  ]
};

// ============================================================================
// 1/7 (四) 地理 第 1～4 單元（超詳細深度複習版＋插圖）
// ============================================================================
window.LESSONS["01-07"] = {
  date: "1/7 (四)",
  subj: "地理",
  unit: "第 1～4 單元",
  intro: "臺灣地理全細節深度總複習！完整涵蓋經緯度與時區換算、地圖比例尺與等高線判讀、臺灣位置海岸與離島成因、五大地形與氣候水文（季風地形雨與荒溪型河川）、臺灣人口結構與一二三級產業區域發展。",
  sections: [
    {
      id: "g1",
      badge: "單元 1～2",
      title: "經緯度時區、等高線地形圖與臺灣地形・海岸・離島",
      boxes: [
        {
          title: "1-1 經緯度、時區換算與比例尺細節",
          lines: [
            "<strong>緯度（橫線，分南北）</strong>：0° 赤道；23.5°N 北回歸線（太陽直射最北界，過嘉義水上、花蓮瑞穗）；66.5°N 北極圈（夏至永晝、冬至永夜）。",
            "<strong>經度（直線，分東西）</strong>：0° 本初經線（過英國倫敦格林威治）；180° 國際換日線（由西向東跨過要減 1 天，由東向西跨過要加 1 天）。",
            "<strong>時區計算鐵律</strong>：地球每小時轉 <span class='cloze' onclick='reveal(this)'>15°</span>（360°÷24h），<strong>東邊時間較早（＋），西邊較晚（－）</strong>；臺灣位於東八區（120°E）。",
            "<strong>比例尺比較</strong>：比例尺＝圖上距離 ÷ 實際距離；比例尺越 <span class='cloze' onclick='reveal(this)'>大</span>，涵蓋範圍越 <span class='cloze' onclick='reveal(this)'>小</span>、內容越 <span class='cloze' onclick='reveal(this)'>詳細</span>（例：1/5,000 &gt; 1/50,000）。"
          ]
        },
        {
          title: "1-2 等高線地形判讀與臺灣五大地形",
          lines: [
            "<strong>等高線判讀</strong>：等高線越 <span class='cloze' onclick='reveal(this)'>密集</span> 坡度越陡，越稀疏越緩；等高線向「高處」凸出為 <span class='cloze' onclick='reveal(this)'>河谷</span>（高谷），向「低處」凸出為 <span class='cloze' onclick='reveal(this)'>山脊</span>。",
            "<strong>臺灣板塊與五大地形</strong>：歐亞板塊與菲律賓海板塊碰撞隆起；五大山脈（雪山、中央、玉山〔最高 3952m〕、阿里山、海岸山脈）；盆地（臺北、臺中、埔里）；台地（林口、桃園、八卦）；平原（嘉南最大、蘭陽、屏東、花東縱谷）；丘陵（竹苗）。"
          ]
        },
        {
          title: "2-1 臺灣四大海岸線與離島成因（必背！）",
          lines: [
            "<strong>四大海岸</strong>：北部（<span class='cloze' onclick='reveal(this)'>岬灣海岸</span>，岩岸多良港如基隆港、野柳女王頭海蝕平台）；西部（<span class='cloze' onclick='reveal(this)'>沙岸</span>，平直多沙洲潟湖如七股潟湖、布袋鹽田）；東部（<span class='cloze' onclick='reveal(this)'>斷層海岸</span>，坡陡水深如清水斷崖、花蓮港）；南部（<span class='cloze' onclick='reveal(this)'>珊瑚礁海岸</span>，墾丁）。",
            "<strong>離島三大成因</strong>：① <strong>火山島</strong>（<span class='cloze' onclick='reveal(this)'>澎湖群島〔玄武岩〕、綠島、蘭嶼、龜山島</span>）；② <strong>珊瑚礁島</strong>（<span class='cloze' onclick='reveal(this)'>小琉球</span>、東沙島、太平島）；③ <strong>大陸島</strong>（<span class='cloze' onclick='reveal(this)'>金門、馬祖〔花崗岩〕</span>，因海平面上升與大陸分離）。"
          ]
        }
      ]
    },
    {
      id: "g3",
      badge: "單元 3～4",
      title: "臺灣氣候水文、人口結構與產業區域發展",
      boxes: [
        {
          title: "3-1 臺灣氣候特徵與季風降水型態",
          lines: [
            "<strong>氣候分區</strong>：北回歸線（23.5°N）以北為 <span class='cloze' onclick='reveal(this)'>副熱帶季風氣候</span>，以南為 <span class='cloze' onclick='reveal(this)'>熱帶季風氣候</span>；受高度影響，高山區呈垂直氣候變化（每上升 1000 公尺降溫約 6°C）。",
            "<strong>降水季節分布差異（必考！）</strong>：北部（基隆/宜蘭）因冬季東北季風迎風面，呈現「<span class='cloze' onclick='reveal(this)'>全年有雨</span>」；中南部（臺中/高雄/屏東）因中央山脈阻擋東北季風，位於背風側，呈現「<span class='cloze' onclick='reveal(this)'>夏雨冬乾</span>」（夏季靠西南季風與颱風降雨）。",
            "<strong>四大降水類型</strong>：地形雨（東北季風撞山）、對流雨（夏季午後西北雨）、鋒面雨（5～6 月梅雨）、颱風雨（7～9 月）。"
          ]
        },
        {
          title: "3-2 臺灣水文特徵與水資源利用",
          lines: [
            "<strong>河川四大特徵</strong>：受中央山脈南北縱貫影響，河川多 <span class='cloze' onclick='reveal(this)'>東西向</span> 分流、長度短、坡陡流急、含沙量大、流量季節變化大（屬 <span class='cloze' onclick='reveal(this)'>荒溪型河川</span>，不利航運，最長為濁水溪、流域面積最大為高屏溪）。",
            "<strong>水庫與地下水</strong>：因夏雨冬乾易乾旱，故中南部多建水庫（曾文水庫最大）；西南沿海超抽地下水導致 <span class='cloze' onclick='reveal(this)'>地層下陷</span> 與土壤鹽化。"
          ]
        },
        {
          title: "4-1 人口結構、移居與三大產業區域發展",
          lines: [
            "<strong>人口轉型與扶養比</strong>：臺灣目前出生率低（少子化）、壽命延長，已邁入「高齡社會」（65 歲以上 ≥ 14%），朝「超高齡社會」（≥ 20%）邁進，導致 <span class='cloze' onclick='reveal(this)'>扶養比</span>（〔幼年＋老年〕÷ 壯年 15～64 歲 × 100%）持續上升。",
            "<strong>產業與區域分工</strong>：一級農業走向精緻農業與休閒觀光；二級工業以科學園區（竹科、中科、南科）高科技半導體為主；北部（臺北）為政經金融資訊中心，中部為精密機械與農產中心，南部（高雄）為重工業與海運樞紐，東部發展觀光與有機農業。"
          ]
        }
      ],
      diagrams: [
        {
          title: "臺灣冬季東北季風與中央山脈地形雨插圖",
          caption: "冬季東北季風被中央山脈擋住，迎風面（基隆、宜蘭）濕冷多雨；背風面（高雄、屏東）乾燥晴朗，形成「夏雨冬乾」！",
          img: "./assets/geo-monsoon.jpg"
        },
        {
          title: "等高線山谷 vs. 山脊判讀 ＆ 臺灣季風迎背風圖",
          caption: "等高線口訣：向「高」處凸出是河「谷」（高谷），向「低」處凸出是山脊。",
          svg: `<svg viewBox="0 0 640 165" width="620" height="165" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="305" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="20" y="28" font-size="13" font-weight="bold" fill="#1e293b">等高線：河谷 vs. 山脊</text>
            <path d="M40,130 Q95,60 150,130" fill="none" stroke="#0284c7" stroke-width="2"/>
            <path d="M55,140 Q95,85 135,140" fill="none" stroke="#0284c7" stroke-width="2"/>
            <line x1="95" y1="65" x2="95" y2="145" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 2"/>
            <text x="68" y="55" font-size="11" font-weight="bold" fill="#0369a1">300m(高)</text>
            <text x="48" y="152" font-size="11" font-weight="bold" fill="#0369a1">向高處凸＝河谷</text>

            <path d="M180,55 Q235,125 290,55" fill="none" stroke="#d97706" stroke-width="2"/>
            <path d="M195,45 Q235,100 275,45" fill="none" stroke="#d97706" stroke-width="2"/>
            <text x="205" y="138" font-size="11" font-weight="bold" fill="#92400e">100m(低)</text>
            <text x="190" y="152" font-size="11" font-weight="bold" fill="#92400e">向低處凸＝山脊</text>

            <rect x="325" y="8" width="307" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="338" y="28" font-size="13" font-weight="bold" fill="#1e293b">冬季東北季風與中央山脈</text>
            <polygon points="445,135 480,55 515,135" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="458" y="148" font-size="11" font-weight="bold" fill="#166534">中央山脈</text>
            <path d="M590,65 L525,85" stroke="#2563eb" stroke-width="2.5"/>
            <polygon points="525,85 536,88 532,78" fill="#2563eb"/>
            <text x="530" y="60" font-size="11" font-weight="bold" fill="#1e40af">東北季風</text>
            <text x="520" y="112" font-size="11" fill="#2563eb">北/東迎風雨多</text>
            <text x="342" y="105" font-size="11" font-weight="bold" fill="#d97706">中南部背風側</text>
            <text x="342" y="122" font-size="11" fill="#92400e">夏雨冬乾</text>
          </svg>`
        }
      ]
    }
  ],
  quiz: [
    {
      question: "臺灣（東八區，120°E）在 1 月 7 日晚上 8 點時，位於英國倫敦（零時區，0°）的時間為何？",
      options: [
        { prefix: "A", text: "1 月 7 日中午 12 點", correct: true, explanation: "120° ÷ 15° = 8 小時，倫敦在臺灣西邊，時間較晚，20:00 - 8 小時 = 1 月 7 日中午 12:00。" },
        { prefix: "B", text: "1 月 8 日凌晨 4 點", correct: false, explanation: "東邊時間才比較快，往西要「減」時差，不能加。" },
        { prefix: "C", text: "1 月 7 日下午 2 點", correct: false, explanation: "時差計算錯誤（120° 差 8 小時而非 6 小時）。" },
        { prefix: "D", text: "1 月 6 日晚上 12 點", correct: false, explanation: "減過頭了，20 - 8 = 12，還在同一天。" }
      ]
    },
    {
      question: "下列臺灣離島與其地質成因的配對，何者「錯誤」？",
      options: [
        { prefix: "A", text: "澎湖群島：火山島（玄武岩）", correct: false, explanation: "配對正確。" },
        { prefix: "B", text: "金門與馬祖：大陸島（花崗岩）", correct: false, explanation: "配對正確，因海平面上升與大陸分離形成。" },
        { prefix: "C", text: "小琉球：珊瑚礁島", correct: false, explanation: "配對正確，臺灣本島附近唯一的珊瑚礁島。" },
        { prefix: "D", text: "蘭嶼與綠島：大陸島", correct: true, explanation: "蘭嶼、綠島、龜山島、澎湖皆為「火山島」，不是大陸島。" }
      ]
    },
    {
      question: "臺灣南部（如高雄、屏東）在冬季時雨量明顯偏少、呈現「夏雨冬乾」，最主要的原因為何？",
      options: [
        { prefix: "A", text: "冬季位於東北季風的迎風面", correct: false, explanation: "迎風面應該會下雨（如基隆、宜蘭），南部是背風面。" },
        { prefix: "B", text: "冬季受中央山脈阻擋，位於東北季風的背風側", correct: true, explanation: "中央山脈擋住東北季風水氣，導致中南部冬季乾燥少雨。" },
        { prefix: "C", text: "夏季沒有西南季風與颱風經過", correct: false, explanation: "南部夏季雨水主要就是靠西南季風與颱風。" },
        { prefix: "D", text: "緯度高於北回歸線，終年受副熱帶高壓籠罩", correct: false, explanation: "高雄、屏東位於北回歸線以南（熱帶）。" }
      ]
    },
    {
      question: "某地區 0～14 歲幼年人口占 15%，15～64 歲壯年人口占 65%，65 歲以上老年人口占 20%。請問該地區目前的「扶養比」約為多少？",
      options: [
        { prefix: "A", text: "35%", correct: false, explanation: "扶養比的分母是「壯年人口（65%）」，不是總人口（100%）。" },
        { prefix: "B", text: "53.8%", correct: true, explanation: "扶養比 ＝ (15% + 20%) ÷ 65% × 100% ＝ 35 ÷ 65 × 100% ≈ 53.8%。" },
        { prefix: "C", text: "30.7%", correct: false, explanation: "忘記把幼年人口（15%）加進分子了。" },
        { prefix: "D", text: "23.1%", correct: false, explanation: "計算錯誤。" }
      ]
    }
  ],
  hanlin: [
    "地理：第 1 回 地理概論（上）",
    "地理：第 2 回 地理概論（下）（前段臺灣人口與文化）"
  ]
};

// ============================================================================
// 1/8 (五) 國文 第 4～6 單元（超詳細深度複習版）
// ============================================================================
window.LESSONS["01-08"] = {
  date: "1/8 (五)",
  subj: "國文",
  unit: "第 4～6 單元",
  intro: "國文應用文與文化常識深度總複習！完整涵蓋書信格式（信封稱謂與啟封詞、提稱語、問候語、自稱與尊稱）、柬帖與便條啟事、五大場合題辭與對聯平仄張貼格律，以及天干地支、十二時辰、季節節慶、年齡代稱與俗諺歇後語。",
  sections: [
    {
      id: "c4",
      badge: "單元 4～5",
      title: "書信格式、柬帖便條、題辭與對聯格律",
      boxes: [
        {
          title: "4-1 書信細節（信封稱謂・提稱語・啟封詞・謙敬詞）",
          lines: [
            "<strong>信封中間欄位（絕對不能寫錯！）</strong>：是給「<span class='cloze' onclick='reveal(this)'>郵差</span>」看的稱呼，所以絕不能寫「家父」「吾師」；應寫收信人本名＋對方身分＋啟封詞（對長輩「福啟/鈞啟」、師長「<span class='cloze' onclick='reveal(this)'>道啟</span>」、平輩「大啟/台啟」、晚輩「收啟/展讀」；絕對不能寫「<span class='cloze' onclick='reveal(this)'>敬啟</span>」叫對方恭敬打開！）。",
            "<strong>信內提稱語（稱呼後）</strong>：對父母「<span class='cloze' onclick='reveal(this)'>膝下</span>」、祖父母「膝前」、師長「<span class='cloze' onclick='reveal(this)'>函丈／壇席</span>」、平輩「大鑒／台鑒」、晚輩「青鑒／如晤」。",
            "<strong>敬詞（稱對方）vs. 謙詞（稱自己）</strong>：令尊/令堂（對方父母）vs. <span class='cloze' onclick='reveal(this)'>家嚴/家慈</span>（自己父母）；賢喬梓（對方父子）、賢昆仲（對方兄弟）、拙荊/內人（自己妻子）、小犬/舍弟（自己兒/弟）。"
          ]
        },
        {
          title: "4-2 柬帖、便條與啟事細節",
          lines: [
            "<strong>柬帖（請帖/喜帖）</strong>：邀請主人自稱「謹訂於…敬備菲酌」，末署「敬邀 / 敬請 闔第光臨」；注意：稱「<span class='cloze' onclick='reveal(this)'>新翁</span>」指新郎父親，自己嫁女兒用「小女于歸」。",
            "<strong>便條</strong>：不封口、不寫信封、不用過多客套語，內容直寫事由與時間，末尾署名即可。",
            "<strong>啟事</strong>：公開告知大眾或特定對象（如尋人啟事、喬遷啟事），注意不要寫成「啟『示』」（政府公告才用「示」）。"
          ]
        },
        {
          title: "5-1 對聯格律與張貼方向（必考！）",
          lines: [
            "<strong>四大格律</strong>：① 上下聯字數相等；② 詞性相同（名對名、動對動）、結構對稱；③ 不得重字（同一位置避免重複同字）；④ <strong>平仄相反</strong>：最關鍵看最後一字！上聯尾字必須是 <span class='cloze' onclick='reveal(this)'>仄聲（三、四聲或入聲）</span>，下聯尾字必須是 <span class='cloze' onclick='reveal(this)'>平聲（一、二聲）</span>。",
            "<strong>張貼方式</strong>：面對大門時，<strong>右邊貼上聯，左邊貼下聯</strong>（橫批若由右至左念，上聯即在右邊）。"
          ]
        }
      ],
      tables: [
        {
          title: "五大場合「題辭」速查大表（必背！）",
          headers: ["場合", "常見必考題辭", "易錯提醒"],
          rows: [
            ["結婚 / 嫁女", "天作之合、百年好合、宜室宜家、琴瑟和鳴", "「于歸之喜 / 鳳凰于飛」專用於嫁女兒！"],
            ["生子 / 生女", "弄璋之喜（生男）、弄瓦之喜（生女）", "璋＝玉器（男）；瓦＝紡錘（女）"],
            ["祝壽", "松柏長青、福如東海、壽比南山、天賜遐齡", "「萱堂集瑞 / 慈竹長春」祝母壽；「椿庭」指父"],
            ["開業 / 診所", "駿業宏開、大展鴻圖、近悅遠來（通用）", "「妙手回春 / 杏林春暖 / 懸壺濟世」限醫界！"],
            ["哀輓", "駕鶴西歸（男）、音容宛在、典型夙昔", "「慈顏已杳 / 母儀千古 / 駕返瑤池」限女性"]
          ]
        }
      ]
    },
    {
      id: "c6",
      badge: "單元 6",
      title: "文化常識：干支時辰、季節節慶、年齡代稱與俗諺",
      boxes: [
        {
          title: "6-1 天干地支、十二時辰與四季風物",
          lines: [
            "<strong>十天干</strong>：甲乙丙丁戊己庚辛壬癸；<strong>十二地支</strong>：子丑寅卯辰巳午未申酉戌亥（60 年一輪，稱一甲子）。",
            "<strong>十二時辰（每時辰 2 小時）</strong>：子時（23:00～01:00）→ 丑（01～03）→ 寅（03～05）→ 卯（05～07，日出卯時）→ 辰 → 巳 → 午時（11:00～13:00，正午）→ 未 → 申 → 酉（17～19，日落）→ 戌 → 亥。",
            "<strong>季節判斷關鍵詞</strong>：東風/楊柳/桃花/杏花/清明＝<span class='cloze' onclick='reveal(this)'>春</span>；南風/薰風/荷花/蟬鳴/端午＝<span class='cloze' onclick='reveal(this)'>夏</span>；西風/金風/楓葉/菊花/中秋/重陽＝<span class='cloze' onclick='reveal(this)'>秋</span>；朔風/北風/梅花/松柏/飛雪＝<span class='cloze' onclick='reveal(this)'>冬</span>。"
          ]
        },
        {
          title: "6-2 五大重要節慶習俗與俗諺歇後語",
          lines: [
            "<strong>元宵（正月十五）</strong>：賞花燈、猜燈謎、吃湯圓；<strong>清明（國曆4/4或4/5）</strong>：掃墓、踏青、插柳；<strong>端午（五月初五）</strong>：划龍舟、吃粽子、掛艾草菖蒲、喝雄黃酒；<strong>七夕（七月初七）</strong>：乞巧；<strong>中秋（八月十五）</strong>：賞月吃柚子月餅；<strong>重陽（九月初九）</strong>：登高、插茱萸、敬老賞菊。"
          ]
        }
      ],
      tables: [
        {
          title: "古代「年齡代稱」必背對照表",
          headers: ["年齡", "代稱", "出處／記憶提示"],
          rows: [
            ["幼年（7～8 歲）", "始齔之年 / 總角（8～14 歲）", "始齔指換牙；總角指兒童紮兩條髮髻"],
            ["13～14 歲（女）", "豆蔻年華", "杜牧詩：娉娉嫋嫋十三餘，豆蔻梢頭二月初"],
            ["15 歲", "志學之年（男）/ 及笄之年（女）", "吾十有五而志於學；女子插笄成年"],
            ["16 歲（女）", "二八年華（破瓜）", "2 × 8 = 16 歲（注意不是 28 歲！）"],
            ["20 歲（男）", "弱冠之年", "男子二十行冠禮"],
            ["30 歲", "而立之年", "三十而立"],
            ["40 歲", "不惑之年（強仕）", "四十而不惑"],
            ["50 歲", "知天命之年", "五十而知天命"],
            ["60 歲", "花甲之年（耳順）", "天干地支一輪 60 年"],
            ["70 歲", "從心所欲（古稀之年）", "杜甫詩：人生七十古來稀"]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "小麥寫信給國中班導師祝賀教師節快樂，信封中間收信人欄位與信內提稱語，下列哪一組寫法完全正確？",
      options: [
        { prefix: "A", text: "信封：王大明老師 敬啟；信內：函丈", correct: false, explanation: "「敬啟」是叫對方恭敬地打開，極為無禮！應用「道啟」。" },
        { prefix: "B", text: "信封：王大明老師 道啟；信內：膝下", correct: false, explanation: "「膝下」是對父母或長輩（祖父母）用的，對師長要用「函丈／壇席」。" },
        { prefix: "C", text: "信封：王大明老師 道啟；信內：函丈", correct: true, explanation: "對師長信封用「道啟」，信內提稱語用「函丈／壇席」，完全正確！" },
        { prefix: "D", text: "信封：吾師 鈞啟；信內：大鑒", correct: false, explanation: "信封不能寫「吾師」（那是自己的稱呼，郵差不知道）；「大鑒」用於平輩。" }
      ]
    },
    {
      question: "過年貼春聯時，已知其中一聯是「爆竹一聲除舊歲」，另一聯是「桃符萬戶更新春」（「歲」為仄聲，「春」為平聲）。請問哪一句是上聯？應貼在大門哪一邊？",
      options: [
        { prefix: "A", text: "「爆竹一聲除舊歲」為上聯，面對大門貼右邊", correct: true, explanation: "上聯尾字必為仄聲（「歲」四聲仄聲），面對大門時上聯貼在右邊！" },
        { prefix: "B", text: "「爆竹一聲除舊歲」為上聯，面對大門貼左邊", correct: false, explanation: "貼法位置相反了（面對大門右為上聯、左為下聯）。" },
        { prefix: "C", text: "「桃符萬戶更新春」為上聯，面對大門貼右邊", correct: false, explanation: "「春」是一聲平聲，只能當下聯尾字。" },
        { prefix: "D", text: "「桃符萬戶更新春」為上聯，面對大門貼左邊", correct: false, explanation: "上下聯判斷錯誤。" }
      ]
    },
    {
      question: "下列哪一句詩詞所描寫的「季節」與其他三者「不同」？",
      options: [
        { prefix: "A", text: "沾衣欲濕杏花雨，吹面不寒楊柳風", correct: false, explanation: "杏花、楊柳風描寫「春季」。" },
        { prefix: "B", text: "接天蓮葉無窮碧，映日荷花別樣紅", correct: true, explanation: "蓮葉、荷花描寫的是「夏季」，其餘三項皆為春季！" },
        { prefix: "C", text: "春風又綠江南岸，明月何時照我還", correct: false, explanation: "春風描寫「春季」。" },
        { prefix: "D", text: "清明時節雨紛紛，路上行人欲斷魂", correct: false, explanation: "清明時節屬於「春季」。" }
      ]
    },
    {
      question: "朋友的妹妹剛滿 15 歲，或朋友新開了一家餐廳，下列題辭與年齡代稱的使用何者正確？",
      options: [
        { prefix: "A", text: "祝賀朋友妹妹 15 歲生日：弱冠之年", correct: false, explanation: "「弱冠」指男子 20 歲；女子 15 歲是「及笄之年」。" },
        { prefix: "B", text: "祝賀朋友新開餐廳：杏林春暖", correct: false, explanation: "「杏林春暖」是用於醫院／診所開業，餐廳應用「高朋滿座／賓至如歸／駿業宏開」。" },
        { prefix: "C", text: "祝賀朋友生女兒：弄璋之喜", correct: false, explanation: "生男才是「弄璋之喜」，生女是「弄瓦之喜」。" },
        { prefix: "D", text: "祝賀師母 60 大壽：花甲之年、萱堂集瑞", correct: true, explanation: "60 歲稱花甲，「萱堂」指母親，完全正確！" }
      ]
    }
  ],
  hanlin: [
    "語文常識：應用文（第四、五冊）",
    "文化常識：季節、時間與年齡"
  ]
};
