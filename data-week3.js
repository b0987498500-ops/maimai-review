window.LESSONS = window.LESSONS || {};

// ============================================================================
// 1/11 (一) 數學 第 12～17 單元（超詳細深度複習版＋插圖）
// ============================================================================
window.LESSONS["01-11"] = {
  date: "1/11 (一)",
  subj: "數學",
  unit: "第 12～17 單元",
  intro: "第 3～4 冊核心代數與幾何深度總複習！完整涵蓋因式分解四大法、一元二次方程式（配方法/公式解/判別式/根與係數）、等差與等比數列級數、線型函數圖形、多邊形內外角與尺規作圖、三角形全等與邊角關係、以及平行線與特殊四邊形性質。",
  sections: [
    {
      id: "m12",
      badge: "單元 12～13",
      title: "因式分解與一元二次方程式（判別式・根與係數）",
      boxes: [
        {
          title: "12-1 因式分解四大方法與陷阱",
          lines: [
            "<strong>① 提公因式</strong>：永遠第一優先檢查！注意 (a - b) = -(b - a)，偶數次方 (a - b)² = (b - a)²。",
            "<strong>② 乘法公式法</strong>：平方差 a² - b² = (a+b)(a-b)；完全平方 a² ± 2ab + b² = (a ± b)²。",
            "<strong>③ 十字交乘法</strong>：x² + (p+q)x + pq = (x+p)(x+q)；若二次項係數不是 1，要拆頭尾交叉相乘湊中間項。",
            "<strong>④ 分組分解</strong>：四項式常「兩兩分組」或「三一分組（前三項配成完全平方再用平方差）」。"
          ]
        },
        {
          title: "13-1 一元二次方程式解法、判別式與根與係數",
          lines: [
            "<strong>絕對禁區</strong>：解 (x - 2)(x + 3) = 0 時，絕對 <span class='cloze' onclick='reveal(this)'>不能</span> 兩邊同除以 (x - 2)，否則會漏掉根 x = 2！",
            "<strong>配方法</strong>：先把 x² 係數化為 <span class='cloze' onclick='reveal(this)'>1</span>，常數移到等號右邊，兩邊同加「一次項係數一半的平方」。",
            "<strong>公式解與判別式 D = b² - 4ac</strong>：x = (-b ± √(b² - 4ac)) / 2a。D &gt; 0（兩相異實根）；D = 0（兩相等實根／重根）；D &lt; 0（<span class='cloze' onclick='reveal(this)'>無實數解</span>）。",
            "<strong>根與係數（秒殺題！）</strong>：若 α, β 為 ax² + bx + c = 0 兩根，則兩根和 α + β = <span class='cloze' onclick='reveal(this)'>-b / a</span>，兩根積 αβ = <span class='cloze' onclick='reveal(this)'>c / a</span>。"
          ]
        },
        {
          title: "14-1～15-1 等差／等比數列級數與線型函數",
          lines: [
            "<strong>等差數列與級數</strong>：第 n 項 aₙ = a₁ + (n - 1)d；前 n 項和 Sₙ = <span class='cloze' onclick='reveal(this)'>n(a₁ + aₙ) / 2</span> = n · a_中（項數為奇數時，和＝項數 × 正中間項！）；等差中項 b = (a + c) / 2。",
            "<strong>等比數列</strong>：第 n 項 aₙ = a₁ · rⁿ⁻¹（各項與公比 r 皆不可為 0）；等比中項 b² = ac ⇒ b = <span class='cloze' onclick='reveal(this)'>±√(ac)</span>（注意正負兩解！）。",
            "<strong>線型函數 y = ax + b</strong>：a ≠ 0 為一次函數（斜直線，a &gt; 0 右上斜、a &lt; 0 右下斜）；a = 0 為 <span class='cloze' onclick='reveal(this)'>常數函數</span>（水平線，平行 x 軸）；注意：鉛直線 x = k <span class='cloze' onclick='reveal(this)'>不是</span> 函數（一個 x 對到無限多個 y）。"
          ]
        }
      ]
    },
    {
      id: "m16",
      badge: "單元 16～17",
      title: "多邊形內外角、尺規作圖、全等與平行四邊形",
      boxes: [
        {
          title: "16-1 多邊形角度、尺規作圖與三角形全等",
          lines: [
            "<strong>多邊形角度公式</strong>：n 邊形內角和 = <span class='cloze' onclick='reveal(this)'>(n - 2) × 180°</span>；外角和永遠 = <span class='cloze' onclick='reveal(this)'>360°</span>；對角線總數 ＝ n(n - 3) / 2。正 n 邊形每個外角 ＝ 360°/n。",
            "<strong>尺規作圖核心原理</strong>：中垂線作圖（找中點、等分線段為 2ⁿ 等分）上任一點到兩端點等距離；角平分線（等分角為 2ⁿ 等分）上任一點到角兩邊等距離。",
            "<strong>全等五大性質</strong>：SSS、SAS、ASA、AAS、RHS（直角三角形專屬）；<strong>AAA 與 SSA <span class='cloze' onclick='reveal(this)'>不能</span> 證明全等！</strong>",
            "<strong>三角形邊角關係</strong>：兩邊之和 &gt; 第三邊 &gt; 兩邊之差；同一三角形中「大邊對大角、大角對大邊」（若為鈍角，最長邊的對角必大於 90°）。"
          ]
        },
        {
          title: "17-1 平行線截角與梯形・平行四邊形性質",
          lines: [
            "<strong>平行線三大角關係</strong>：同位角相等、內錯角相等、同側內角 <span class='cloze' onclick='reveal(this)'>互補（和為 180°）</span>。",
            "<strong>平行線面積相等</strong>：等底同高的三角形面積相等（L₁ // L₂，頂點在 L₁ 上移動面積不變）。",
            "<strong>梯形中線公式</strong>：兩腰中點連線（中線）平行上下底，且長度 ＝ <span class='cloze' onclick='reveal(this)'>(上底 ＋ 下底) ÷ 2</span>；梯形面積 ＝ 中線長 × 高。"
          ]
        }
      ],
      diagrams: [
        {
          title: "梯形中線與對角線中點連線段插圖",
          caption: "梯形必背雙公式：兩腰中點連線＝(上底+下底)÷2；兩對角線中點連線＝(下底-上底)÷2！",
          img: "./assets/math-trapezoid.jpg"
        },
        {
          title: "特殊四邊形演化關係圖（包含關係一次看懂）",
          caption: "必考是非題：「正方形一定是菱形、也一定是長方形、也一定是平行四邊形」，但反過來不一定成立！",
          svg: `<svg viewBox="0 0 640 120" width="620" height="120" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="8" width="628" height="104" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <rect x="20" y="36" width="120" height="48" rx="8" fill="#e0e7ff" stroke="#4f46e5"/><text x="38" y="65" font-size="12" font-weight="bold" fill="#3730a3">平行四邊形</text>
            <text x="150" y="55" font-size="11" fill="#475569">↗ 有直角</text>
            <text x="150" y="78" font-size="11" fill="#475569">↘ 四邊等長</text>
            <rect x="235" y="18" width="125" height="36" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="252" y="41" font-size="12" font-weight="bold" fill="#1e40af">長方形(等角)</text>
            <rect x="235" y="66" width="125" height="36" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="260" y="89" font-size="12" font-weight="bold" fill="#166534">菱形(等邊)</text>
            <text x="372" y="55" font-size="11" fill="#475569">↘</text>
            <text x="372" y="78" font-size="11" fill="#475569">↗</text>
            <rect x="405" y="36" width="210" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="422" y="57" font-size="12" font-weight="bold" fill="#92400e">正方形</text><text x="422" y="74" font-size="11" fill="#92400e">(對角線等長＋垂直＋平分)</text>
          </svg>`
        }
      ],
      tables: [
        {
          title: "特殊四邊形「對角線」性質速查表（最常考！）",
          headers: ["四邊形", "對角線是否等長？", "是否互相垂直？", "是否互相平分？"],
          rows: [
            ["平行四邊形", "❌ 不一定", "❌ 不一定", "✅ 是（分成4個等面積三角形）"],
            ["長方形（矩形）", "✅ 是", "❌ 不一定", "✅ 是"],
            ["菱形", "❌ 不一定", "✅ 是（面積＝兩對角線乘積÷2）", "✅ 是"],
            ["正方形", "✅ 是", "✅ 是", "✅ 是"],
            ["等腰梯形", "✅ 是", "❌ 否", "❌ 否"]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "若一元二次方程式 x² - 6x + k = 0 有兩個相等的實根（重根），則 k 的值為何？",
      options: [
        { prefix: "A", text: "9", correct: true, explanation: "判別式 b² - 4ac = (-6)² - 4(1)(k) = 0 ⇒ 36 - 4k = 0 ⇒ k = 9。" },
        { prefix: "B", text: "-9", correct: false, explanation: "k = -9 時判別式為 36 + 36 = 72 > 0，會有兩相異實根。" },
        { prefix: "C", text: "36", correct: false, explanation: "忘記除以 4 了。" },
        { prefix: "D", text: "6", correct: false, explanation: "配方應加一次項係數一半（-3）的平方，也就是 9。" }
      ]
    },
    {
      question: "已知一等差級數共有 9 項，其正中間的第 5 項為 20，則此等差級數前 9 項的總和 S₉ 為何？",
      options: [
        { prefix: "A", text: "90", correct: false, explanation: "總和不需要除以 2，直接「項數 × 中央項」即可。" },
        { prefix: "B", text: "180", correct: true, explanation: "奇數項等差級數總和 ＝ 項數 × 中間項 ＝ 9 × 20 = 180！" },
        { prefix: "C", text: "200", correct: false, explanation: "項數是 9 項不是 10 項。" },
        { prefix: "D", text: "條件不足，必須知道公差才能計算", correct: false, explanation: "利用等差中項對稱性質，首尾相加皆等於 2 × a₅，因此直接 9 × 20 即可算出。" }
      ]
    },
    {
      question: "下列哪一個條件「無法」保證 △ABC 與 △DEF 一定全等？",
      options: [
        { prefix: "A", text: "AB = DE, BC = EF, AC = DF (SSS)", correct: false, explanation: "SSS 可以保證全等。" },
        { prefix: "B", text: "∠A = ∠D = 90°, BC = EF, AB = DE (RHS)", correct: false, explanation: "直角三角形的 RHS 可以保證全等。" },
        { prefix: "C", text: "AB = DE, BC = EF, ∠A = ∠D (SSA)", correct: true, explanation: "SSA（兩邊與其中一邊的對角相等，非夾角）無法保證全等！" },
        { prefix: "D", text: "∠A = ∠D, ∠B = ∠E, BC = EF (AAS)", correct: false, explanation: "AAS 可以保證全等。" }
      ]
    },
    {
      question: "下列哪一種四邊形的對角線「互相垂直且平分，但不一定等長」？",
      options: [
        { prefix: "A", text: "長方形", correct: false, explanation: "長方形對角線等長且平分，但不一定垂直。" },
        { prefix: "B", text: "菱形", correct: true, explanation: "菱形對角線互相垂直且平分（可利用四個全等直角三角形算面積 = 對角線相乘 ÷ 2），但不一定等長。" },
        { prefix: "C", text: "等腰梯形", correct: false, explanation: "等腰梯形對角線等長，但不互相平分也不一定垂直。" },
        { prefix: "D", text: "正方形", correct: false, explanation: "正方形對角線一定等長、垂直又平分。" }
      ]
    }
  ],
  hanlin: [
    "因式分解、一元二次方程式",
    "數列級數、線型函數",
    "三角形的基本性質、平行與四邊形"
  ]
};

// ============================================================================
// 1/12 (二) 英文 第 9～11 單元（超詳細深度複習版）
// ============================================================================
window.LESSONS["01-12"] = {
  date: "1/12 (二)",
  subj: "英文",
  unit: "第 9～11 單元",
  intro: "第 4 冊進階文法深度總複習！完整涵蓋形容詞與情狀副詞的原級／比較級／最高級、使役動詞與感官動詞（含被動還原 to！）、情態助動詞與反身代名詞、數量不定代名詞、if/although 連接詞禁忌、附加問句四大例外與 that 名詞子句。",
  sections: [
    {
      id: "e9",
      badge: "單元 9～10",
      title: "形容詞與副詞的級、使役/感官動詞與反身代名詞",
      boxes: [
        {
          title: "9-1 形容詞與副詞的三級變化與修飾細節",
          lines: [
            "<strong>原級比較</strong>：as + 原級（形/副）+ as；否定 not as/so + 原級 + as。",
            "<strong>比較級修飾語（表「…得多」）</strong>：只能用 <span class='cloze' onclick='reveal(this)'>much / even / a lot / far / a little</span>，絕對不能用 very / so / too！",
            "<strong>最高級必考</strong>：三者以上必加 <span class='cloze' onclick='reveal(this)'>the</span>（副詞最高級可省 the），後方「in + 地方/群體（in my class）」vs.「of + 複數名詞/all（of the three）」。",
            "<strong>不規則變化必背</strong>：good/well → better → best；bad/badly/ill → worse → worst；many/much → more → most；little → less → least；far → farther/further。"
          ]
        },
        {
          title: "10-1 情狀副詞（-ly）位置與例外字詞",
          lines: [
            "<strong>構成與例外</strong>：多數形容詞＋ly（careful→carefully），但有些字形/副同形：fast, hard, early, late, high；注意 <span class='cloze' onclick='reveal(this)'>hardly</span>（幾乎不）與 <span class='cloze' onclick='reveal(this)'>lately</span>（最近）意思完全不同！",
            "<strong>friendly / lovely / lonely</strong>：字尾雖有 ly，卻是 <span class='cloze' onclick='reveal(this)'>形容詞</span>，不是副詞！"
          ]
        },
        {
          title: "10-2 使役動詞、感官動詞（主動 vs. 被動）與反身代名詞",
          lines: [
            "<strong>使役動詞（make / have / let）</strong>：主動時＋受詞＋<span class='cloze' onclick='reveal(this)'>原形 V</span>（let 不能用被動，help 後可接原 V 或 to V）；注意「make/have + 物品(受詞) + <span class='cloze' onclick='reveal(this)'>p.p.</span>」（表被動：I had my hair cut. 我去剪了頭髮）。",
            "<strong>被動語態還原 to 陷阱（必考！）</strong>：主動時的 make / see / hear 後接原V，改成被動（be made / be seen）後必須把 <span class='cloze' onclick='reveal(this)'>to</span> 補回來（He was made <strong>to</strong> clean the room.）！",
            "<strong>反身代名詞</strong>：myself, yourself, himself, herself, itself, ourselves, yourselves, themselves。片語：enjoy oneself（玩得開心）、by oneself（獨自地）、help oneself to...（請自便）。"
          ]
        }
      ]
    },
    {
      id: "e11",
      badge: "單元 11",
      title: "數量不定代名詞、if/although、附加問句與 that 名詞子句",
      boxes: [
        {
          title: "11-1 數量不定代名詞、if/although 與 that 子句",
          lines: [
            "<strong>數量不定代名詞主詞一致</strong>：One / Each / Both / Some / Many / Most + of + the + 複數名詞，動詞單複數看 of <span class='cloze' onclick='reveal(this)'>前面</span> 的字！（One of... 用單數；Both of... 用複數；Some / Most of + 不可數名詞用單數，+ 複數名詞用複數）。",
            "<strong>although / though 禁忌</strong>：中文說「雖然…但是…」，英文 <span class='cloze' onclick='reveal(this)'>although 和 but</span> 絕對不能同時出現在同一句！",
            "<strong>if / when 條件與時間副詞子句</strong>：表未來條件時，子句用 <span class='cloze' onclick='reveal(this)'>現在簡單式</span> 代替未來式（If it rains tomorrow, we will stay home.）；但若 if 當名詞子句「是否」時，可用未來式（I don't know if he will come tomorrow.）。",
            "<strong>that 名詞子句</strong>：當受詞時 that 常可省略（I think (that) he is right.）；當主詞時不可省略，且視為單數（That he passed the test made us happy.）。"
          ]
        }
      ],
      tables: [
        {
          title: "附加問句四大必考例外大表",
          headers: ["直述句特徵", "附加問句寫法", "範例與易錯點"],
          rows: [
            ["前肯定、後否定；前否定、後肯定", "看直述句動詞與主詞（必用代名詞）", "He likes music, doesn't he? / Tom isn't sad, is he?"],
            ["句中含否定字 (never, seldom, little, few, nothing)", "視同否定句 → 後面用「肯定」", "He never lies, does he? / Nothing is wrong, is it?"],
            ["I am...", "後面固定用 aren't I?", "I am right, aren't I?（無 amn't I）"],
            ["There is/are... / This/That is...", "There 保留 there；This/That 改用 it", "There is little water, is there? / That is yours, isn't it?"],
            ["祈使句 / Let's...", "一般祈使句用 will you? / Let's 用 shall we?", "Open the door, will you? / Let's go, shall we?"]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "If it ____ tomorrow morning, we won't go hiking in Yangmingshan.",
      options: [
        { prefix: "A", text: "will rain", correct: false, explanation: "在 if 引導的條件副詞子句中，必須用「現在簡單式」代替未來式。" },
        { prefix: "B", text: "rains", correct: true, explanation: "主詞 it 為三單，條件子句用現在簡單式 rains 代替未來，主要子句用 won't go。" },
        { prefix: "C", text: "rained", correct: false, explanation: "tomorrow morning 是未來時間，不能用過去式。" },
        { prefix: "D", text: "is raining", correct: false, explanation: "條件假設通常用現在簡單式，不用進行式。" }
      ]
    },
    {
      question: "The little boy was made ____ his vegetables before he could play video games.",
      options: [
        { prefix: "A", text: "eat", correct: false, explanation: "主動語態 make + O + 原V，但此句為被動語態（was made），必須把 to 還原。" },
        { prefix: "B", text: "to eat", correct: true, explanation: "使役動詞 make 改為被動語態 be made 後，後方不定詞必須補回 to！" },
        { prefix: "C", text: "eating", correct: false, explanation: "make 後面不會接 V-ing。" },
        { prefix: "D", text: "ate", correct: false, explanation: "不能直接接過去式動詞。" }
      ]
    },
    {
      question: "There is little water left in the bottle, ____?",
      options: [
        { prefix: "A", text: "isn't there", correct: false, explanation: "little 表示「幾乎沒有（否定意義）」，所以附加問句要用「肯定」。" },
        { prefix: "B", text: "is there", correct: true, explanation: "little 具否定意義，There is... 的附加問句肯定寫為 is there。" },
        { prefix: "C", text: "is it", correct: false, explanation: "There is... 句型的附加問句主詞必須保留 there，不能換成 it。" },
        { prefix: "D", text: "isn't it", correct: false, explanation: "主詞錯且肯否定錯。" }
      ]
    },
    {
      question: "One of my classmates ____ from Japan, and she speaks Chinese ____ better than I do.",
      options: [
        { prefix: "A", text: "are; very", correct: false, explanation: "One of... 主詞是單數 One；且 very 不能修飾比較級。" },
        { prefix: "B", text: "is; much", correct: true, explanation: "One of + 複數名詞動詞用單數 is；修飾比較級 better 要用 much/even/far。" },
        { prefix: "C", text: "are; much", correct: false, explanation: "One of 動詞應為單數 is。" },
        { prefix: "D", text: "is; very", correct: false, explanation: "very 不能修飾比較級 better。" }
      ]
    }
  ],
  hanlin: [
    "Level 2：文法單元 6～8（副詞、比較級與最高級、情狀助動詞）",
    "Level 3：文法單元 11～12（對等/從屬連接詞與名詞子句）"
  ]
};

// ============================================================================
// 1/13 (三) 理化 第 1～4 單元（超詳細深度複習版＋插圖）
// ============================================================================
window.LESSONS["01-13"] = {
  date: "1/13 (三)",
  subj: "理化",
  unit: "第 1～4 單元",
  intro: "第三冊（八上）物理與化學前四單元全細節深度總複習！完整涵蓋測量準確值與估計值、天平與排水法密度誤差、純物質與混合物、水溶液溶解度與重量百分率濃度、空氣與氣體製備檢驗、波動與聲音三要素、以及光的直進、反射、折射與凸透鏡五區成像。",
  sections: [
    {
      id: "p1",
      badge: "單元 1～2",
      title: "基本測量、密度計算誤差、物質分類、水溶液與空氣",
      boxes: [
        {
          title: "1-1 長度・體積・質量測量與天平細節",
          lines: [
            "<strong>測量值紀錄規則</strong>：測量值 ＝ <span class='cloze' onclick='reveal(this)'>準確值 ＋ 一位估計值</span>（倒數第二位即為該尺的最小刻度單位！例：測得 15.24 cm，代表最小刻度是 0.1 cm 或 1 mm）。",
            "<strong>量筒讀取</strong>：視線必須與液面中央凹處（水）或凸處（水銀）<span class='cloze' onclick='reveal(this)'>等高平視</span>；排水法測不規則固體體積時，必須選不溶於水且密度大於水的物體（若浮在水上需用細針壓入或綁重物）。",
            "<strong>上皿天平 vs. 等臂天平</strong>：使用前先歸零（調校準螺絲）；等臂天平（騎碼每格 0.1g）物體放左盤、砝碼放右盤（左物右碼），若不小心放反，正確質量 ＝ <span class='cloze' onclick='reveal(this)'>砝碼減騎碼</span>（注意天平在無重力外太空無法使用！）。"
          ]
        },
        {
          title: "1-2 密度定義、M-V 圖與氣泡誤差陷阱",
          lines: [
            "<strong>公式與性質</strong>：密度 D = M / V（常見單位 g/cm³ 或 kg/m³，1 g/cm³ = 1000 kg/m³）；同種純物質密度為定值（水在 <span class='cloze' onclick='reveal(this)'>4°C</span> 時密度最大 = 1 g/cm³，體積最小）。",
            "<strong>M-V 圖斜率判斷</strong>：若縱軸為質量 M、橫軸為體積 V，直線越靠近質量軸（斜率越大），密度越 <span class='cloze' onclick='reveal(this)'>大</span>；液體＋量筒總質量與液體體積的關係線，<strong>截距</strong>（V=0 時的質量）即為 <span class='cloze' onclick='reveal(this)'>空量筒質量</span>！",
            "<strong>氣泡誤差陷阱</strong>：排水法測體積若物體表面附著氣泡，測得體積偏大 → 算出的密度偏 <span class='cloze' onclick='reveal(this)'>小</span>！"
          ]
        },
        {
          title: "2-1 純物質與混合物、水溶液濃度與溶解度",
          lines: [
            "<strong>純物質 vs. 混合物</strong>：純物質具固定熔點、沸點與密度（如純水、氧氣、鑽石）；混合物無固定熔沸點（如食鹽水、空氣、青銅合金）。分離食鹽與沙粒步驟：溶解 → <span class='cloze' onclick='reveal(this)'>過濾</span>（沙留濾紙上，利用顆粒大小不同）→ <span class='cloze' onclick='reveal(this)'>蒸發結晶</span>（利用沸點不同）。",
            "<strong>重量百分率濃度 P%</strong> ＝ 溶質重 ÷ (溶質重 ＋ 溶劑重) × 100%；ppm（百萬分之一）＝ 毫克 / 公斤（mg/kg）。",
            "<strong>溶解度細節</strong>：多數固體（如硝酸鉀）溫度越高溶解度越 <span class='cloze' onclick='reveal(this)'>大</span>（但氫氧化鈣例外）；氣體則是溫度越 <span class='cloze' onclick='reveal(this)'>低</span>、壓力越 <span class='cloze' onclick='reveal(this)'>大</span> 溶解度越大（開汽水冒氣泡＝減壓溶解度下降）。"
          ]
        },
        {
          title: "2-2 空氣組成與實驗室氣體製備",
          lines: [
            "<strong>乾燥空氣組成（體積比）</strong>：氮氣 78%（食物包裝填充防氧化）、氧氣 21%、氬氣 0.9%（惰性氣體/焊接保護氣與霓虹燈）、二氧化碳 0.03%。",
            "<strong>製氧實驗</strong>：雙氧水 (H₂O₂) ＋ 二氧化錳（催化劑，不參與反應消耗）→ 排水集氣法（氧難溶於水）；助燃性使餘燼火柴復燃。",
            "<strong>製二氧化碳實驗</strong>：大理石（碳酸鈣）＋ 稀鹽酸 → 氣體略溶於水但比空氣重；不可燃不助燃（滅火器），通入 <span class='cloze' onclick='reveal(this)'>澄清石灰水</span> 會產生白色碳酸鈣沉澱變混濁！"
          ]
        }
      ]
    },
    {
      id: "p3",
      badge: "單元 3～4",
      title: "波動與聲音三要素、光的傳播折射與透鏡成像",
      boxes: [
        {
          title: "3-1 波動性質、橫波縱波與音速公式",
          lines: [
            "<strong>波的傳遞</strong>：波只傳遞 <span class='cloze' onclick='reveal(this)'>能量</span> 與波形，不傳遞介質（介質只在原地來回振動）。",
            "<strong>橫波 vs. 縱波</strong>：橫波（高低波：繩波、光波）振動方向與前進方向 <span class='cloze' onclick='reveal(this)'>垂直</span>；縱波（疏密波：聲波）振動與前進方向 <span class='cloze' onclick='reveal(this)'>平行</span>。",
            "<strong>波速公式 v = f × λ</strong>：週期 T 與頻率 f 互為倒數（f = 1/T）；<strong>波速只與介質種類及溫度有關</strong>（空氣中音速 v = 331 + 0.6T；固體 &gt; 液體 &gt; 氣體；真空無法傳聲！）。"
          ]
        },
        {
          title: "3-2 聲音三要素、超聲波與回聲計算",
          lines: [
            "<strong>聲音三要素</strong>：① <strong>響度</strong>（大小聲，看 <span class='cloze' onclick='reveal(this)'>振幅</span>，單位分貝 dB）；② <strong>音調</strong>（高低音，看 <span class='cloze' onclick='reveal(this)'>頻率</span>，單位赫茲 Hz，管樂越短/弦越細緊短則頻率越高）；③ <strong>音色</strong>（看波形，分辨不同樂器或人聲）。",
            "<strong>人耳聽覺範圍</strong>：<span class='cloze' onclick='reveal(this)'>20～20,000 Hz</span>；超過 20,000 Hz 為超聲波（蝙蝠、聲納、產檢）。",
            "<strong>回聲細節</strong>：原聲與回聲間隔須 ≥ <span class='cloze' onclick='reveal(this)'>0.1 秒</span> 人耳才能分辨（氣溫 15°C 音速 340 m/s 時，障礙物至少需距離 340 × 0.1 ÷ 2 = <span class='cloze' onclick='reveal(this)'>17 公尺</span>）；回聲公式距離 d = (v × t) / 2。"
          ]
        },
        {
          title: "4-1 光的直進、面鏡反射與折射定律",
          lines: [
            "<strong>光速與直進</strong>：光在真空最快（3 × 10⁸ m/s），不需介質即可傳播；影子的形成、日蝕月蝕、針孔成像（上下左右皆顛倒的實像）皆證明「光直進」。",
            "<strong>反射定律</strong>：入射角＝反射角（皆是指與 <span class='cloze' onclick='reveal(this)'>法線</span> 的夾角！）；平面鏡成正立、等大、左右相反「虛像」，物距＝像距。凹面鏡會聚光線（手電筒反光罩）；凸面鏡發散擴大視野（路口轉角反光鏡）。",
            "<strong>折射定律</strong>：光速快慢：真空 &gt; 空氣 &gt; 水 &gt; 玻璃；光由快進慢（空氣→水）折射線會 <span class='cloze' onclick='reveal(this)'>偏向法線</span>（折射角 &lt; 入射角）；由水中看岸上物體會覺得變 <span class='cloze' onclick='reveal(this)'>高</span>，從岸上看水中魚會覺得變 <span class='cloze' onclick='reveal(this)'>淺</span>。"
          ]
        },
        {
          title: "4-2 透鏡成像、眼睛視力矯正與光的三原色",
          lines: [
            "<strong>凸透鏡（會聚）vs. 凹透鏡（發散）</strong>：凸透鏡中間厚邊緣薄；凹透鏡中間薄邊緣厚，無論物體在哪裡永遠成 <span class='cloze' onclick='reveal(this)'>正立縮小虛像</span>。",
            "<strong>視力矯正</strong>：近視眼（像成在視網膜前）戴 <span class='cloze' onclick='reveal(this)'>凹透鏡</span>；遠視／老花眼（像成在視網膜後）戴 <span class='cloze' onclick='reveal(this)'>凸透鏡</span>。",
            "<strong>色散與光的三原色</strong>：三稜鏡色散因不同色光在玻璃中速度不同，紅光偏折最小、紫光偏折最大；光的三原色為 <span class='cloze' onclick='reveal(this)'>紅、綠、藍 (RGB)</span>（相加為白光）；物體呈現什麼顏色就是反射該色光（白紙全反射、黑布全吸收）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "凸透鏡成像實驗光路彩色插圖",
          caption: "實驗觀察重點：蠟燭放在 F 與 2F 之間時，紙屏上會出現「倒立、放大、實像」（這就是投影機的原理！）。",
          img: "./assets/phys-lens.jpg"
        },
        {
          title: "光線折射法線夾角 ＆ 凸透鏡五區成像位置圖",
          caption: "最常考：2F 是倒立「等大」實像分界點；物體越靠近焦點 F，實像變得越「大」且離透鏡越「遠」；進到 F 內變正立放大「虛像」。",
          svg: `<svg viewBox="0 0 640 175" width="620" height="175" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="230" height="158" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="20" y="28" font-size="12" font-weight="bold" fill="#1e293b">光由空氣進入水中</text>
            <line x1="20" y1="90" x2="225" y2="90" stroke="#0284c7" stroke-width="2"/>
            <rect x="20" y="90" width="205" height="66" fill="#e0f2fe" opacity="0.7"/>
            <line x1="122" y1="36" x2="122" y2="154" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="58" y1="42" x2="122" y2="90" stroke="#ef4444" stroke-width="2.2"/>
            <line x1="122" y1="90" x2="154" y2="148" stroke="#ef4444" stroke-width="2.2"/>
            <text x="128" y="50" font-size="10" fill="#475569">法線</text>
            <text x="32" y="82" font-size="10" font-weight="bold" fill="#dc2626">入射角大(快)</text>
            <text x="148" y="138" font-size="10" font-weight="bold" fill="#0369a1">折射角小(慢)</text>

            <rect x="248" y="8" width="384" height="158" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="260" y="28" font-size="12" font-weight="bold" fill="#1e293b">凸透鏡成像分區（左側物距）</text>
            <line x1="265" y1="100" x2="615" y2="100" stroke="#64748b" stroke-width="1.8"/>
            <ellipse cx="520" cy="100" rx="10" ry="48" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
            <circle cx="450" cy="100" r="4" fill="#dc2626"/><text x="444" y="118" font-size="11" font-weight="bold" fill="#dc2626">F</text>
            <circle cx="380" cy="100" r="4" fill="#d97706"/><text x="371" y="118" font-size="11" font-weight="bold" fill="#d97706">2F</text>
            <text x="285" y="75" font-size="11" font-weight="bold" fill="#16a34a">縮小實像</text>
            <text x="392" y="75" font-size="11" font-weight="bold" fill="#2563eb">放大實像</text>
            <text x="458" y="75" font-size="11" font-weight="bold" fill="#7c3aed">放大虛像</text>
            <text x="368" y="140" font-size="10" fill="#d97706">↑2F等大</text>
            <text x="438" y="140" font-size="10" fill="#dc2626">↑F不成像</text>
          </svg>`
        }
      ],
      tables: [
        {
          title: "凸透鏡成像必背位置總表（考前秒殺！）",
          headers: ["物體位置", "像的性質（正倒/大小/實虛）", "像距位置", "常見應用"],
          rows: [
            ["物距 &gt; 2F", "倒立、縮小、實像", "F 與 2F 之間", "照相機、人眼"],
            ["物距 ＝ 2F", "倒立、等大、實像", "剛好在 2F 上", "測焦距基準點"],
            ["F &lt; 物距 &lt; 2F", "倒立、放大、實像", "2F 以外", "投影機、幻燈機"],
            ["物距 ＝ F（焦點上）", "不成像（折射成平行光）", "無", "探照燈"],
            ["物距 &lt; F（焦距內）", "正立、放大、虛像", "物體同側（大於物距）", "放大鏡（不可投影在紙屏上）"]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "小麥使用最小刻度為 0.1 cm 的直尺測量鉛筆長度，下列哪一個紀錄格式最正確？",
      options: [
        { prefix: "A", text: "15 cm", correct: false, explanation: "少了小數點後一位準確值與一位估計值。" },
        { prefix: "B", text: "15.2 cm", correct: false, explanation: "2 是最小刻度（0.1 cm）這一位，還缺少後面一位「估計值」。" },
        { prefix: "C", text: "15.24 cm", correct: true, explanation: "倒數第二位（2）剛好對應最小刻度 0.1 cm，最後一位（4）為估計值，完全正確！" },
        { prefix: "D", text: "15.245 cm", correct: false, explanation: "估計值只能有一位，多寫一位了。" }
      ]
    },
    {
      question: "以排水法測量一金屬塊體積時，若金屬塊表面附著了幾個小氣泡沒有趕走，則計算出的金屬塊密度與實際密度相比會如何？",
      options: [
        { prefix: "A", text: "偏大", correct: false, explanation: "分母（體積）變大時，算出的密度反而會變小。" },
        { prefix: "B", text: "偏小", correct: true, explanation: "氣泡占據空間使測得體積 V 偏大，由 D = M / V 可知密度會偏小！" },
        { prefix: "C", text: "不變", correct: false, explanation: "氣泡會影響排水體積讀數。" },
        { prefix: "D", text: "無法比較", correct: false, explanation: "可以明確判斷體積偏大導致密度偏小。" }
      ]
    },
    {
      question: "某物體置於焦距 F = 10 cm 的凸透鏡前 15 cm 處，則紙屏上會出現什麼樣的像？",
      options: [
        { prefix: "A", text: "正立放大虛像", correct: false, explanation: "物體在焦距內（< 10 cm）才會成正立放大虛像，且虛像無法呈現在紙屏上。" },
        { prefix: "B", text: "倒立放大實像", correct: true, explanation: "15 cm 介於 F (10) 與 2F (20) 之間，必成倒立、放大、實像（投影機原理）。" },
        { prefix: "C", text: "倒立縮小實像", correct: false, explanation: "物距大於 2F (> 20 cm) 才會縮小。" },
        { prefix: "D", text: "倒立等大實像", correct: false, explanation: "物距剛好等於 2F (20 cm) 才會等大。" }
      ]
    },
    {
      question: "關於聲音與波動的敘述，下列何者正確？",
      options: [
        { prefix: "A", text: "用力敲大鼓會使聲音的頻率變高、音調變尖", correct: false, explanation: "用力敲只會讓「振幅」變大（響度變大），頻率與音調不會改變。" },
        { prefix: "B", text: "聲音在空氣中的傳播速度比在水中快", correct: false, explanation: "音速固體 > 液體 > 氣體，所以水中比空氣快。" },
        { prefix: "C", text: "在相同氣溫的空氣中，高音與低音的傳播速率相同", correct: true, explanation: "波速只由介質種類與溫度決定，與頻率、響度無關。" },
        { prefix: "D", text: "人耳可以聽見 30,000 Hz 的超聲波", correct: false, explanation: "人耳聽覺範圍僅約 20～20,000 Hz。" }
      ]
    }
  ],
  hanlin: [
    "理化第三冊：第 1 章 基本測量 ～ 第 4 章 光（全勾）"
  ]
};

// ============================================================================
// 1/14 (四) 公民 第 1～4 單元（超詳細深度複習版）
// ============================================================================
window.LESSONS["01-14"] = {
  date: "1/14 (四)",
  subj: "公民",
  unit: "第 1～4 單元",
  intro: "第一冊社會生活篇全細節深度總複習！完整涵蓋公民身分與國籍取得、人權與性別平等（校園性平處理）、家庭型態與民法親屬（血親/姻親/親家）、部落與原住民族文化、志願結社與多元文化，以及四大社會規範、公平正義與社會安全三大制度。",
  sections: [
    {
      id: "civ1",
      badge: "單元 1～2",
      title: "公民身分、人權、性別平等、家庭型態與親屬關係",
      boxes: [
        {
          title: "1-1 公民身分、國籍取得與人性尊嚴",
          lines: [
            "<strong>國籍取得原則</strong>：我國採「<span class='cloze' onclick='reveal(this)'>屬人主義為主，屬地主義為輔</span>」——出生時父或母任一方為中華民國國民即取得國籍；僅在國內發現棄嬰且父母不詳時，才採屬地主義。",
            "<strong>公民的四項條件</strong>：具有本國國籍、享有人權與自由、履行公民義務（納稅、服兵役、受國民教育）、參與公共事務。",
            "<strong>兒童權利公約 (CRC) 四大原則</strong>：禁止歧視、兒童最佳利益、生存及發展權、兒童表意權（尊重孩子表達意見的權利）。"
          ]
        },
        {
          title: "1-2 性別刻板印象、偏見與性別歧視（校園性平）",
          lines: [
            "<strong>三層次區分</strong>：① <strong>性別刻板印象</strong>（心中固定想法，如男生應該堅強）；② <strong>性別偏見</strong>（帶有好惡或輕視態度）；③ <strong>性別歧視</strong>（付諸「<span class='cloze' onclick='reveal(this)'>實際的不公平差別待遇</span>」，例如規定女性懷孕須離職）。",
            "<strong>校園性別事件處理</strong>：遇性騷擾或性霸凌應向學校「<span class='cloze' onclick='reveal(this)'>性別平等教育委員會</span>」申請調查（注意保護受害者隱私，不可私下逼迫和解）。"
          ]
        },
        {
          title: "2-1 家庭型態、親屬分類與親等判斷",
          lines: [
            "<strong>常見家庭型態</strong>：核心（小）家庭（父母＋未婚子女）、折衷／三代家庭（祖父母＋父母＋未婚子女）、大家庭（含已婚兄弟姊妹同住）、單親家庭、重組（繼親）家庭、新住民家庭、頂客族（雙薪無子女）。",
            "<strong>民法親屬三類（必考！）</strong>：① <strong>配偶</strong>（夫妻之間，無血親也無姻親）；② <strong>血親</strong>（自然血親＋擬制血親如收養養子女，養子女與養父母之血親亦有親屬關係）；③ <strong>姻親</strong>（血親之配偶如嫂嫂/姐夫、配偶之血親如岳父母/小舅子、配偶之血親之配偶如連襟/妯娌）。",
            "<strong>無親屬關係大陷阱</strong>：「<span class='cloze' onclick='reveal(this)'>血親之配偶之血親</span>」（即「親家與親家」或「自己的弟弟與自己的大嫂的妹妹」）彼此之間完全沒有親屬關係！"
          ]
        },
        {
          title: "2-2 家庭功能演變與部落原住民族",
          lines: [
            "<strong>家庭功能</strong>：生育、經濟、保護與照顧、教育（社會化）、情感與休憩；現代家庭生育與教育功能部分轉由學校、托育機構分擔。",
            "<strong>原住民族部落（集體生活單位）</strong>：傳統部落透過長老會議、歲時祭儀（如阿美族豐年祭、賽夏族矮靈祭、達悟族飛魚季）維繫規範與生態永續；《原住民族基本法》保障其自治與傳統領域。"
          ]
        }
      ],
      diagrams: [
        {
          title: "民法「血親・姻親・無親屬關係」快速判讀圖",
          caption: "必考口訣：血配、配血、配血配都是姻親；只有「血親的配偶的血親（親家與親家）」完全沒有親屬關係！",
          svg: `<svg viewBox="0 0 640 120" width="620" height="120" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="8" width="628" height="104" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <rect x="20" y="34" width="110" height="48" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="42" y="63" font-size="12" font-weight="bold" fill="#166534">我（自己）</text>
            <line x1="130" y1="58" x2="170" y2="58" stroke="#dc2626" stroke-width="2"/><text x="140" y="48" font-size="10" fill="#dc2626">結婚</text>
            <rect x="170" y="34" width="110" height="48" rx="8" fill="#fee2e2" stroke="#dc2626"/><text x="195" y="63" font-size="12" font-weight="bold" fill="#991b1b">我的配偶</text>
            <line x1="280" y1="58" x2="320" y2="58" stroke="#7c3aed" stroke-width="2"/>
            <rect x="320" y="34" width="135" height="48" rx="8" fill="#f3e8ff" stroke="#7c3aed"/><text x="330" y="55" font-size="11" font-weight="bold" fill="#6b21a8">配偶之血親 (姻親)</text><text x="330" y="72" font-size="10" fill="#6b21a8">例：岳父母、小舅子</text>
            <rect x="475" y="24" width="145" height="68" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 3"/><text x="488" y="48" font-size="11" font-weight="bold" fill="#475569">血親之配偶之血親</text><text x="488" y="66" font-size="11" fill="#dc2626" font-weight="bold">❌ 無親屬關係</text><text x="488" y="82" font-size="10" fill="#475569">例：雙方父母(親家)</text>
          </svg>`
        }
      ]
    },
    {
      id: "civ3",
      badge: "單元 3～4",
      title: "志願結社、多元文化、社會規範、公平正義與社會安全",
      boxes: [
        {
          title: "3-1 志願結社與多元文化細節",
          lines: [
            "<strong>志願結社三大特徵</strong>：<span class='cloze' onclick='reveal(this)'>非營利性</span>（不以賺錢分紅為目的）、<span class='cloze' onclick='reveal(this)'>民間發起</span>（非政府機關）、<span class='cloze' onclick='reveal(this)'>自主性</span>（自由參加與退出）；功能：匯聚民意、監督政府、提供社會服務（如家扶、創世、董氏基金會）。",
            "<strong>文化相對論 vs. 我族中心主義</strong>：文化沒有高低優劣（應尊重不同文化脈絡），反對以自身文化標準評斷他人的「我族中心主義」與「文化位階」（將主流文化視為高級、弱勢文化視為低級）。"
          ]
        },
        {
          title: "4-1 四大社會規範與實質平等（公平正義）",
          lines: [
            "<strong>四大社會規範</strong>：風俗習慣、倫理道德、宗教信仰（皆靠內心良知與輿論壓力約束，無國家強制力）vs. <span class='cloze' onclick='reveal(this)'>法律</span>（唯一由國家制定，具備 <span class='cloze' onclick='reveal(this)'>國家強制力</span> 處罰違反者）。",
            "<strong>齊頭式平等 vs. 實質平等</strong>：並非人人都給一模一樣才叫公平；「實質平等（合理差別待遇）」是指針對弱勢或不同需求給予差異化協助（例如：低收入戶免學費、博愛座、身障者加考延長時間），才是真正的公平正義。"
          ]
        }
      ],
      tables: [
        {
          title: "社會安全制度：社會保險 vs. 社會救助 vs. 福利服務",
          headers: ["制度類型", "是否需平時繳費？", "經費來源與主要對象例子"],
          rows: [
            ["社會保險", "✅ 需平時繳交保費", "全體或特定工作國民（全民健保、勞保、公保、國民年金）"],
            ["社會救助", "❌ 不需繳費", "政府稅收支應；協助低收入戶與遭逢急難者（急難救助金、生活扶助）"],
            ["福利服務", "❌ 多由政府/民間提供", "針對老人、身障、兒少等提供照顧（長照 2.0、育兒津貼、免費疫苗）"]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "小麥的爸爸與舅舅（媽媽的弟弟），兩人在我國《民法》上的親屬關係為何？",
      options: [
        { prefix: "A", text: "血親", correct: false, explanation: "爸爸與媽媽的弟弟沒有血緣關係。" },
        { prefix: "B", text: "姻親", correct: true, explanation: "媽媽是爸爸的「配偶」，舅舅是媽媽的「血親」，所以爸爸與舅舅屬於「配偶之血親」（姻親）。" },
        { prefix: "C", text: "配偶", correct: false, explanation: "配偶只存在於夫妻之間。" },
        { prefix: "D", text: "沒有親屬關係", correct: false, explanation: "配偶之血親屬於民法規範的姻親；只有「血親的配偶的血親」（親家）才無親屬關係。" }
      ]
    },
    {
      question: "某家科技公司規定「女性員工結婚或懷孕後必須自動離職」，該公司的做法主要違反了哪一項概念？",
      options: [
        { prefix: "A", text: "僅止於性別刻板印象，未違法", correct: false, explanation: "這已經不只是內心想法，而是實際的不平等差別待遇。" },
        { prefix: "B", text: "構成性別歧視，違反《性別平等工作法》", correct: true, explanation: "因性別或懷孕給予實際上的不利差別待遇，即為「性別歧視」。" },
        { prefix: "C", text: "屬於合理的企業內部風俗習慣", correct: false, explanation: "風俗習慣不能牴觸法律保障的基本人權。" },
        { prefix: "D", text: "符合文化相對論的尊重原則", correct: false, explanation: "與文化相對論無關。" }
      ]
    },
    {
      question: "下列哪一項措施屬於我國社會安全制度中的「社會救助」？",
      options: [
        { prefix: "A", text: "上班族每月從薪水扣繳全民健康保險費", correct: false, explanation: "需平時繳費的全民健保屬於「社會保險」。" },
        { prefix: "B", text: "政府發放低收入戶每月基本生活補助費", correct: true, explanation: "社會救助不需事先繳費，專門協助低收入或遭遇急難的弱勢民眾維持基本生活。" },
        { prefix: "C", text: "勞工退休後領取勞保老年給付", correct: false, explanation: "勞保屬於「社會保險」。" },
        { prefix: "D", text: "社區辦理免費銀髮族健康講座", correct: false, explanation: "屬於「社會福利服務」。" }
      ]
    },
    {
      question: "國中會考為身心障礙考生提供放大試卷或延長作答時間，這種做法主要體現了下列哪一種理念？",
      options: [
        { prefix: "A", text: "齊頭式平等", correct: false, explanation: "齊頭式平等是每個人給完全一樣的條件；這裡是針對不同需求做調整。" },
        { prefix: "B", text: "實質平等（合理差別待遇）", correct: true, explanation: "針對不同起點或生理條件給予合理協助，使其能公平競爭，即為實質平等。" },
        { prefix: "C", text: "我族中心主義", correct: false, explanation: "我族中心主義是指用自身文化優越感評斷他人。" },
        { prefix: "D", text: "社會保險原則", correct: false, explanation: "與繳交保費分擔風險的社會保險無關。" }
      ]
    }
  ],
  hanlin: [
    "公民：第 1 回 公民身分及社群參與",
    "公民：第 2 回 社會參與"
  ]
};

// ============================================================================
// 1/15 (五) 國文 第 7～9 單元（超詳細深度複習版）
// ============================================================================
window.LESSONS["01-15"] = {
  date: "1/15 (五)",
  subj: "國文",
  unit: "第 7～9 單元",
  intro: "中國文學概說（韻文與非韻文演變、近體詩嚴格格律、四大章回小說與文言短篇）及會考高頻「一字多音」、「易讀錯字」與「形近錯別字」深度辨析總整理！",
  sections: [
    {
      id: "c7",
      badge: "單元 7",
      title: "中國文學流變（韻文・近體詩格律・非韻文小說）",
      boxes: [
        {
          title: "7-1 中國古典韻文演變與代表作品",
          lines: [
            "<strong>先秦雙璧</strong>：北方《<span class='cloze' onclick='reveal(this)'>詩經</span>》（四言為主，中國最早詩歌總集，含風〔民歌〕雅〔朝廷〕頌〔祭祀〕三類與賦比興三作法）；南方《楚辭》（戰國屈原代表作《離騷》，浪漫主義、句子長短不一多用「兮」字）。",
            "<strong>漢代</strong>：漢賦（舖陳華麗、散文體韻文）；<span class='cloze' onclick='reveal(this)'>樂府詩</span>（採自民間、可入樂歌唱、句數不限、可換韻，寫實風格如《木蘭詩》）vs. 古詩（不可入樂，如《古詩十九首》）。",
            "<strong>唐代</strong>：<strong>近體詩</strong>（分絕句 4 句、律詩 8 句；字數分五言、七言，嚴守平仄、押韻與對仗）。",
            "<strong>宋代</strong>：<span class='cloze' onclick='reveal(this)'>詞</span>（長短句，又稱詩餘、倚聲，依「詞牌」填詞，詞牌名與內容無關如〈水調歌頭〉；分豪放派蘇軾/辛棄疾 vs. 婉約派李清照）。",
            "<strong>元代</strong>：<strong>曲</strong>（散曲〔小令＋套曲〕與雜劇，特色是可加「<span class='cloze' onclick='reveal(this)'>襯字</span>」、口語自然，代表作家馬致遠、關漢卿）。"
          ]
        },
        {
          title: "7-2 近體詩格律必考細節（絕句 vs. 律詩）",
          lines: [
            "<strong>押韻規則</strong>：絕句與律詩皆要求 <span class='cloze' onclick='reveal(this)'>偶數句</span>（第 2, 4, 6, 8 句）必押韻，第一句可押可不押，且必須「<span class='cloze' onclick='reveal(this)'>一韻到底</span>」，不可中途換韻（且須押平聲韻）。",
            "<strong>對仗規則</strong>：絕句 <span class='cloze' onclick='reveal(this)'>不要求</span> 對仗；律詩共四聯（首、頷、頸、尾），其中 <span class='cloze' onclick='reveal(this)'>頷聯（3、4 句）與頸聯（5、6 句）</span> 必須嚴格對仗（名詞對名詞、動詞對動詞、平仄相對）。",
            "<strong>新詩（現代詩）</strong>：白話書寫，不拘平仄、字數、句數與押韻，重意象與節奏感。"
          ]
        }
      ],
      tables: [
        {
          title: "古典小說與重要典籍總整理表",
          headers: ["作品名稱", "作者與時代", "文體與必考核心考點"],
          rows: [
            ["《三國演義》", "元末明初・羅貫中", "章回歷史演義小說（七實三虛），非正史《三國志》（陳壽著）"],
            ["《水滸傳》", "元末明初・施耐庵", "章回俠義（英雄）小說，官逼民反梁山泊 108 條好漢"],
            ["《西遊記》", "明代・吳承恩", "章回神魔（神怪）小說，唐三藏師徒四人取經"],
            ["《紅樓夢》", "清代・曹雪芹", "章回言情小說巔峰（原名《石頭記》，賈寶玉、林黛玉）"],
            ["《儒林外史》", "清代・吳敬梓", "章回諷刺小說，批判科舉制度對讀書人的毒害（范進中舉）"],
            ["《聊齋志異》", "清代・蒲松齡", "「文言」短篇志怪小說（非章回！），花妖狐魅諷刺世情"],
            ["《世說新語》", "南朝宋・劉義慶", "「文言」筆記志人小說（記錄魏晉名士言行軼事）"]
          ]
        }
      ]
    },
    {
      id: "c8",
      badge: "單元 8～9",
      title: "會考高頻「字音（多音與易錯）」與「字形（錯別字）」",
      boxes: [
        {
          title: "8-1 一字多音與易讀錯字（必背！）",
          lines: [
            "「<strong>角</strong>」色（<span class='cloze' onclick='reveal(this)'>ㄐㄩㄝˊ</span>）／口「角」（ㄐㄧㄠˇ）；「<strong>供</strong>」應（ㄍㄨㄥ）／口「供」・祭「供」（<span class='cloze' onclick='reveal(this)'>ㄍㄨㄥˋ</span>）。",
            "「<strong>削</strong>」弱・剝「削」（<span class='cloze' onclick='reveal(this)'>ㄒㄩㄝˋ</span>）／「削」蘋果（ㄒㄧㄠ）；「<strong>載</strong>」歌載舞（ㄗㄞˋ）／記「載」・一年半「載」（<span class='cloze' onclick='reveal(this)'>ㄗㄞˇ</span>）。",
            "「<strong>塑</strong>」膠（<span class='cloze' onclick='reveal(this)'>ㄙㄨˋ</span>，不是ㄕㄨㄛˋ）；「<strong>綻</strong>」放（ㄓㄢˋ，不是ㄉㄧㄥˋ）；「<strong>檔</strong>」案（ㄉㄤˇ，不是ㄉㄤˋ）；「<strong>校</strong>」對（<span class='cloze' onclick='reveal(this)'>ㄐㄧㄠˋ</span>）／學「校」（ㄒㄧㄠˋ）。",
            "「<strong>創</strong>」傷（<span class='cloze' onclick='reveal(this)'>ㄔㄨㄤ</span>）／「創」造（ㄔㄨㄤˋ）；「<strong>差</strong>」遣（ㄔㄞ）／參「差」（ㄘ）／「差」別（ㄔㄚ）。"
          ]
        },
        {
          title: "9-1 形近錯別字秒殺對比（常考選項！）",
          lines: [
            "「再接再 <span class='cloze' onclick='reveal(this)'>厲</span>」（磨刀石，不是「勵」）；「迫不 <span class='cloze' onclick='reveal(this)'>及</span> 待」（來不及，不是「急」）。",
            "「<span class='cloze' onclick='reveal(this)'>一如既往</span>」（不是「記」往）；「<span class='cloze' onclick='reveal(this)'>按部就班</span>」（門部，不是「步」）。",
            "「<span class='cloze' onclick='reveal(this)'>川流不息</span>」（河流，不是「穿」）；「<span class='cloze' onclick='reveal(this)'>墨守成規</span>」（墨子守城，不是「默」）。",
            "「<span class='cloze' onclick='reveal(this)'>走投無路</span>」（投靠，不是「頭」）；「<span class='cloze' onclick='reveal(this)'>不脛而走</span>」（小腿，不是「徑」）；「<span class='cloze' onclick='reveal(this)'>針砭時弊</span>」（石字旁 ㄅㄧㄢ，不是「貶」）。"
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "關於中國古典韻文與近體詩格律的敘述，下列何者「正確」？",
      options: [
        { prefix: "A", text: "律詩共八句，第一、二句與第七、八句必須對仗", correct: false, explanation: "律詩必須對仗的是中間兩聯：「頷聯（3、4句）」與「頸聯（5、6句）」。" },
        { prefix: "B", text: "絕句共四句，偶數句必須押韻且一韻到底", correct: true, explanation: "近體詩（絕句與律詩）偶數句必押韻、一韻到底不換韻。" },
        { prefix: "C", text: "樂府詩與近體詩一樣，句數與字數都有嚴格限制", correct: false, explanation: "樂府詩屬於古體系統，句數與字數皆不限且可換韻。" },
        { prefix: "D", text: "《詩經》是中國最早的詩歌總集，作者是屈原", correct: false, explanation: "《詩經》多為民間無名氏作品；屈原是《楚辭》代表作家。" }
      ]
    },
    {
      question: "關於中國古典小說的配對，下列哪一項「完全正確」？",
      options: [
        { prefix: "A", text: "《三國演義》— 陳壽 — 正史紀傳體", correct: false, explanation: "《三國演義》是羅貫中寫的章回小說；陳壽寫的是正史《三國志》。" },
        { prefix: "B", text: "《聊齋志異》— 蒲松齡 — 文言短篇志怪小說", correct: true, explanation: "《聊齋志異》為清代蒲松齡所著的文言短篇志怪小說（非章回小說）。" },
        { prefix: "C", text: "《儒林外史》— 曹雪芹 — 諷刺小說", correct: false, explanation: "《儒林外史》作者是清代吳敬梓；曹雪芹寫的是《紅樓夢》。" },
        { prefix: "D", text: "《水滸傳》— 吳承恩 — 神魔小說", correct: false, explanation: "吳承恩寫《西遊記》（神魔）；《水滸傳》作者是施耐庵（俠義）。" }
      ]
    },
    {
      question: "下列哪一組詞語的「字形」完全正確，沒有錯別字？",
      options: [
        { prefix: "A", text: "再接再勵、按步就班", correct: false, explanation: "應為「再接再『厲』」、「按『部』就班」。" },
        { prefix: "B", text: "迫不及待、川流不息", correct: true, explanation: "「及」是來得及、「川」是河流，兩詞字形完全正確！" },
        { prefix: "C", text: "默守成規、走頭無路", correct: false, explanation: "應為「『墨』守成規」、「走『投』無路」。" },
        { prefix: "D", text: "一如記往、針貶時弊", correct: false, explanation: "應為「一如『既』往」、「針『砭』時弊」。" }
      ]
    },
    {
      question: "下列「」內的字音，何組讀音兩兩相同？",
      options: [
        { prefix: "A", text: "「角」色扮演 ／ 發生口「角」", correct: false, explanation: "前者讀 ㄐㄩㄝˊ，後者讀 ㄐㄧㄠˇ，讀音不同。" },
        { prefix: "B", text: "「削」弱實力 ／ 「削」皮刀", correct: false, explanation: "前者讀 ㄒㄩㄝˋ，後者讀 ㄒㄧㄠ，讀音不同。" },
        { prefix: "C", text: "「供」應物資 ／ 提「供」協助", correct: true, explanation: "兩者皆讀 ㄍㄨㄥ（表供給、提供義）。" },
        { prefix: "D", text: "「載」歌載舞 ／ 記「載」歷史", correct: false, explanation: "「載」歌載舞讀 ㄗㄞˋ，記「載」讀 ㄗㄞˇ，讀音不同。" }
      ]
    }
  ],
  hanlin: [
    "文化常識：文學演變",
    "字的形音義：字音、字形"
  ]
};
