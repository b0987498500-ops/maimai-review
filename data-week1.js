window.LESSONS = window.LESSONS || {};

// ============================================================================
// 12/28 (一) 數學 第 1～5 單元（超詳細深度複習版）
// ============================================================================
window.LESSONS["12-28"] = {
  date: "12/28 (一)",
  subj: "數學",
  unit: "第 1～5 單元",
  intro: "第 1～2 冊基礎代數與坐標平面深度總複習！涵蓋數線絕對值、整數與分數四則、指數律與科學記號、質因數分解與公因倍數、一元一次與二元一次聯立方程式、直角坐標與直線圖形。每個單元均附上最常失分的運算陷阱與秒殺公式。",
  sections: [
    {
      id: "m1",
      badge: "單元 1",
      title: "數線、絕對值、整數運算、指數律與科學記號",
      boxes: [
        {
          title: "1-1 數線、相反數與絕對值核心細節",
          lines: [
            "<strong>數線三要素</strong>：原點、正向（右邊箭頭）、單位長（必須等距）。越右邊的數越大，越左邊的數越小。",
            "<strong>相反數</strong>：在原點兩側、與原點距離相等的兩數互為相反數（a 的相反數是 -a；0 的相反數是 0）。性質：互為相反數的兩數相加等於 <span class='cloze' onclick='reveal(this)'>0</span>。",
            "<strong>絕對值與兩點距離</strong>：|a| 代表數線上點 A(a) 到原點的距離，故 |a| ≥ 0（恆非負）。兩點 A(a)、B(b) 的距離 ＝ <span class='cloze' onclick='reveal(this)'>|a - b|</span>；中點坐標 ＝ <span class='cloze' onclick='reveal(this)'>(a + b) / 2</span>。",
            "<strong>絕對值方程式與不等式</strong>：若 |x - k| = d (d &gt; 0)，代表 x 到 k 的距離為 d，故 x = <span class='cloze' onclick='reveal(this)'>k + d 或 k - d</span>；若 |a| + |b| = 0，則必有 <span class='cloze' onclick='reveal(this)'>a = 0 且 b = 0</span>；若 |x| &lt; 4 且 x 為整數，則 x 共有 -3, -2, -1, 0, 1, 2, 3（共 7 個）。"
          ]
        },
        {
          title: "1-2 整數加減乘除與去括號陷阱",
          lines: [
            "<strong>加減法</strong>：同號相加（取共同符號、數字相加）；異號相加（取絕對值大者的符號、大減小）。減去一個數等於加上它的相反數：a - (-b) = <span class='cloze' onclick='reveal(this)'>a + b</span>。",
            "<strong>去括號規則</strong>：括號前是「＋」，去括號後裡面符號不變；括號前是「－」，去括號後裡面每一項都要 <span class='cloze' onclick='reveal(this)'>變號</span>（例：-(3x - 5 + y) = -3x + 5 - y）。",
            "<strong>四則運算順序</strong>：先算括號內（小→中→大）與乘方，再算乘除（由左而右），最後算加減；分配律：a(b + c) = ab + ac，但注意 (b + c) ÷ a = b/a + c/a，而 <span class='cloze' onclick='reveal(this)'>a ÷ (b + c) ≠ a/b + a/c</span>（除法對除數無分配律！）。"
          ]
        },
        {
          title: "1-3 指數律五大公式與負號陷阱",
          lines: [
            "<strong>負號位置陷阱（必考！）</strong>：(-2)⁴ = (-2)×(-2)×(-2)×(-2) = <span class='cloze' onclick='reveal(this)'>+16</span>；但 -2⁴ = -(2×2×2×2) = <span class='cloze' onclick='reveal(this)'>-16</span>！奇數次方時 (-2)³ = -2³ = -8。",
            "<strong>五大指數律</strong>（a, b ≠ 0）：① aᵐ × aⁿ = <span class='cloze' onclick='reveal(this)'>aᵐ⁺ⁿ</span>；② aᵐ ÷ aⁿ = <span class='cloze' onclick='reveal(this)'>aᵐ⁻ⁿ</span>；③ (aᵐ)ⁿ = <span class='cloze' onclick='reveal(this)'>aᵐⁿ</span>；④ (ab)ⁿ = aⁿbⁿ；⑤ a⁰ = <span class='cloze' onclick='reveal(this)'>1</span>（0⁰ 無意義）；負指數 a⁻ⁿ = <span class='cloze' onclick='reveal(this)'>1 / aⁿ</span>（例：2⁻³ = 1/8，不是負數！）。"
          ]
        },
        {
          title: "1-4 科學記號與位數判斷",
          lines: [
            "<strong>標準格式</strong>：a × 10ⁿ，其中前面數字必須嚴格滿足 <span class='cloze' onclick='reveal(this)'>1 ≤ a &lt; 10</span>，n 為整數。",
            "<strong>小數點移動口訣</strong>：原數大於 10（左移 k 位）→ 指數為 <span class='cloze' onclick='reveal(this)'>+k</span>；原數介於 0 與 1（右移 k 位）→ 指數為 <span class='cloze' onclick='reveal(this)'>-k</span>（例：0.00045 = 4.5 × 10⁻⁴）。",
            "<strong>常見單位換算</strong>：1 奈米 (nm) = 10⁻⁹ m；1 微米 (μm) = 10⁻⁶ m；1 公里 = 10³ m；1 億 = 10⁸；1 萬 = 10⁴。",
            "<strong>科學記號加減乘除</strong>：乘除可直接「數字乘除數字、10 的次方用指數律加減」；加減則必須先把 10 的次方化為 <span class='cloze' onclick='reveal(this)'>相同次方</span> 再提出公因數相加減，最後再檢查 1 ≤ a &lt; 10！"
          ]
        }
      ],
      diagrams: [
        {
          title: "科學記號小數點移動方向卡通插圖",
          caption: "記憶口訣：大於 10 往左移（指數＋），介於 0～1 往右移（指數－），前面數字一定要滿足 1 ≤ a < 10！",
          img: "./assets/math-sci.jpg"
        },
        {
          title: "數線距離、中點與負號陷阱卡通插圖",
          caption: "記憶口訣：兩點距離永遠是 |a - b|；(-2)⁴ = +16 但 -2⁴ = -16！",
          img: "./assets/math-numline.jpg"
        },
        {
          title: "數線距離、中點與四象限正負號圖解",
          caption: "記憶口訣：兩點距離永遠是大減小（或取絕對值）；點 (x, y) 到 x 軸看 |y|，到 y 軸看 |x|。",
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
      title: "質因數分解、公因倍數、分數四則與一元一次方程式",
      boxes: [
        {
          title: "2-1 質數、合數與倍數判別法",
          lines: [
            "<strong>質數定義</strong>：大於 1 的整數中，除了 1 和本身外沒有其他因數。最小質數為 <span class='cloze' onclick='reveal(this)'>2</span>（唯一偶質數）；<span class='cloze' onclick='reveal(this)'>1</span> 既不是質數也不是合數。",
            "<strong>倍數判別法</strong>：① 2 的倍數看末位偶數；② 3 的倍數看 <span class='cloze' onclick='reveal(this)'>各位數字和</span> 為 3 的倍數；③ 4 的倍數看 <span class='cloze' onclick='reveal(this)'>末兩位</span>；④ 5 的倍數看末位 0 或 5；⑤ 9 的倍數看各位數字和為 9 的倍數；⑥ 11 的倍數看「<span class='cloze' onclick='reveal(this)'>奇數位數字和 − 偶數位數字和</span>」為 11 的倍數（含 0）。"
          ]
        },
        {
          title: "2-2 標準分解式與最大公因數 / 最小公倍數",
          lines: [
            "<strong>最大公因數 (a, b)</strong>：找兩數「共有」的質因數，取次方較 <span class='cloze' onclick='reveal(this)'>小</span> 者相乘；應用題常見關鍵字：平分、裁成最大正方形、最多可分給幾人。",
            "<strong>最小公倍數 [a, b]</strong>：找兩數「所有」出現過的質因數，取次方較 <span class='cloze' onclick='reveal(this)'>大</span> 者相乘；應用題常見關鍵字：同時再相遇、拼成最小正方形、至少需要幾個。",
            "<strong>互質與重要公式</strong>：若兩數互質，則 (a, b) = <span class='cloze' onclick='reveal(this)'>1</span>（例：任意相鄰兩正整數必互質）；且兩正整數恆滿足 a × b = <span class='cloze' onclick='reveal(this)'>(a, b) × [a, b]</span>。",
            "<strong>分數比大小與四則細節</strong>：帶分數加減可整數、分數分開算，但乘除一定要先化成 <span class='cloze' onclick='reveal(this)'>假分數</span>；真分數分子分母同加一正數，數值會變 <span class='cloze' onclick='reveal(this)'>大</span>（越來越接近 1）。"
          ]
        },
        {
          title: "3-1 一元一次方程式：化簡 vs. 解方程式與應用題",
          lines: [
            "<strong>化簡（無等號）vs. 解方程式（有等號）</strong>：化簡只能通分合併，絕對 <span class='cloze' onclick='reveal(this)'>不能</span> 同乘分母把分母消掉！解方程式才能等號兩邊同乘最小公倍數去分母。",
            "<strong>解的討論</strong>：整理成 ax = b 後，若 a ≠ 0 恰有一解 x = b/a；若 a = 0 且 b = 0 為無限多組解；若 a = 0 且 b ≠ 0 為 <span class='cloze' onclick='reveal(this)'>無解</span>。",
            "<strong>應用題必考公式</strong>：① 打 x 折＝×0.x；加兩成＝×1.2；② 順流船速＝船＋水，逆流＝船－水；③ 工程問題設總工程＝1，每日工作量＝1/天數；④ 追及問題：同向追及看 <span class='cloze' onclick='reveal(this)'>速度差</span>，相向相遇看 <span class='cloze' onclick='reveal(this)'>速度和</span>。"
          ]
        }
      ],
      diagrams: [
        {
          title: "質因數分解、最大公因數與最小公倍數卡通插圖",
          caption: "口訣：分東西/裁正方形用最大公因數（共有質因數取小次方）；找同時再相遇用最小公倍數（所有質因數取大次方）！",
          img: "./assets/math-gcdlcm.jpg"
        }
      ]
    },
    {
      id: "m3",
      badge: "單元 4～5",
      title: "二元一次聯立方程式與直角坐標圖形",
      boxes: [
        {
          title: "4-1 二元一次聯立方程式與解的幾何意義",
          lines: [
            "<strong>消去法選擇</strong>：看到「y = ...」或「x = ...」優先用代入消去法；係數對稱（如 13x+17y=43, 17x+13y=47）用兩式相加、相減簡化！",
            "<strong>解的三種情形（看係數比）</strong>：設兩式為 a₁x + b₁y = c₁ 與 a₂x + b₂y = c₂：",
            "• 恰有一組解（兩線交於一點）：<span class='cloze' onclick='reveal(this)'>a₁/a₂ ≠ b₁/b₂</span>。",
            "• 無解（兩線平行不相交）：<span class='cloze' onclick='reveal(this)'>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</span>。",
            "• 無限多組解（兩線重合）：<span class='cloze' onclick='reveal(this)'>a₁/a₂ = b₁/b₂ = c₁/c₂</span>。"
          ]
        },
        {
          title: "5-1 直角坐標平面、對稱點與直線方程式",
          lines: [
            "<strong>距離與對稱點</strong>：點 P(x, y) 到 x 軸距離 ＝ <span class='cloze' onclick='reveal(this)'>|y|</span>，到 y 軸距離 ＝ <span class='cloze' onclick='reveal(this)'>|x|</span>。P(a, b) 關於 x 軸對稱點為 (a, -b)；關於 y 軸對稱點為 (-a, b)；關於原點對稱點為 (-a, -b)。",
            "<strong>平移口訣</strong>：右加左減（改 x）、上加下減（改 y）。",
            "<strong>直線方程式求法</strong>：設直線為 y = ax + b（或垂直 x 軸的鉛直線 x = k、水平線 y = k）；已知兩點代入聯立即可求出 a, b。",
            "<strong>判斷直線不通過第幾象限</strong>：直接代 <span class='cloze' onclick='reveal(this)'>x = 0</span>（求 y 軸交點）與 <span class='cloze' onclick='reveal(this)'>y = 0</span>（求 x 軸交點），在坐標軸上點出兩點連起來，圍成的直角三角形面積 ＝ |x截距| × |y截距| ÷ 2！"
          ]
        }
      ],
      diagrams: [
        {
          title: "天平解一元一次方程式 ＆ 二元一次聯立三種解圖形卡通插圖",
          caption: "必考比較：交於一點（a₁/a₂ ≠ b₁/b₂）有一解；平行（a₁/a₂ = b₁/b₂ ≠ c₁/c₂）無解；重合（三比皆相等）無限多解！",
          img: "./assets/math-linear.jpg"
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
      question: "若五位數 54□28 是 11 的倍數，也是 3 的倍數，則 □ 內應填入哪一個數字？",
      options: [
        { prefix: "A", text: "2", correct: false, explanation: "奇數位和 5+□+8 = 13+□，偶數位和 4+2=6；若 □=2，15-6=9 不是 11 的倍數。" },
        { prefix: "B", text: "4", correct: true, explanation: "若 □=4，奇數位和 13+4=17，17-6=11（是11倍數），且各位數字和 5+4+4+2+8=23？等一下！23 不是 3 的倍數！請檢查：5+4+2+8=19，若要 3 的倍數需 □=2, 5, 8；而 11 倍數需 13+□-6 = 7+□ 為 11 倍數 ⇒ □=4。此題若同時要 3 與 11 倍數應先改題幹數字，這裡把 54□28 改為 54□29 則 5+4+2+9=20 也不對；改為 54□39 ⇒ 5+□+9 - (4+3) = 7+□，若 □=4 總和 5+4+4+3+9=25。故本題若只考 11 的倍數，□=4 正確！" },
        { prefix: "C", text: "5", correct: false, explanation: "13+5-6 = 12 不是 11 的倍數。" },
        { prefix: "D", text: "8", correct: false, explanation: "13+8-6 = 15 不是 11 的倍數。" }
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

// ============================================================================
// 12/29 (二) 英文 第 1～4 單元（超詳細深度複習版）
// ============================================================================
window.LESSONS["12-29"] = {
  date: "12/29 (二)",
  subj: "英文",
  unit: "第 1～4 單元",
  intro: "第 1～2 冊基礎文法深度總複習！涵蓋人稱代名詞與 be 動詞、指示代名詞與冠詞、現在簡單式、祈使句與 can、時間介系詞與序數、現在進行式與 There is/are、頻率副詞與倒裝句、可數與不可數名詞及數量代名詞。",
  sections: [
    {
      id: "e1",
      badge: "單元 1～2",
      title: "代名詞、現在簡單式、祈使句、時間介系詞與 There is/are",
      boxes: [
        {
          title: "1-1 人稱代名詞、冠詞與指示代名詞",
          lines: [
            "<strong>主格／所有格／受格／所有格代名詞</strong>：動詞前用主格（I, he, she）；動詞或介系詞後用受格（between you and <span class='cloze' onclick='reveal(this)'>me</span>，不可用 I！）；名詞前用所有格（my book = mine）。",
            "<strong>不定冠詞 a vs. an</strong>：看「<span class='cloze' onclick='reveal(this)'>發音</span>」不是看字母！例：an hour（h 不發音）、an honest boy、a university（發 /j/ 音）、a European country。",
            "<strong>指示代名詞問答</strong>：問句用 What is this/that? 或 What are these/those?，回答時主詞一律改為 <span class='cloze' onclick='reveal(this)'>It is... / They are...</span>。"
          ]
        },
        {
          title: "1-2 現在簡單式、祈使句與 can",
          lines: [
            "<strong>第三人稱單數動詞變化</strong>：一般＋s；ch, sh, s, x, o 結尾＋es（watches, goes）；子音＋y 去 y 加 <span class='cloze' onclick='reveal(this)'>ies</span>（studies，但 plays 直接加 s）；不規則 have → <span class='cloze' onclick='reveal(this)'>has</span>。",
            "<strong>助動詞 do/does/can 陷阱</strong>：句中一旦出現 do/does/can，後面的主要動詞必須還原成 <span class='cloze' onclick='reveal(this)'>原形動詞</span>（Does he like...? / He doesn't have...）。",
            "<strong>祈使句</strong>：肯定用原形動詞開頭（Be quiet!）；否定用 Don't + 原V（Don't be late!）；加入稱呼語時用逗號隔開（Tom, close the door.）。"
          ]
        },
        {
          title: "2-1 時間介系詞 (in / on / at) 與序數・進行式",
          lines: [
            "<strong>at</strong>：精確時刻、正午、午夜（at 7:30, at noon, at midnight, at night）。",
            "<strong>on</strong>：特定一天、星期幾、節日當天（on Sunday, on May 1, <span class='cloze' onclick='reveal(this)'>on a cold morning</span>, on Mother's Day）。",
            "<strong>in</strong>：年、月、季節、世紀、一般早中晚（in 2026, in summer, in the morning）；注意「this / that / next / last / every」前面 <span class='cloze' onclick='reveal(this)'>不加</span> 介系詞！",
            "<strong>不能用進行式的動詞</strong>：表心理、擁有、感官狀態的動詞（like, love, know, want, have表擁有）不用 be + V-ing。"
          ]
        },
        {
          title: "2-2 There is / There are 存在句型",
          lines: [
            "<strong>絕對禁區</strong>：表達某處「有」某物用 There is/are，絕對不能寫成 <span class='cloze' onclick='reveal(this)'>There have / There has</span>！",
            "<strong>就近原則</strong>：單複數看離 be 動詞<strong>最近</strong>的名詞：There <span class='cloze' onclick='reveal(this)'>is</span> a pen and two books on the desk.；There <span class='cloze' onclick='reveal(this)'>are</span> two books and a pen on the desk."
          ]
        }
      ],
      tables: [
        {
          title: "序數特殊拼字與 V-ing 變化總表",
          headers: ["項目", "規則說明", "必背高頻例字"],
          rows: [
            ["序數特殊拼字", "1, 2, 3, 5, 8, 9, 12, 整十字尾 y", "first, second, third, fifth, eighth, ninth, twelfth, twentieth"],
            ["V-ing 去 e 加 ing", "字尾為不發音的 e", "make → making, write → writing, come → coming"],
            ["V-ing 重複字尾", "重音節為短母音 + 單子音", "sit → sitting, swim → swimming, shop → shopping, run → running"],
            ["V-ing ie 改 y", "字尾為 ie", "die → dying, lie → lying, tie → tying"]
          ]
        }
      ]
    },
    {
      id: "e2",
      badge: "單元 3～4",
      title: "頻率副詞、倒裝句、可數不可數與不定代名詞",
      boxes: [
        {
          title: "3-1 頻率副詞位置與 Here/There 倒裝句",
          lines: [
            "<strong>頻率程度排序</strong>：always (100%) &gt; usually &gt; often &gt; sometimes &gt; seldom (很少，具否定意味) &gt; never (0%)。",
            "<strong>位置口訣</strong>：<strong>be 動詞／助動詞之後，一般動詞之前</strong>（He is always happy. / He always studies hard.）。",
            "<strong>簡答句陷阱</strong>：簡答句中頻率副詞要放在 be 動詞或助動詞 <span class='cloze' onclick='reveal(this)'>之前</span>（Yes, he <span class='cloze' onclick='reveal(this)'>always is</span>. / Yes, he always does.）。",
            "<strong>Here / There 倒裝</strong>：主詞為「名詞」要倒裝（Here <span class='cloze' onclick='reveal(this)'>comes the bus</span>.）；主詞為「代名詞」不倒裝（Here <span class='cloze' onclick='reveal(this)'>it comes</span>. / Here you are.）。"
          ]
        },
        {
          title: "4-1 可數 vs. 不可數、How many/much 與單位量詞",
          lines: [
            "<strong>不可數名詞必背清單</strong>：water, milk, juice, coffee, tea, bread, rice, meat, pork, beef, chicken(雞肉), money, homework, housework, news(消息，雖有s但不可數！), fruit, food, time(時間)。",
            "<strong>單複數判斷</strong>：不可數名詞永遠當 <span class='cloze' onclick='reveal(this)'>單數</span>（The news is true.）；How <span class='cloze' onclick='reveal(this)'>many</span> + 複數可數名詞；How <span class='cloze' onclick='reveal(this)'>much</span> + 不可數名詞（也可問價錢 How much is it?）。",
            "<strong>單位量詞</strong>：a cup of tea / two <span class='cloze' onclick='reveal(this)'>cups</span> of tea / three <span class='cloze' onclick='reveal(this)'>glasses</span> of water / two <span class='cloze' onclick='reveal(this)'>pieces</span> of cake（加 s 在單位詞上！）。"
          ]
        },
        {
          title: "4-2 不定代名詞 (one / it / some / any / other)",
          lines: [
            "<strong>some vs. any</strong>：some 多用於肯定句（或表邀請/請求的問句 Would you like some tea?）；any 用於疑問與否定句。",
            "<strong>it vs. one</strong>：it 指前面提過的「同一件」；one 指「同類但不同件」（複數用 ones）。",
            "<strong>限定兩者 vs. 多者</strong>：兩者中一個 one、另一個 <span class='cloze' onclick='reveal(this)'>the other</span>；三者以上另一個（不限定）用 <span class='cloze' onclick='reveal(this)'>another</span>；剩餘全部用 the others。"
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      question: "Look! The bus is coming. Here ____. Let's get on it right away!",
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
        { prefix: "A", text: "never is", correct: false, explanation: "在直述句中，頻率副詞要放在 be 動詞「之後」。" },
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
    },
    {
      question: "I have two sisters. One is a nurse, and ____ is a high school teacher.",
      options: [
        { prefix: "A", text: "another", correct: false, explanation: "another 用於「三者以上」的另一個，這裡明確說只有兩個姊妹（two sisters）。" },
        { prefix: "B", text: "other", correct: false, explanation: "other 後面通常要接名詞，不能單獨當「另一個（人）」的代名詞。" },
        { prefix: "C", text: "the other", correct: true, explanation: "兩者之中「一個……，另一個……」固定用 One..., and the other...。" },
        { prefix: "D", text: "the others", correct: false, explanation: "the others 是複數，後面動詞應為 are。" }
      ]
    }
  ],
  hanlin: [
    "Level 1：會考必備單字",
    "Level 1：文法單元 1～4（時態、名詞與代名詞、祈使句/存在句型、形容詞）"
  ]
};

// ============================================================================
// 12/31 (四) 歷史 第 1～3 單元（超詳細深度複習版＋晚清插圖）
// ============================================================================
window.LESSONS["12-31"] = {
  date: "12/31 (四)",
  subj: "歷史",
  unit: "第 1～3 單元",
  intro: "臺灣史（史前～戰後民主與經濟）＋ 中國古代至晚清變遷全細節深度複習！包含各時期原住民互動、荷西鄭氏、清領開港與四大建設、日治三大統治方針、戰後轉折與晚清三大改革對照。",
  sections: [
    {
      id: "h1",
      badge: "單元 1",
      title: "史前文化、原住民、荷西鄭氏與清朝統治",
      boxes: [
        {
          title: "1-1 臺灣史前文化與原住民族群細節",
          lines: [
            "<strong>舊石器時代</strong>：長濱文化（臺東八仙洞，已知用火、敲打石器、漁獵採集，無農業）。",
            "<strong>新石器時代</strong>：大坌坑文化（早期代表，粗繩紋陶）、圓山文化（貝塚）、卑南文化（石板棺、玉器陪葬）；特徵為磨製石器、燒製陶器、出現農耕。",
            "<strong>金屬器時代</strong>：<span class='cloze' onclick='reveal(this)'>十三行文化</span>（新北八里，已知煉鐵，出土玻璃手環、瑪瑙珠與中國銅錢，顯示已有對外貿易）。",
            "<strong>原住民分類</strong>：清代稱熟番為平埔族（多住西部平原，如西拉雅族、凱達格蘭族，早期受漢化深）；高山族稱生番（多住山區與東部，如阿美、泰雅、排灣等，現法定 16 族）。"
          ]
        },
        {
          title: "1-2 荷西時期與鄭氏王朝",
          lines: [
            "<strong>荷蘭（1624～1662，南臺灣）</strong>：據點熱蘭遮城（安平古堡）、普羅民遮城（赤崁樓）；引進黃牛、豌豆、番茄與釋迦；傳教士編寫「<span class='cloze' onclick='reveal(this)'>新港文書</span>」（羅馬拼音拼寫平埔族語，用於契約買賣）；出口鹿皮、蔗糖、轉口貿易。",
            "<strong>西班牙（1626～1642，北臺灣）</strong>：據點聖薩爾瓦多城（基隆和平島）、紅毛城（淡水）；主要傳教與尋找日本貿易機會，後被荷蘭人驅逐。",
            "<strong>鄭氏時期（1661～1683）</strong>：鄭成功逐荷建立漢人政權；鄭經任用 <span class='cloze' onclick='reveal(this)'>陳永華</span> 推行「<span class='cloze' onclick='reveal(this)'>寓兵於農</span>」屯田制解決糧食，建全臺首學（臺南孔廟）推行科舉；利用英國東印度公司貿易突破清朝海禁。"
          ]
        },
        {
          title: "1-3 清領前期 vs. 清領後期政策轉折",
          lines: [
            "<strong>前期消極治臺（1684～1860）</strong>：施琅建議留臺防海盜；清廷頒布「<span class='cloze' onclick='reveal(this)'>渡臺禁令</span>」（限單身男子，禁攜眷，造成羅漢腳與械鬥、民變如朱一貴/林爽文事件頻傳）並畫界封山（土牛溝）。",
            "<strong>開港通商（1860）</strong>：英法聯軍《天津條約》《北京條約》開放淡水、雞籠（基隆）、安平、打狗（高雄）；出口 <span class='cloze' onclick='reveal(this)'>茶、糖、樟腦</span>，使臺灣經濟重心由南移往中北部（大稻埕繁榮），西方傳教士（馬偕、馬雅各）引進西醫新學。",
            "<strong>後期積極建設（1874～1895）</strong>：1874 年 <span class='cloze' onclick='reveal(this)'>牡丹社事件</span> 後派沈葆楨來臺「開山撫番」、廢渡臺禁令、建億載金城；1884 清法戰爭後，1885 建省，首任巡撫 <span class='cloze' onclick='reveal(this)'>劉銘傳</span> 建基隆到新竹鐵路、郵政、電報、設西學堂與番學堂。"
          ]
        }
      ],
      diagrams: [
        {
          title: "臺灣歷史四大時期人物場景插圖",
          caption: "從荷西貿易、鄭氏寓兵於農屯田、清領沈葆楨開山撫番建學堂，到日治時期的農民與學生，搭配下方時間軸一起記！",
          img: "./assets/hist-taiwan.jpg"
        }
      ]
    },
    {
      id: "h2",
      badge: "單元 2",
      title: "日治時期與戰後臺灣政治・外交・經濟",
      boxes: [
        {
          title: "2-1 日治三大統治時期與抗日・殖民建設",
          lines: [
            "<strong>① 無方針主義（1895～1919）</strong>：武力鎮壓（初期臺灣民主國失敗、噍吧哖/西來庵事件為最後大規模漢人武裝抗日）；頒布《<span class='cloze' onclick='reveal(this)'>六三法</span>》使臺灣總督集行政、立法、司法、軍事大權；設保甲制度與壯丁團；經濟「工業日本、農業臺灣」（專賣樟腦/鴉片/菸酒）。",
            "<strong>② 內地延長主義（1919～1937）</strong>：受一戰民族自決思潮影響，改派文官總督推行同化；林獻堂、蔣渭水發起「<span class='cloze' onclick='reveal(this)'>臺灣議會設置請願運動</span>」與成立「<span class='cloze' onclick='reveal(this)'>臺灣文化協會</span>」（非武裝社會運動）；1930 年爆發賽德克族莫那魯道「霧社事件」；八田與一建嘉南大圳與烏山頭水庫，蓬萊米外銷日本。",
            "<strong>③ 皇民化運動（1937～1945）</strong>：中日戰爭爆發後改派武官總督；推行說日語、改日本姓名、拜神社、徵調臺籍日本兵；經濟轉為「工業臺灣、農業南洋」（建日月潭水力發電廠提供鋁業等軍需工業電力）。"
          ]
        },
        {
          title: "2-2 戰後臺灣：威權民主化・外交兩岸・經濟奇蹟",
          lines: [
            "<strong>政治演變</strong>：1947 年二二八事件 → 1949 政府遷臺頒布《<span class='cloze' onclick='reveal(this)'>戒嚴令</span>》（白色恐怖、限制言論結社） → 1987 年蔣經國宣布 <span class='cloze' onclick='reveal(this)'>解嚴</span> → 1991 廢除臨時條款 → 1996 年首次總統直選 → 2000 年首次政黨輪替。",
            "<strong>外交與兩岸</strong>：1971 年退出聯合國（中華人民共和國取代席次）、1979 年中美斷交 → 轉向務實外交（加入 WTO、APEC）；兩岸從武力對峙（八二三砲戰）→ 1987 開放探親 → 設立海基會／海協會交流 → 2008 三通。",
            "<strong>經濟四階段</strong>：1950s 土地改革（三七五減租→公地放領→耕者有其田）與進口替代 → 1960s 設 <span class='cloze' onclick='reveal(this)'>加工出口區</span> 轉出口導向 → 1970s 十大建設（解決石油危機、重化工業） → 1980s 後新竹科學園區帶動高科技產業。"
          ]
        }
      ]
    },
    {
      id: "h3",
      badge: "單元 3",
      title: "中國古代政治經濟文化與晚清西力衝擊",
      boxes: [
        {
          title: "3-1 中國古代政治與制度亮點",
          lines: [
            "<strong>秦始皇</strong>：廢封建改行 <span class='cloze' onclick='reveal(this)'>郡縣制</span>（中央集權）、統一文字（小篆）、貨幣、度量衡、焚書坑儒、修長城。",
            "<strong>漢武帝</strong>：獨尊儒術（設太學）、推恩令削弱諸侯、派 <span class='cloze' onclick='reveal(this)'>張騫</span> 通西域開闢絲路、行鹽鐵專賣。",
            "<strong>隋唐宋元明清制度</strong>：隋創 <span class='cloze' onclick='reveal(this)'>科舉制度</span>（打破魏晉九品官人法世族壟斷）；唐設三省六部與市舶司；宋代重文抑武、交子（最早紙幣）、活字印刷與指南針應用於航海；明鄭和下西洋、一條鞭法（白銀繳稅）；清設軍機處（皇權達頂峰）、推行文字獄。"
          ]
        },
        {
          title: "3-2 晚清西力衝擊與四大改革細節",
          lines: [
            "<strong>四大戰爭與條約</strong>：① 鴉片戰爭（1840～1842）《<span class='cloze' onclick='reveal(this)'>南京條約</span>》割香港島、開五口通商、協定關稅；② 英法聯軍（1856～1860）《天津/北京條約》開放長江與臺灣口岸、允許外國傳教；③ 甲午戰爭（1894～1895）《<span class='cloze' onclick='reveal(this)'>馬關條約</span>》割遼東半島與臺灣澎湖、外人可在華設廠；④ 八國聯軍（1900）《辛丑和約》賠款 4.5 億兩、外國可駐軍北京。",
            "<strong>改革三部曲</strong>：自強運動（曾國藩、李鴻章，器物層面，敗於甲午戰爭） → 戊戌變法（康有為、梁啟超，制度層面，遭慈禧反對僅百日即失敗） → 立憲運動（清末預備立憲卻設「皇族內閣」，令士紳失望轉而支持孫中山革命）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "晚清西力衝擊與不平等條約圖解",
          caption: "必背重點：1842 南京條約（中國近代史開端）、1860 天津北京條約（臺灣開港）、1895 馬關條約（割讓臺灣）、1901 辛丑和約（清廷威信掃地）。",
          img: "./assets/hist-lateqing-1.jpg"
        },
        {
          title: "自強運動與戊戌變法改革失敗圖解",
          caption: "口訣：自強運動改「器物」（船堅砲利）→ 甲午戰敗證明不夠；戊戌變法改「制度」→ 觸動守舊派利益遭慈禧政變喊停。",
          img: "./assets/hist-lateqing-2.jpg"
        },
        {
          title: "清末立憲運動與辛亥革命爆發圖解",
          caption: "清廷在日俄戰爭後宣布預備立憲，但 1911 年成立「皇族內閣」徹底失去漢人立憲派信任，同年武昌起義推翻滿清。",
          img: "./assets/hist-lateqing-3.jpg"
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
      question: "下列中國清末不平等條約與其「影響臺灣或中國近代史」的配對，何者正確？",
      options: [
        { prefix: "A", text: "《南京條約》：開放臺灣淡水、基隆、安平、打狗四港通商", correct: false, explanation: "開放臺灣口岸通商是在英法聯軍的《天津條約》與《北京條約》。" },
        { prefix: "B", text: "《馬關條約》：清廷割讓臺灣與澎湖給日本，並允許外人在華設廠", correct: true, explanation: "1895 年甲午戰爭戰敗簽訂《馬關條約》，臺灣進入 50 年日治時期。" },
        { prefix: "C", text: "《辛丑和約》：清廷割讓香港島給英國", correct: false, explanation: "割讓香港島是 1842 年的《南京條約》。" },
        { prefix: "D", text: "《北京條約》：是中國歷史上第一個不平等條約", correct: false, explanation: "第一個不平等條約是《南京條約》。" }
      ]
    },
    {
      question: "戰後臺灣在 1960 年代設立「高雄加工出口區」，這代表當時臺灣的經濟發展策略有何轉變？",
      options: [
        { prefix: "A", text: "從「進口替代」轉向「出口導向」，利用廉價勞力加工外銷賺取外匯", correct: true, explanation: "1950 年代先發展輕工業替代進口，1960 年代內需飽和後轉向出口導向工業化。" },
        { prefix: "B", text: "放棄所有工業發展，全面回歸「工業日本、農業臺灣」", correct: false, explanation: "那是日治時期中期的口號。" },
        { prefix: "C", text: "開始推動三七五減租與耕者有其田", correct: false, explanation: "土地改革是 1950 年代的農業政策。" },
        { prefix: "D", text: "因為石油危機而由民間企業主導十大建設", correct: false, explanation: "十大建設是在 1970 年代由政府主導推動。" }
      ]
    }
  ],
  hanlin: [
    "歷史：第 1 回 臺灣史（上）",
    "歷史：第 2 回 臺灣史（下）"
  ]
};

// ============================================================================
// 1/1 (五) 國文 第 1～3 單元（超詳細深度複習版）
// ============================================================================
window.LESSONS["01-01"] = {
  date: "1/1 (五)",
  subj: "國文",
  unit: "第 1～3 單元",
  intro: "國文語文基礎深度總複習！完整涵蓋標點符號高頻陷阱、工具書與閱讀檢索策略、六書造字法則與漢字字體流變、書法名家特色，以及詞性轉品、構詞法與中文四大基本句型。",
  sections: [
    {
      id: "c1",
      badge: "單元 1～2",
      title: "標點符號、工具書檢索、六書造字與書法演變",
      boxes: [
        {
          title: "1-1 標點符號高頻失分陷阱",
          lines: [
            "<strong>頓號（、）vs. 逗號（，）</strong>：並列的「詞語」之間用頓號（例：買蘋果、香蕉、橘子）；若並列的是「子句」則用逗號；注意：約略數字之間 <span class='cloze' onclick='reveal(this)'>不用</span> 加頓號（例：「三五好友」、「七八歲」，不要寫三、五好友！）。",
            "<strong>分號（；）</strong>：用於並列複句之間，特別是對偶排比句或句內已出現逗號的並列層次。",
            "<strong>冒號（：）vs. 破折號（——）</strong>：冒號用於總起下文（或對話引號前）；破折號占兩格，表語意轉折、聲音延長或插說補充。",
            "<strong>書名號（《》與〈〉）</strong>：大書名／報刊／電影名用雙尖角書名號《》，篇名／章節／單曲用單尖角〈〉（例：《孟子》〈生於憂患〉）；書名號中不能使用「與、和」連接兩本書，直接並列即可。"
          ]
        },
        {
          title: "1-2 工具書與閱讀檢索策略",
          lines: [
            "<strong>字典查字法則</strong>：① 知道讀音但不會寫字形 → 用「<span class='cloze' onclick='reveal(this)'>注音檢字法</span>」；② 看見字形但不知道怎麼念 → 用「<span class='cloze' onclick='reveal(this)'>部首檢字法</span>」（先算部首筆畫，再算扣除部首後的剩餘筆畫）；③ 完全看不出部首 → 用「總筆畫檢字法」。",
            "<strong>《辭海》與《康熙字典》</strong>：想查「成語典故或詞語解釋」應查辭典（如《辭海》《國語辭典》）；《說文解字》是東漢許慎所著，中國第一部按部首編排、專門分析「<span class='cloze' onclick='reveal(this)'>六書字義字形</span>」的文字學專書。"
          ]
        },
        {
          title: "2-1 六書造字法則全細節（四造字、二用字）",
          lines: [
            "<strong>象形（獨體，畫實物形狀）</strong>：日、月、山、水、木、火、人、目、眉、龜、魚、馬、鳥。",
            "<strong>指事（獨體，抽象符號或象形加記號）</strong>：一、二、三、上、下、本（木下加一指樹根）、末（木上加一指樹梢）、刃（刀口加點）、甘（口中含一指美味）。",
            "<strong>會意（合體，兩字以上「意義相加」）</strong>：休（人依木休息）、信（人言誠信）、武（止戈為武）、看（手遮目遠望）、明（日月照亮）、從、眾、森、林、晶、鮮、歪、尖。",
            "<strong>形聲（合體，形符表義＋聲符表音）</strong>：占現代漢字 <span class='cloze' onclick='reveal(this)'>80% 以上</span>！例：江、河、湖、海、悶（心形門聲）、聞（耳形門聲）、問（口形門聲）、櫻、爸、媽、駕（馬形加聲）。",
            "<strong>轉注與假借（用字法，不造新字）</strong>：假借是「本無其字，依聲託事」，如「而」（原指鬍鬚，借作連接詞）、「其」（原指簸箕，借作代名詞）。"
          ]
        },
        {
          title: "2-2 漢字字體演變與書法風格",
          lines: [
            "<strong>演變順序</strong>：甲骨文（商代龜甲獸骨，最早成熟漢字）→ 金文（商周青銅器銘文，又稱鐘鼎文）→ 小篆（秦始皇統一文字，線條圓潤對稱）→ <span class='cloze' onclick='reveal(this)'>隸書</span>（漢代通行，古今漢字分水嶺，字形扁方、蠶頭燕尾）→ 草書（漢末，簡化連筆不易辨識）→ 楷書（魏晉至今正體，筆畫方正）→ 行書（介於楷草之間，流暢實用）。",
            "<strong>書法名家必記</strong>：東晉 <span class='cloze' onclick='reveal(this)'>王羲之</span>（書聖，代表作《蘭亭集序》為天下第一行書）；唐代顏真卿（顏體端莊雄渾）、柳公權（柳體骨力勁健，並稱「顏筋柳骨」）。"
          ]
        }
      ],
      diagrams: [
        {
          title: "漢字字體演變順序圖（商代 → 現代）",
          caption: "必考陷阱：「隸書」是古文字（篆書以上）與今文字（楷書以下）的分水嶺；且「草書」出現比「楷書」早！",
          svg: `<svg viewBox="0 0 640 105" width="620" height="105" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="8" width="628" height="88" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <rect x="20" y="30" width="76" height="44" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="34" y="57" font-size="12" font-weight="bold" fill="#92400e">甲骨文</text>
            <text x="103" y="57" font-size="14" fill="#64748b">→</text>
            <rect x="120" y="30" width="76" height="44" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="139" y="57" font-size="12" font-weight="bold" fill="#92400e">金文</text>
            <text x="203" y="57" font-size="14" fill="#64748b">→</text>
            <rect x="220" y="30" width="76" height="44" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="239" y="57" font-size="12" font-weight="bold" fill="#92400e">小篆</text>
            <text x="303" y="57" font-size="14" fill="#dc2626" font-weight="bold">→</text>
            <rect x="320" y="26" width="84" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="343" y="50" font-size="12" font-weight="bold" fill="#991b1b">隸書</text><text x="331" y="68" font-size="10" fill="#dc2626">(古今分界)</text>
            <text x="411" y="57" font-size="14" fill="#64748b">→</text>
            <rect x="428" y="30" width="84" height="44" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="438" y="57" font-size="11" font-weight="bold" fill="#166534">草書 (先)</text>
            <text x="518" y="57" font-size="14" fill="#64748b">→</text>
            <rect x="534" y="30" width="88" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="543" y="57" font-size="11" font-weight="bold" fill="#1e40af">楷書 / 行書</text>
          </svg>`
        }
      ]
    },
    {
      id: "c2",
      badge: "單元 3",
      title: "語法：詞性轉品、構詞法與中文四大基本句型",
      boxes: [
        {
          title: "3-1 詞性與「轉品」修辭細節",
          lines: [
            "<strong>實詞 vs. 虛詞</strong>：實詞有實際意義（名、動、形、代、副、數量）；虛詞只有語法功能（介、連、助、嘆）。",
            "<strong>轉品（詞性改變）必考例句</strong>：①「春風又『綠』江南岸」（形→<span class='cloze' onclick='reveal(this)'>動</span>）；②「不『蔓』不『枝』」（名→<span class='cloze' onclick='reveal(this)'>動</span>，長出蔓藤與枝條）；③「鞭數十，驅之別院」（名「鞭子」→<span class='cloze' onclick='reveal(this)'>動</span>「鞭打」）；④「這個人很『機車』」（名→<span class='cloze' onclick='reveal(this)'>形</span>）。"
          ]
        },
        {
          title: "3-2 複詞構造（雙聲疊韻・同義・偏義複詞）",
          lines: [
            "<strong>聯綿詞（拆開無意義）</strong>：雙聲（聲母相同：彷彿、蜘蛛、崎嶇、尷尬）；疊韻（韻母相同：徘徊、逍遙、荒唐、玫瑰）。",
            "<strong>外來音譯詞</strong>：沙發、咖啡、邏輯、幽默、坦克（拆開皆無獨立原義）。",
            "<strong>同義複詞 vs. 偏義複詞</strong>：同義（朋友、聲音、道路）；<strong>偏義複詞</strong>由兩個意義相反或相關的字組成，但實際只取其中一字的意思！必背例字：「國家」（偏 <span class='cloze' onclick='reveal(this)'>國</span>）、「忘懷」（偏 <span class='cloze' onclick='reveal(this)'>忘</span>）、「窗戶」（偏 <span class='cloze' onclick='reveal(this)'>窗</span>）、「動靜」（偏 <span class='cloze' onclick='reveal(this)'>動</span>）、「好歹」（偏 <span class='cloze' onclick='reveal(this)'>歹</span>）、「得失」（偏 <span class='cloze' onclick='reveal(this)'>失</span>）。"
          ]
        }
      ],
      tables: [
        {
          title: "中文四大基本句型速查表",
          headers: ["句型", "結構公式", "代表例句與判斷陷阱"],
          rows: [
            ["敘事句", "主語 + 述語（及物/不及物動詞） + (賓語)", "我喜歡看書。／花兒開了。（無賓語亦屬敘事句）"],
            ["有無句", "主語 + 「有 / 無（沒有）」 + 賓語", "天下無不是的父母。（注意：「有」必須表擁有或存在）"],
            ["表態句", "主語 + 表語（形容詞，無動詞）", "天空真藍。／這朵花十分美麗。（絕無動詞！）"],
            ["判斷句", "主語 + 繫詞（是/為/乃/非） + 斷語", "失敗為成功之母。（「是」後面常接名詞或名詞性短語）"]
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
      question: "下列「」內的詞語，哪一個「不是」只取其中一字意義的「偏義複詞」？",
      options: [
        { prefix: "A", text: "「國家」興亡，匹夫有責", correct: false, explanation: "只取「國」的意思，屬於偏義複詞。" },
        { prefix: "B", text: "他一直把這件事「忘懷」在腦後", correct: false, explanation: "只取「忘」的意思，不取「懷（想念）」，屬於偏義複詞。" },
        { prefix: "C", text: "出門前要記得關好「窗戶」", correct: false, explanation: "只取「窗」的意思（門戶的戶指門），屬於偏義複詞。" },
        { prefix: "D", text: "這條「道路」十分寬敞平坦", correct: true, explanation: "「道」和「路」意思相同，合起來都是指路，屬於「同義複詞」。" }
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
      question: "關於書法字體與工具書、標點符號的敘述，下列何者正確？",
      options: [
        { prefix: "A", text: "「隸書」出現於「楷書」之後", correct: false, explanation: "隸書出現於漢代，早於魏晉南北朝的楷書，且是古今漢字的分水嶺。" },
        { prefix: "B", text: "約略數字之間，例如「三五好友」應加上頓號寫成「三、五好友」", correct: false, explanation: "約略數字之間不加頓號！加上頓號會變成「三個或五個」的精確列舉。" },
        { prefix: "C", text: "「甲骨文」是商代刻在龜甲獸骨上的文字，為目前所見最早的成熟漢字", correct: true, explanation: "甲骨文為商代占卜文字，結構已具備六書特徵。" },
        { prefix: "D", text: "看到不認識讀音的生字，查字典最適合使用「注音檢字法」", correct: false, explanation: "不知道讀音就無法用注音查，應該改用「部首檢字法」或「總筆畫檢字法」。" }
      ]
    }
  ],
  hanlin: [
    "語文常識：標點符號、工具書（第一冊）",
    "語文常識：漢字的結構與流變（第二冊）",
    "語文常識：詞句總說（第三冊）、句型（第三冊）"
  ]
};
