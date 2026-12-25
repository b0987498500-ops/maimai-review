window.LESSONS = window.LESSONS || {};

// 1/11 (一) 數學 第 12～17 單元
window.LESSONS["01-11"] = {
  date: "1/11 (一)",
  subj: "數學",
  unit: "第 12～17 單元",
  intro: "第 3～4 冊核心幾何與代數細節：因式分解、一元二次判別式、等差等比、線型函數、三角形全等與四邊形性質總整理。",
  sections: [
    {
      id: "m12",
      badge: "單元 12～13",
      title: "因式分解與一元二次方程式",
      boxes: [
        {
          title: "因式分解與解一元二次陷阱",
          lines: [
            "解方程式 (x - 2)(x + 3) = 0 時，絕對 <span class='cloze' onclick='reveal(this)'>不能</span> 兩邊同除以 (x - 2)，否則會漏掉根 x = 2！",
            "配方法第一步驟：必須先把 x² 的係數化為 <span class='cloze' onclick='reveal(this)'>1</span>，再兩邊同時加上「一次項係數一半的平方」。",
            "<strong>判別式 D = b² - 4ac</strong>：D &gt; 0（兩相異實根）；D = 0（兩相等實根／重根）；D &lt; 0（<span class='cloze' onclick='reveal(this)'>無實數解</span>）。"
          ]
        },
        {
          title: "單元 14～15：數列級數與線型函數",
          lines: [
            "等差第 n 項：aₙ = a₁ + (n - 1)d；等差級數 Sₙ = <span class='cloze' onclick='reveal(this)'>n(a₁ + aₙ) / 2</span> = n · a_中。",
            "等比第 n 項：aₙ = a₁ · rⁿ⁻¹（注意：等比數列各項與公比皆不能為 0）。",
            "線型函數 y = ax + b：a ≠ 0 為一次函數（斜直線）；a = 0 為 <span class='cloze' onclick='reveal(this)'>常數函數</span>（水平線，平行 x 軸）。",
            "<strong>一元二次根與係數關係（秒殺題！）</strong>：若 α, β 為 ax² + bx + c = 0 兩根，則 α + β = <span class='cloze' onclick='reveal(this)'>-b / a</span>，αβ = <span class='cloze' onclick='reveal(this)'>c / a</span>。"
          ]
        }
      ]
    },
    {
      id: "m16",
      badge: "單元 16～17",
      title: "三角形全等、邊角關係與平行四邊形",
      boxes: [
        {
          title: "多邊形與三角形邊角細節",
          lines: [
            "n 邊形內角和 = <span class='cloze' onclick='reveal(this)'>(n - 2) × 180°</span>；外角和永遠 = <span class='cloze' onclick='reveal(this)'>360°</span>。",
            "全等五大性質：SSS、SAS、ASA、AAS、RHS（<strong>AAA 與 SSA <span class='cloze' onclick='reveal(this)'>不能</span> 證明全等！</strong>）。",
            "邊角關係：兩邊之和 &gt; 第三邊 &gt; 兩邊之差；同一三角形中「大邊對大角、大角對大邊」。"
          ]
        }
      ],
      diagrams: [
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
            ["平行四邊形", "❌ 不一定", "❌ 不一定", "✅ 是"],
            ["長方形（矩形）", "✅ 是", "❌ 不一定", "✅ 是"],
            ["菱形", "❌ 不一定", "✅ 是", "✅ 是"],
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

// 1/12 (二) 英文 第 9～11 單元
window.LESSONS["01-12"] = {
  date: "1/12 (二)",
  subj: "英文",
  unit: "第 9～11 單元",
  intro: "第 4 冊核心文法細節：形容詞/副詞比較級與最高級、使役動詞主動vs被動、反身代名詞、數量不定代名詞、if/although 與附加問句。",
  sections: [
    {
      id: "e9",
      badge: "單元 9～10",
      title: "比較級最高級、使役動詞與反身代名詞",
      boxes: [
        {
          title: "比較級與最高級修飾細節",
          lines: [
            "修飾比較級（表「…得多」）：用 <span class='cloze' onclick='reveal(this)'>much / even / a lot / far</span>（絕不能用 very！）。",
            "三者以上最高級必加 <span class='cloze' onclick='reveal(this)'>the</span>（in + 地方/範圍；of + 複數名詞）。",
            "「越來越…」：比較級 and 比較級；「越…就越…」：The + 比較級…, the + 比較級…。"
          ]
        },
        {
          title: "使役動詞（make/have/let）與反身代名詞",
          lines: [
            "主動：make / have / let + 受詞 + <span class='cloze' onclick='reveal(this)'>原形 V</span>；注意 help 後可接原 V 或 to V。",
            "被動陷阱：make 若改為被動（be made），後面必須把 <span class='cloze' onclick='reveal(this)'>to</span> 還原回來（He was made to clean the room.）！",
            "<strong>enjoy oneself</strong>（玩得開心）；<strong>by oneself</strong>（獨自地）；主詞與受詞同一人時必用反身代名詞（-self / -selves）。"
          ]
        }
      ]
    },
    {
      id: "e11",
      badge: "單元 11",
      title: "數量不定代名詞、although 與附加問句",
      boxes: [
        {
          title: "although / if 與數量不定代名詞",
          lines: [
            "英文中 <span class='cloze' onclick='reveal(this)'>although / though</span>（雖然）與 <span class='cloze' onclick='reveal(this)'>but</span>（但是）絕對不能同時出現！",
            "<strong>if / when（條件/時間副詞子句）</strong>：用 <span class='cloze' onclick='reveal(this)'>現在簡單式</span> 代替未來式（If it rains tomorrow, we will stay home.）。",
            "<strong>One / Some / Most of the + 複數名詞</strong>：單複數看 of <span class='cloze' onclick='reveal(this)'>前面</span> 的詞（One of... 動詞用單數；Most of the students 動詞用複數）。"
          ]
        }
      ],
      tables: [
        {
          title: "附加問句四大必考例外表",
          headers: ["直述句特徵", "附加問句寫法", "範例"],
          rows: [
            ["前肯定、後否定；前否定、後肯定", "看直述句動詞與主詞（代名詞）", "He likes music, doesn't he?"],
            ["句中含否定字 (never, seldom, little, few)", "視同否定句 → 後面用「肯定」", "He never lies, does he?"],
            ["I am...", "後面固定用 aren't I?", "I am right, aren't I?"],
            ["祈使句 / Let's...", "祈使句用 will you? / Let's 用 shall we?", "Open the door, will you?"]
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

// 1/13 (三) 理化 第 1～4 單元
window.LESSONS["01-13"] = {
  date: "1/13 (三)",
  subj: "理化",
  unit: "第 1～4 單元",
  intro: "第三冊物理化學前四單元細節：測量與密度誤差、水溶液濃度與氣體製備、波動與聲音、光學反射折射與凸透鏡成像！",
  sections: [
    {
      id: "p1",
      badge: "單元 1～2",
      title: "基本測量、密度、水溶液與空氣",
      boxes: [
        {
          title: "測量、天平與密度計算細節",
          lines: [
            "測量值 ＝ <span class='cloze' onclick='reveal(this)'>準確值 ＋ 一位估計值</span>（倒數第二位即為最小刻度單位）。",
            "密度 D = M / V：同種純物質密度為定值（水在 <span class='cloze' onclick='reveal(this)'>4°C</span> 時密度最大 = 1 g/cm³）；M-V 圖斜率越大，密度越 <span class='cloze' onclick='reveal(this)'>大</span>。",
            "氣泡陷阱：排水法測體積若有氣泡附著，測得體積偏大 → 算出的密度偏 <span class='cloze' onclick='reveal(this)'>小</span>！"
          ]
        },
        {
          title: "物質分類、濃度與氣體製備",
          lines: [
            "純物質有固定熔沸點（例：純水 0°C/100°C）；混合物無固定熔沸點（例：食鹽水、空氣、合金）。",
            "重量百分率濃度 P% ＝ <span class='cloze' onclick='reveal(this)'>溶質重 ÷ (溶質重 + 溶劑重)</span> × 100%。",
            "雙氧水＋二氧化錳製氧（<span class='cloze' onclick='reveal(this)'>排水集氣法</span>，助燃性）；大理石＋稀鹽酸製二氧化碳（不可燃不助燃，使澄清石灰水變混濁）。"
          ]
        }
      ]
    },
    {
      id: "p3",
      badge: "單元 3～4",
      title: "波動聲音、光的反射折射與透鏡成像",
      boxes: [
        {
          title: "波速公式與聲音三要素",
          lines: [
            "波速 v = f × λ（波速只與 <span class='cloze' onclick='reveal(this)'>介質</span> 有關；空氣中音速 v = 331 + 0.6T）。",
            "聲音三要素：響度（看 <span class='cloze' onclick='reveal(this)'>振幅</span>，單位分貝 dB）、音調（看 <span class='cloze' onclick='reveal(this)'>頻率</span>，單位赫茲 Hz）、音色（看波形）。",
            "人耳聽覺範圍：<span class='cloze' onclick='reveal(this)'>20～20,000 Hz</span>；原聲與回聲間隔 ≥ 0.1 秒才能分辨（約需距離牆壁 17 公尺以上）。"
          ]
        },
        {
          title: "光學反射與折射細節",
          lines: [
            "入射角 ＝ 入射光與 <span class='cloze' onclick='reveal(this)'>法線</span> 的夾角（不是與鏡面的夾角！）。",
            "光速快慢：真空 &gt; 空氣 &gt; 水 &gt; 玻璃；光由快進慢（空氣→水）會偏向 <span class='cloze' onclick='reveal(this)'>法線</span>（折射角 &lt; 入射角）。",
            "近視眼戴 <span class='cloze' onclick='reveal(this)'>凹透鏡</span>（發散光線）；遠視／老花眼戴 <span class='cloze' onclick='reveal(this)'>凸透鏡</span>（會聚光線）。",
            "光的三原色：紅、綠、藍（RGB，全相加為白光）；物體呈現什麼顏色就是「反射」該色光（白色全反射、黑色全吸收）。",
            "<strong>平面鏡與面鏡細節</strong>：平面鏡成正立、等大、左右相反 <span class='cloze' onclick='reveal(this)'>虛像</span>，物距＝像距；凹面鏡會聚光線（手電筒反光罩），凸面鏡發散擴大視野（轉彎處反光鏡）。"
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
          headers: ["物體位置", "像的性質（正倒/大小/實虛）", "常見應用"],
          rows: [
            ["物距 &gt; 2F", "倒立、縮小、實像", "照相機、人眼"],
            ["物距 ＝ 2F", "倒立、等大、實像（像距也在 2F）", "測焦距基準點"],
            ["F &lt; 物距 &lt; 2F", "倒立、放大、實像", "投影機、幻燈機"],
            ["物距 ＝ F（焦點上）", "不成像（平行光）", "探照燈"],
            ["物距 &lt; F（焦距內）", "正立、放大、虛像", "放大鏡（不可投影在紙屏上）"]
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

// 1/14 (四) 公民 第 1～4 單元
window.LESSONS["01-14"] = {
  date: "1/14 (四)",
  subj: "公民",
  unit: "第 1～4 單元",
  intro: "第一冊社會生活篇核心細節：公民身分與人權、家庭型態與親屬稱謂、志願結社與多元文化、社會規範與社會安全制度！",
  sections: [
    {
      id: "civ1",
      badge: "單元 1～2",
      title: "公民身分、性別平等與家庭親屬",
      boxes: [
        {
          title: "國籍取得、性別與人權細節",
          lines: [
            "我國國籍取得採「<span class='cloze' onclick='reveal(this)'>屬人主義為主，屬地主義為輔</span>」（父母任一方為我國國民即有國籍；棄嬰生父不詳才採屬地）。",
            "<strong>生理性別（Sex）vs. 社會性別（Gender）</strong>：刻板印象是固定看法；性別偏見是帶有好惡態度；<span class='cloze' onclick='reveal(this)'>性別歧視</span> 則是實際上的不公平差別待遇。",
            "校園性平事件應向學校「<span class='cloze' onclick='reveal(this)'>性別平等教育委員會</span>」申請調查。"
          ]
        },
        {
          title: "家庭型態與親屬分類細節",
          lines: [
            "核心家庭（父母＋未婚子女）、折衷／三代家庭（祖父母＋父母＋未婚子女）、大家庭（含已婚兄弟姊妹）。",
            "親屬三類：配偶（無血親也無姻親！）、血親（自然血親與擬制血親如養子女）、<span class='cloze' onclick='reveal(this)'>姻親</span>（血親之配偶、配偶之血親、配偶之血親之配偶；注意：親家與親家無親屬關係！）。"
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
      title: "志願結社、社會規範與社會安全",
      boxes: [
        {
          title: "志願結社、文化位階與社會規範",
          lines: [
            "文化沒有高低優劣（文化相對論），應避免 <span class='cloze' onclick='reveal(this)'>我族中心主義</span>。",
            "四大社會規範：風俗習慣、倫理道德、宗教信仰（皆無國家強制力）vs. <span class='cloze' onclick='reveal(this)'>法律</span>（唯一具國家強制力！）。",
            "<strong>志願結社三大特徵</strong>：非營利性、民間發起、自主性（例如家扶基金會、董氏基金會）；能匯聚民意並監督政府。"
          ]
        }
      ],
      tables: [
        {
          title: "社會安全制度：社會保險 vs. 社會救助 vs. 社會福利",
          headers: ["制度類型", "是否需先繳費？", "主要對象與例子"],
          rows: [
            ["社會保險", "✅ 需平時繳交保費", "全體或特定工作國民（全民健保、勞保、國民年金）"],
            ["社會救助", "❌ 不需繳費（政府稅收支應）", "低收入戶、遭逢急難者（急難救助金、生活扶助）"],
            ["福利服務", "❌ 多由政府或民間提供", "長照服務、身障補助、免費疫苗與育兒津貼"]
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
        { prefix: "D", text: "沒有親屬關係", correct: false, explanation: "配偶之血親屬於民法規範的姻親；「配偶的血親的配偶」（如連襟、妯娌）也是姻親，只有「血親的配偶的血親」（親家）才無親屬關係。" }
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
    }
  ],
  hanlin: [
    "公民：第 1 回 公民身分及社群參與",
    "公民：第 2 回 社會參與"
  ]
};

// 1/15 (五) 國文 第 7～9 單元
window.LESSONS["01-15"] = {
  date: "1/15 (五)",
  subj: "國文",
  unit: "第 7～9 單元",
  intro: "文學概說（韻文與非韻文流變、近體詩格律）與字音、字形易錯字辨析細節大整理！",
  sections: [
    {
      id: "c7",
      badge: "單元 7",
      title: "中國文學流變（韻文・近體詩格律・小說）",
      boxes: [
        {
          title: "韻文演變順序與代表作品",
          lines: [
            "<strong>先秦</strong>：北方《<span class='cloze' onclick='reveal(this)'>詩經</span>》（四言為主，中國最早詩歌總集，分風雅頌／賦比興）；南方《楚辭》（屈原，浪漫多「兮」字）。",
            "<strong>漢代</strong>：漢賦（散文體韻文）；<span class='cloze' onclick='reveal(this)'>樂府詩</span>（可入樂、句數不限、可換韻）。",
            "<strong>唐代</strong>：近體詩（絕句 4 句、律詩 8 句，嚴守平仄對仗）；<strong>宋代</strong>：<span class='cloze' onclick='reveal(this)'>詞</span>（長短句，填詞依詞牌）；<strong>元代</strong>：曲（散曲＋雜劇，可加襯字）。"
          ]
        },
        {
          title: "近體詩格律必考細節",
          lines: [
            "押韻：<span class='cloze' onclick='reveal(this)'>偶數句</span> 必押韻（第一句可押可不押），且必須一韻到底、不可換韻。",
            "對仗：絕句 <span class='cloze' onclick='reveal(this)'>不要求</span> 對仗；律詩的 <span class='cloze' onclick='reveal(this)'>頷聯（3、4句）與頸聯（5、6句）</span> 必須對仗！"
          ]
        }
      ],
      tables: [
        {
          title: "四大章回小說與文體對照表",
          headers: ["作品", "作者與時代", "核心考點"],
          rows: [
            ["《三國演義》", "元末明初・羅貫中", "歷史演義小說（七實三虛），非正史《三國志》"],
            ["《水滸傳》", "元末明初・施耐庵", "俠義（英雄）小說，官逼民反梁山泊"],
            ["《西遊記》", "明代・吳承恩", "神魔（神怪）小說，唐三藏取經"],
            ["《紅樓夢》", "清代・曹雪芹", "章回言情小說巔峰（賈寶玉、林黛玉）"],
            ["《聊齋志異》", "清代・蒲松齡", "「文言」短篇志怪小說（非章回！）"]
          ]
        }
      ]
    },
    {
      id: "c8",
      badge: "單元 8～9",
      title: "會考高頻易錯「字音」與「字形」",
      boxes: [
        {
          title: "一字多音與易讀錯字（常考！）",
          lines: [
            "「<strong>角</strong>」色（<span class='cloze' onclick='reveal(this)'>ㄐㄩㄝˊ</span>）；口「角」（ㄐㄧㄠˇ）。",
            "「<strong>供</strong>」應（ㄍㄨㄥ）；「供」品／口「供」（<span class='cloze' onclick='reveal(this)'>ㄍㄨㄥˋ</span>）。",
            "「<strong>削</strong>」弱（<span class='cloze' onclick='reveal(this)'>ㄒㄩㄝˋ</span>）；「削」蘋果（ㄒㄧㄠ）。",
            "「<strong>塑</strong>」膠（<span class='cloze' onclick='reveal(this)'>ㄙㄨˋ</span>，不是ㄕㄨㄛˋ）；「<strong>綻</strong>」放（ㄓㄢˋ，不是ㄉㄧㄥˋ）。"
          ]
        },
        {
          title: "形近錯別字秒殺對比",
          lines: [
            "「再接再 <span class='cloze' onclick='reveal(this)'>厲</span>」（不是「勵」）；「迫不 <span class='cloze' onclick='reveal(this)'>及</span> 待」（不是「急」）。",
            "「<span class='cloze' onclick='reveal(this)'>一如既往</span>」（不是「一如記往」）；「<span class='cloze' onclick='reveal(this)'>按部就班</span>」（不是「按步就班」）。",
            "「<span class='cloze' onclick='reveal(this)'>川流不息</span>」（不是「穿」）；「<span class='cloze' onclick='reveal(this)'>默守成規</span> → 應作『墨』守成規」（墨子！）。"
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
      question: "下列哪一組詞語的「字形」完全正確，沒有錯別字？",
      options: [
        { prefix: "A", text: "再接再勵、按步就班", correct: false, explanation: "應為「再接再『厲』」、「按『部』就班」。" },
        { prefix: "B", text: "迫不及待、川流不息", correct: true, explanation: "「及」是來得及、「川」是河流，兩詞字形完全正確！" },
        { prefix: "C", text: "默守成規、穿流不息", correct: false, explanation: "應為「『墨』守成規」、「『川』流不息」。" },
        { prefix: "D", text: "一如記往、迫不急待", correct: false, explanation: "應為「一如『既』往」、「迫不『及』待」。" }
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
