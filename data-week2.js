window.LESSONS = window.LESSONS || {};

// 1/4 (一) 數學 第 6～11 單元
window.LESSONS["01-04"] = {
  date: "1/4 (一)",
  subj: "數學",
  unit: "第 6～11 單元",
  intro: "比例式與正反比、不等式變號規則、對稱與三視圖、統計數據、乘法公式與多項式、平方根與畢氏定理細節整理。",
  sections: [
    {
      id: "m6",
      badge: "單元 6～7",
      title: "比例式、正反比與一元一次不等式",
      boxes: [
        {
          title: "比例式與正反比公式",
          lines: [
            "若 a : b = c : d，則內項乘積＝外項乘積：<span class='cloze' onclick='reveal(this)'>bc = ad</span>；可設 a = bk，c = dk（或 2x = 3y ⇒ x : y = <span class='cloze' onclick='reveal(this)'>3 : 2</span>）。",
            "<strong>正比</strong>：y = kx（k ≠ 0），y/x 為定值；圖形為通過原點的直線。",
            "<strong>反比</strong>：xy = k（k ≠ 0），兩數乘積為定值（注意：x + y = 10 既非正比也非反比！）。"
          ]
        },
        {
          title: "一元一次不等式變號陷阱",
          lines: [
            "不等號兩邊同時乘以或除以一個 <span class='cloze' onclick='reveal(this)'>負數</span> 時，不等號方向必須 <span class='cloze' onclick='reveal(this)'>顛倒</span>！",
            "數線圖示：包含等號（≤, ≥）畫 <span class='cloze' onclick='reveal(this)'>實心點</span>；不包含（&lt;, &gt;）畫 <span class='cloze' onclick='reveal(this)'>空心點</span>。",
            "「至少、不小於」用 ≥；「不超過、至多」用 ≤；「未滿、低於」用 &lt;。"
          ]
        }
      ]
    },
    {
      id: "m8",
      badge: "單元 8～9",
      title: "線對稱、三視圖與統計圖表",
      boxes: [
        {
          title: "對稱與統計關鍵細節",
          lines: [
            "對稱軸數：正 n 邊形有 <span class='cloze' onclick='reveal(this)'>n</span> 條對稱軸；長方形 2 條、菱形 2 條、平行四邊形 <span class='cloze' onclick='reveal(this)'>0</span> 條！",
            "<strong>中位數</strong>：資料必先 <span class='cloze' onclick='reveal(this)'>由小到大排列</span>！總數偶數個取中間兩數平均。",
            "<strong>累積相對次數</strong>：最後一組必等於 <span class='cloze' onclick='reveal(this)'>100%</span>；折線圖由每組「上限」對應累積次數。"
          ]
        }
      ]
    },
    {
      id: "m10",
      badge: "單元 10～11",
      title: "乘法公式、多項式、平方根與畢氏定理",
      boxes: [
        {
          title: "四大乘法公式與多項式細節",
          lines: [
            "(a + b)² = a² + 2ab + b²；(a - b)² = a² - 2ab + b²；(a + b)(a - b) = <span class='cloze' onclick='reveal(this)'>a² - b²</span>。",
            "多項式定義：未知數 x 不能出現在 <span class='cloze' onclick='reveal(this)'>分母</span>、<span class='cloze' onclick='reveal(this)'>根號內</span> 或 <span class='cloze' onclick='reveal(this)'>絕對值內</span>！",
            "除法餘式定理概念：被除式 ＝ 除式 × 商式 ＋ 餘式（餘式次數必 <span class='cloze' onclick='reveal(this)'>小於</span> 除式次數）。"
          ]
        },
        {
          title: "平方根與畢氏定理陷阱",
          lines: [
            "√(a²) = <span class='cloze' onclick='reveal(this)'>|a|</span>（例：√((-5)²) = 5，不是 -5！）。",
            "「a 的平方根」有正負兩個 ±√a；「√a」只代表 <span class='cloze' onclick='reveal(this)'>正平方根</span>。",
            "常用畢氏數（必背秒殺）：(3, 4, 5)、(5, 12, 13)、(7, 24, 25)、(8, 15, 17)。",
            "兩點 A(x₁, y₁)、B(x₂, y₂) 距離 ＝ <span class='cloze' onclick='reveal(this)'>√[(x₁-x₂)² + (y₁-y₂)²]</span>。",
            "根式化簡細節：分母有理化乘以共軛根式，例如 1/(√3 - √2) 上下同乘 <span class='cloze' onclick='reveal(this)'>(√3 + √2)</span>。",
            "<strong>直角三角形斜邊上的高</strong>：兩股 a, b、斜邊 c，斜邊高 h ＝ <span class='cloze' onclick='reveal(this)'>ab / c</span>（用面積相等秒算！）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "正比 vs. 反比圖形 ＆ 畢氏定理常見直角三角形",
          caption: "正比必過原點 (0,0)；反比為雙曲線不與兩軸相交。畢氏數 (3,4,5)、(5,12,13)、(7,24,25)、(8,15,17) 考前必背！",
          svg: `<svg viewBox="0 0 640 165" width="620" height="165" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="8" width="200" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="20" y="28" font-size="12" font-weight="bold" fill="#1e293b">正比 y = kx (k&gt;0)</text>
            <line x1="30" y1="90" x2="185" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="108" y1="35" x2="108" y2="145" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="55" y1="138" x2="160" y2="42" stroke="#3b66f5" stroke-width="2.5"/>
            <circle cx="108" cy="90" r="3.5" fill="#ef4444"/><text x="114" y="102" font-size="10" fill="#ef4444">必過原點</text>

            <rect x="220" y="8" width="200" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="232" y="28" font-size="12" font-weight="bold" fill="#1e293b">反比 xy = k (k&gt;0)</text>
            <line x1="242" y1="90" x2="397" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="320" y1="35" x2="320" y2="145" stroke="#94a3b8" stroke-width="1.5"/>
            <path d="M330,40 Q334,82 390,84" fill="none" stroke="#16a34a" stroke-width="2.5"/>
            <path d="M250,96 Q306,98 310,140" fill="none" stroke="#16a34a" stroke-width="2.5"/>

            <rect x="432" y="8" width="200" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="444" y="28" font-size="12" font-weight="bold" fill="#1e293b">畢氏定理 a² + b² = c²</text>
            <polygon points="465,130 575,130 465,55" fill="#eef2ff" stroke="#3b66f5" stroke-width="2"/>
            <rect x="465" y="118" width="12" height="12" fill="none" stroke="#3b66f5"/>
            <text x="450" y="98" font-size="12" font-weight="bold" fill="#1e293b">a</text>
            <text x="515" y="146" font-size="12" font-weight="bold" fill="#1e293b">b</text>
            <text x="526" y="86" font-size="12" font-weight="bold" fill="#dc2626">c (斜邊)</text>
          </svg>`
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
      question: "若 a = -7，則 √(a²) + (√16 的平方根) 中，單純計算 √((-7)²) 的結果為何？",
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

// 1/5 (二) 英文 第 5～8 單元
window.LESSONS["01-05"] = {
  date: "1/5 (二)",
  subj: "英文",
  unit: "第 5～8 單元",
  intro: "過去式、感官動詞、過去進行式、不定詞 vs. 動名詞、虛主詞/虛受詞 it、以及四大「花費」動詞（spend / take / cost / pay）必考細節！",
  sections: [
    {
      id: "e5",
      badge: "單元 5～6",
      title: "過去式、because/so 與所有格代名詞",
      boxes: [
        {
          title: "連接詞禁忌與所有格代名詞",
          lines: [
            "英文中 <span class='cloze' onclick='reveal(this)'>because 和 so</span> 絕對不能同時出現在同一個句子裡！",
            "所有格代名詞 ＝ 所有格＋名詞（例：my book = <span class='cloze' onclick='reveal(this)'>mine</span>；her bag = <span class='cloze' onclick='reveal(this)'>hers</span>）。",
            "<strong>both A and B</strong> 作主詞時，動詞永遠用 <span class='cloze' onclick='reveal(this)'>複數</span>。"
          ]
        },
        {
          title: "感官動詞與連綴動詞細節",
          lines: [
            "感官動詞（see, watch, hear, feel）＋ 受詞 ＋ <span class='cloze' onclick='reveal(this)'>原形 V（表事實）或 V-ing（表正在進行）</span>。",
            "連綴動詞（look, sound, smell, taste, feel）＋ <span class='cloze' onclick='reveal(this)'>形容詞</span>；若要接名詞必須加 <span class='cloze' onclick='reveal(this)'>like</span>（It sounds like a good idea.）。"
          ]
        }
      ]
    },
    {
      id: "e7",
      badge: "單元 7～8",
      title: "不定詞/動名詞、未來式與四大「花費」",
      boxes: [
        {
          title: "V-ing vs. to V（意義不同必考！）",
          lines: [
            "<strong>stop + V-ing</strong>（停止正在做的事）vs. <strong>stop + to V</strong>（停下來去做另一件事）。",
            "<strong>remember / forget + V-ing</strong>（記得/忘記「做過」的事）vs. <strong>+ to V</strong>（記得/忘記「要去做」的事）。",
            "只接 V-ing 的動詞：enjoy, <span class='cloze' onclick='reveal(this)'>practice</span>, finish, mind, keep, avoid。"
          ]
        }
      ],
      tables: [
        {
          title: "四大「花費（時間/金錢）」動詞比較表",
          headers: ["動詞", "主詞", "後方接法（必考介系詞/不定詞）"],
          rows: [
            ["spend (spent)", "人", "人 + spend + 時間/金錢 + (in) V-ing / on N"],
            ["take (took)", "It / 事物", "It + takes + 人 + 時間 + to V"],
            ["cost (cost)", "It / 事物", "事物 + costs + 人 + 金錢（不能花時間！）"],
            ["pay (paid)", "人", "人 + pay + 金錢 + for + 物品"]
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
      question: "When I walked into the classroom, I saw Kevin ____ a comic book.",
      options: [
        { prefix: "A", text: "to read", correct: false, explanation: "主動語態下，感官動詞 see 後面不能接不定詞 to V。" },
        { prefix: "B", text: "reading", correct: true, explanation: "感官動詞 see + 受詞 + V-ing，強調「看見正在進行的動作」。" },
        { prefix: "C", text: "reads", correct: false, explanation: "受詞補語不能使用第三人稱單數現在式。" },
        { prefix: "D", text: "was reading", correct: false, explanation: "前面已有動詞 saw，後面受詞補語不能再出現 be 動詞 was。" }
      ]
    },
    {
      question: "Remember ____ the door before you leave the house.",
      options: [
        { prefix: "A", text: "to lock", correct: true, explanation: "門還沒鎖，「記得要去鎖門」用 remember + to V。" },
        { prefix: "B", text: "locking", correct: false, explanation: "remember + V-ing 代表「記得已經鎖過了」，與 before you leave 語意不合。" },
        { prefix: "C", text: "lock", correct: false, explanation: "remember 後不能直接接原形動詞。" },
        { prefix: "D", text: "locked", correct: false, explanation: "文法不符。" }
      ]
    }
  ],
  hanlin: [
    "Level 1：其他生活常用文法／題組",
    "Level 2：文法單元 5（介系詞）",
    "Level 3：文法單元 9（動名詞與不定詞）"
  ]
};

// 1/6 (三) 生物 第 6～9 單元
window.LESSONS["01-06"] = {
  date: "1/6 (三)",
  subj: "生物",
  unit: "第 6～9 單元",
  intro: "第二冊生物全細節：細胞分裂 vs. 減數分裂、孟德爾遺傳與人類性聯遺傳、五界分類特徵、生態系與能量/碳循環。",
  sections: [
    {
      id: "b6",
      badge: "單元 6～7",
      title: "生殖、細胞分裂 vs. 減數分裂與遺傳",
      boxes: [
        {
          title: "花與人類生殖細節",
          lines: [
            "開花植物：精細胞在 <span class='cloze' onclick='reveal(this)'>花粉管</span> 中移動至胚珠；受精後，<span class='cloze' onclick='reveal(this)'>胚珠</span> 發育成種子，<span class='cloze' onclick='reveal(this)'>子房</span> 發育成果實。",
            "人類受精場所在 <span class='cloze' onclick='reveal(this)'>輸卵管</span>；胎兒在子宮透過 <span class='cloze' onclick='reveal(this)'>胎盤</span> 與臍帶獲得養分（母體與胎兒血液不直接相通）。"
          ]
        },
        {
          title: "遺傳與血型細節",
          lines: [
            "ABO 血型由 <span class='cloze' onclick='reveal(this)'>Iᴬ, Iᴮ, i</span> 三種等位基因控制（Iᴬ=Iᴮ &gt; i）。A 型(Iᴬi) 與 B 型(Iᴮi) 父母可能生出 A、B、AB、O 四種血型小孩！",
            "性染色體：男生為 <span class='cloze' onclick='reveal(this)'>XY</span>，女生為 <span class='cloze' onclick='reveal(this)'>XX</span>；生男生女機率各 1/2，由父親精子決定。",
            "紅綠色盲/血友病為 <span class='cloze' onclick='reveal(this)'>X 染色體隱性</span> 遺傳，男性只要一條異常就發病，故男生患病機率高於女生。"
          ]
        }
      ],
      tables: [
        {
          title: "細胞分裂 vs. 減數分裂終極對照表",
          headers: ["比較項目", "細胞分裂（體細胞）", "減數分裂（產生配子）"],
          rows: [
            ["染色體複製次數", "1 次", "1 次"],
            ["細胞分裂次數", "1 次", "2 次"],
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
      title: "生物分類五界與生態系物質循環",
      boxes: [
        {
          title: "學名與五界分類細節",
          lines: [
            "二名法學名（拉丁文）：<span class='cloze' onclick='reveal(this)'>屬名</span>（首字大寫）＋ <span class='cloze' onclick='reveal(this)'>種小名</span>（全小寫）；分類階層：界門綱目科屬種（同屬必同科）。",
            "<strong>原核生物界</strong>（細菌、藍綠菌）：唯一 <span class='cloze' onclick='reveal(this)'>沒有細胞核膜</span> 的生物！",
            "<strong>真菌界</strong>（酵母菌、黴菌、蕈類）：有細胞壁、無葉綠體，行異營（分解者）；注意：酵母菌單細胞無菌絲。"
          ]
        },
        {
          title: "植物與動物界細節",
          lines: [
            "植物演化：蘚苔（無維管束）→ 蕨類（有維管束、孢子繁殖）→ 裸子（無花果實，種子裸露）→ 被子（開花結果）。",
            "能量金字塔：每往上一層只傳遞約 <span class='cloze' onclick='reveal(this)'>10%</span> 能量，故食物鏈不會太長；生物累積作用（重金屬/戴奧辛）越高級消費者濃度越 <span class='cloze' onclick='reveal(this)'>高</span>。",
            "<strong>氮循環與碳循環細節</strong>：空氣中氮氣 (N₂) 不能直接被植物利用，需靠根瘤菌等 <span class='cloze' onclick='reveal(this)'>固氮細菌</span> 轉成含氮物質；碳循環主要靠 <span class='cloze' onclick='reveal(this)'>光合作用</span> 固定二氧化碳。"
          ]
        }
      ],
      diagrams: [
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

// 1/7 (四) 地理 第 1～4 單元
window.LESSONS["01-07"] = {
  date: "1/7 (四)",
  subj: "地理",
  unit: "第 1～4 單元",
  intro: "經緯度時區、等高線地形判讀、臺灣位置海岸離島、氣候水文與人口產業細節總整理。",
  sections: [
    {
      id: "g1",
      badge: "單元 1～2",
      title: "經緯度、時區、等高線與臺灣地形海岸",
      boxes: [
        {
          title: "經緯度、時區與等高線細節",
          lines: [
            "經度每差 <span class='cloze' onclick='reveal(this)'>15°</span> 時差 1 小時，<strong>東邊時間較早（＋），西邊較晚（－）</strong>；臺灣位於東八區（120°E）。",
            "等高線越 <span class='cloze' onclick='reveal(this)'>密集</span> 坡度越陡；等高線向「高處」凸出為 <span class='cloze' onclick='reveal(this)'>河谷</span>（向低處凸出為山脊）。",
            "比例尺越大，範圍越 <span class='cloze' onclick='reveal(this)'>小</span>、內容越 <span class='cloze' onclick='reveal(this)'>詳細</span>（1/5,000 &gt; 1/50,000）。"
          ]
        },
        {
          title: "臺灣四大海岸與離島成因",
          lines: [
            "北部（岬灣海岸，基隆港）、西部（<span class='cloze' onclick='reveal(this)'>沙岸</span>，沙洲潟湖：七股潟湖、布袋鹽田）、東部（斷層海岸，清水斷崖）、南部（<span class='cloze' onclick='reveal(this)'>珊瑚礁海岸</span>，墾丁）。",
            "離島成因：火山島（澎湖、綠島、蘭嶼、龜山島）；珊瑚礁島（<span class='cloze' onclick='reveal(this)'>小琉球</span>、東沙、太平島）；大陸島（<span class='cloze' onclick='reveal(this)'>金門、馬祖</span>）。"
          ]
        }
      ]
    },
    {
      id: "g3",
      badge: "單元 3～4",
      title: "臺灣氣候水文與人口結構",
      boxes: [
        {
          title: "臺灣氣候與水文細節",
          lines: [
            "北回歸線（23.5°N）通過嘉義水上、花蓮瑞穗；以北為副熱帶季風，以南為熱帶季風。",
            "降雨特徵：北部（基隆/宜蘭）<span class='cloze' onclick='reveal(this)'>全年有雨</span>（冬季東北季風迎風坡）；南部（高雄/屏東）<span class='cloze' onclick='reveal(this)'>夏雨冬乾</span>（位於東北季風背風側）。",
            "水文：河川大多東西向、坡陡流急、含沙量大、流量變化大（荒溪型）。"
          ]
        },
        {
          title: "人口金字塔與扶養比細節",
          lines: [
            "臺灣已邁入「高齡社會」（65 歲以上 ≥ 14%），即將進入「超高齡社會」（≥ 20%）；少子化導致 <span class='cloze' onclick='reveal(this)'>扶養比</span> 上升。",
            "扶養比公式 ＝（幼年 0～14 歲 ＋ 老年 65 歲以上）÷ <span class='cloze' onclick='reveal(this)'>壯年 15～64 歲</span> × 100%。",
            "<strong>臺灣產業與區域發展細節</strong>：一級農業朝向精緻化與休閒農業；二級工業以科學園區（竹科/中科/南科）高科技為主；臺灣北部（臺北）為政治金融中心，南部（高雄）為重工業與海運樞紐。"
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
          caption: "等高線口訣：向「高」處凸出是河「谷」（高谷）；臺灣冬季東北季風被中央山脈擋住，造就「基隆宜蘭濕、高雄屏東乾」！",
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
    }
  ],
  hanlin: [
    "地理：第 1 回 地理概論（上）",
    "地理：第 2 回 地理概論（下）（前段臺灣人口與文化）"
  ]
};

// 1/8 (五) 國文 第 4～6 單元
window.LESSONS["01-08"] = {
  date: "1/8 (五)",
  subj: "國文",
  unit: "第 4～6 單元",
  intro: "應用文（書信格式/提稱語/啟封詞、題辭、對聯格律）與文化常識（干支時辰、季節節慶、年齡代稱）必考細節大表！",
  sections: [
    {
      id: "c4",
      badge: "單元 4～5",
      title: "書信格式、題辭與對聯格律",
      boxes: [
        {
          title: "書信（稱謂・提稱語・啟封詞）細節",
          lines: [
            "信封中間收信人稱謂是「<strong>郵差</strong>對收信人的稱呼」，絕不能寫「家父」或「吾師」，要寫「○○○ 先生／老師 道啟（平輩大啟、晚輩收啟）」，不可寫「敬啟」！",
            "提稱語：對父母「<span class='cloze' onclick='reveal(this)'>膝下</span>」、師長「<span class='cloze' onclick='reveal(this)'>函丈／壇席</span>」、平輩「<span class='cloze' onclick='reveal(this)'>大鑒／台鑒</span>」、晚輩「<span class='cloze' onclick='reveal(this)'>青鑒／如晤</span>」。",
            "「家嚴/家慈」稱自己父母；「令尊/令堂」稱對方父母。"
          ]
        },
        {
          title: "對聯格律四大規則（必考！）",
          lines: [
            "① 上下聯字數相等、詞性相同、結構對稱。",
            "② <strong>平仄相反</strong>：最關鍵看最後一字！上聯尾字必須是 <span class='cloze' onclick='reveal(this)'>仄聲（三、四聲）</span>，下聯尾字必須是 <span class='cloze' onclick='reveal(this)'>平聲（一、二聲）</span>。",
            "③ 張貼位置：面對大門，<strong>右邊貼上聯，左邊貼下聯</strong>（橫批由右至左念時）。"
          ]
        }
      ],
      tables: [
        {
          title: "四大場合「題辭」速查大表",
          headers: ["場合", "常見必考題辭", "易錯提醒"],
          rows: [
            ["結婚", "天作之合、百年好合、宜室宜家、琴瑟和鳴", "「于歸之喜」限用於嫁女兒！"],
            ["生子/生女", "弄璋之喜（生男）、弄瓦之喜（生女）", "璋＝玉（男）；瓦＝紡錘（女）"],
            ["祝壽", "松柏長青、福如東海、壽比南山", "「天賜遐齡」通用；「萱堂集瑞」祝母壽"],
            ["開業", "駿業宏開、大展鴻圖、近悅遠來", "「妙手回春/杏林春暖」限醫院診所"],
            ["哀輓", "駕鶴西歸（男）、音容宛在、典型夙昔", "「慈顏已杳/母儀千古」限女性"]
          ]
        }
      ]
    },
    {
      id: "c6",
      badge: "單元 6",
      title: "文化常識：時辰、季節節慶與年齡代稱",
      boxes: [
        {
          title: "十二時辰與季節關鍵詞",
          lines: [
            "子時（23:00～01:00）→ 丑 → 寅 → 卯（05～07）→ 辰 → 巳 → 午時（11～13）→ 未 → 申 → 酉 → 戌 → 亥。",
            "季節風物：東風/楊柳/桃花＝<span class='cloze' onclick='reveal(this)'>春</span>；南風/薰風/荷花/蟬＝<span class='cloze' onclick='reveal(this)'>夏</span>；西風/金風/楓葉/菊＝<span class='cloze' onclick='reveal(this)'>秋</span>；朔風/北風/梅花/雪＝<span class='cloze' onclick='reveal(this)'>冬</span>。"
          ]
        }
      ],
      tables: [
        {
          title: "古代「年齡代稱」必背對照表",
          headers: ["年齡", "代稱", "出處／記憶提示"],
          rows: [
            ["13～14 歲（女）", "豆蔻年華", "杜牧詩：娉娉嫋嫋十三餘，豆蔻梢頭二月初"],
            ["15 歲", "志學之年（男）/ 及笄之年（女）", "吾十有五而志於學；女子插笄成年"],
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
